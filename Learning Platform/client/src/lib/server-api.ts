import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
const backendAvailabilityErrorPattern =
  /can't reach database server|max clients reached|emaxconnsession|prismaclientinitializationerror|error querying the database/i;

export class ServerApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public details?: unknown
  ) {
    super(message);
    this.name = "ServerApiError";
  }
}

export function isServerApiUnavailable(error: unknown): error is ServerApiError {
  return error instanceof ServerApiError && error.statusCode === 503;
}

function isBackendInfrastructureFailure(
  statusCode: number,
  message: string,
  details: unknown
) {
  if (statusCode !== 500) {
    return false;
  }

  const detailText =
    typeof details === "string" ? details : details ? JSON.stringify(details) : "";

  return backendAvailabilityErrorPattern.test(`${message} ${detailText}`);
}

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
  cache?: RequestCache;
  revalidate?: number;
};
export async function serverFetch<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = "GET", body, headers = {}, cache = "no-store", revalidate } = options;

  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll();
  const cookieHeader = allCookies.map(c => `${c.name}=${c.value}`).join('; ');

  const config: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieHeader,
      ...headers,
    },
    cache,
    ...(revalidate !== undefined && { next: { revalidate } }),
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, config);
  } catch (error) {
    throw new ServerApiError(
      503,
      "Backend API is unavailable",
      {
        endpoint,
        apiUrl: API_URL,
        cause: error instanceof Error ? error.message : String(error),
      }
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data.error || data.message || "Something went wrong";

    if (isBackendInfrastructureFailure(response.status, message, data.details)) {
      throw new ServerApiError(
        503,
        "Backend API is temporarily unavailable",
        data.details
      );
    }

    throw new ServerApiError(
      response.status,
      message,
      data.details
    );
  }

  return data;
}

// ADMIN API (Server-side)

export const adminApi = {
  // Stats
  getStats: () => serverFetch<AdminStats>("/admin/stats"),

  // Users
  getUsers: (params?: { search?: string; role?: string; page?: number; limit?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.search) searchParams.set("search", params.search);
    if (params?.role && params.role !== "ALL") searchParams.set("role", params.role);
    if (params?.page) searchParams.set("page", String(params.page));
    if (params?.limit) searchParams.set("limit", String(params.limit));
    const query = searchParams.toString();
    return serverFetch<UsersResponse>(`/admin/users${query ? `?${query}` : ""}`);
  },

  updateUserRole: (userId: string, role: "STUDENT" | "INSTRUCTOR" | "ADMIN") =>
    serverFetch<{ success: boolean }>(`/admin/users/${userId}/role`, {
      method: "PATCH",
      body: { role },
    }),

  banUser: (userId: string, reason: string) =>
    serverFetch<{ success: boolean }>(`/admin/users/${userId}/ban`, {
      method: "POST",
      body: { reason },
    }),

  unbanUser: (userId: string) =>
    serverFetch<{ success: boolean }>(`/admin/users/${userId}/unban`, {
      method: "POST",
    }),

  // Courses
  getCourses: (params?: { search?: string; status?: string; page?: number; limit?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.search) searchParams.set("search", params.search);
    if (params?.status && params.status !== "ALL") searchParams.set("status", params.status);
    if (params?.page) searchParams.set("page", String(params.page));
    if (params?.limit) searchParams.set("limit", String(params.limit));
    const query = searchParams.toString();
    return serverFetch<AdminCoursesResponse>(`/admin/courses${query ? `?${query}` : ""}`);
  },

  updateCourseStatus: (courseId: string, status: "DRAFT" | "PUBLISHED" | "ARCHIVED") =>
    serverFetch<{ success: boolean }>(`/admin/courses/${courseId}/status`, {
      method: "PATCH",
      body: { status },
    }),

  deleteCourse: (courseId: string) =>
    serverFetch<{ success: boolean }>(`/admin/courses/${courseId}`, {
      method: "DELETE",
    }),

  // Instructor Applications
  getApplications: (params?: { status?: string; page?: number; limit?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.status && params.status !== "ALL") searchParams.set("status", params.status);
    if (params?.page) searchParams.set("page", String(params.page));
    if (params?.limit) searchParams.set("limit", String(params.limit));
    const query = searchParams.toString();
    return serverFetch<ApplicationsResponse>(`/admin/applications${query ? `?${query}` : ""}`);
  },

  approveApplication: (applicationId: string, notes?: string) =>
    serverFetch<{ success: boolean }>(`/admin/applications/${applicationId}/approve`, {
      method: "POST",
      body: { notes },
    }),

  rejectApplication: (applicationId: string, notes: string) =>
    serverFetch<{ success: boolean }>(`/admin/applications/${applicationId}/reject`, {
      method: "POST",
      body: { notes },
    }),
};

// NSTRUCTOR API (Server-side)

export const instructorApi = {
  // Application
  submitApplication: (data: InstructorApplicationData) =>
    serverFetch<{ success: boolean; application: InstructorApplication }>("/instructor/apply", {
      method: "POST",
      body: data,
    }),

  getMyApplication: () =>
    serverFetch<{ application: InstructorApplication | null }>("/instructor/my-application"),

  // Dashboard
  getStats: () => serverFetch<InstructorStats>("/instructor/stats"),

  getCourses: () => serverFetch<{ data: InstructorCourse[] }>("/instructor/courses"),

  getCourseWithLessons: (courseId: string) =>
    serverFetch<InstructorCourseWithLessons>(`/instructor/courses/${courseId}`),
};

// COURSES API (Server-side)

export const coursesServerApi = {
  getAll: (params?: { search?: string; categoryId?: string; difficulty?: string; cursor?: string; limit?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.search) searchParams.set("search", params.search);
    if (params?.categoryId) searchParams.set("categoryId", params.categoryId);
    if (params?.difficulty) searchParams.set("difficulty", params.difficulty);
    if (params?.cursor) searchParams.set("cursor", params.cursor);
    if (params?.limit) searchParams.set("limit", String(params.limit));
    const query = searchParams.toString();
    return serverFetch<PaginatedResponse<Course>>(`/courses${query ? `?${query}` : ""}`);
  },

  getBySlug: (slug: string) =>
    serverFetch<{ data: { course: CourseWithDetails } }>(`/courses/slug/${slug}`),
};

// ENROLLMENTS API (Server-side)

export const enrollmentsServerApi = {
  getMyEnrollments: () =>
    serverFetch<{ data: EnrollmentWithCourse[] }>("/enrollments/my-enrollments"),

  getWithProgress: (enrollmentId: string) =>
    serverFetch<{ data: EnrollmentWithProgress }>(`/enrollments/${enrollmentId}`),

  getByUserAndCourse: (courseSlug: string) =>
    serverFetch<{ data: EnrollmentWithProgress | null }>(`/enrollments/course-slug/${courseSlug}`),

  getById: (enrollmentId: string) =>
    serverFetch<{ data: EnrollmentForCertificate }>(`/enrollments/${enrollmentId}`),
};

// LESSONS API (Server-side)

export const lessonsServerApi = {
  getByCourse: (courseId: string) =>
    serverFetch<{ data: { lessons: Lesson[] } }>(`/lessons/course/${courseId}`),

  getBySlug: (courseId: string, lessonSlug: string) =>
    serverFetch<{ data: { lesson: LessonWithProgress } }>(`/lessons/course/${courseId}/slug/${lessonSlug}`),

  markComplete: (lessonId: string) =>
    serverFetch<{ success: boolean; data: { progressPercent: number; courseCompleted: boolean; enrollmentId: string } }>(`/lessons/${lessonId}/complete`, {
      method: "POST",
    }),
};

// CATEGORIES API (Server-side)

export const categoriesServerApi = {
  getAll: () => serverFetch<{ data: Category[] }>("/categories"),
};

//REVIEWS API (Server-side)

export const reviewsServerApi = {
  getByCourse: (courseId: string, params?: { page?: number; limit?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set("page", String(params.page));
    if (params?.limit) searchParams.set("limit", String(params.limit));
    const query = searchParams.toString();
    return serverFetch<ReviewsResponse>(`/reviews/course/${courseId}${query ? `?${query}` : ""}`);
  },
};

export type ReviewsResponse = {
  data: Review[];
  total: number;
  pages: number;
  averageRating: number;
};

// USERS API (Server-side)

export const usersServerApi = {
  getMe: () => serverFetch<{ data: { user: CurrentUser } }>("/users/me"),
};

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: "STUDENT" | "INSTRUCTOR" | "ADMIN";
  image: string | null;
};

// TYPES 

export type AdminStats = {
  totalUsers: number;
  totalStudents: number;
  totalInstructors: number;
  totalCourses: number;
  publishedCourses: number;
  totalEnrollments: number;
  totalRevenue: number;
  pendingApplications: number;
  recentUsers: Array<{
    id: string;
    name: string;
    email: string;
    role: string;
    createdAt: string;
  }>;
  recentEnrollments: Array<{
    id: string;
    user: { name: string; email: string };
    course: { title: string };
    enrolledAt: string;
  }>;
};

export type UsersResponse = {
  users: Array<{
    id: string;
    name: string;
    email: string;
    image: string | null;
    role: string;
    banned: boolean;
    bannedAt: string | null;
    bannedReason: string | null;
    emailVerified: boolean;
    createdAt: string;
    _count: {
      enrollments: number;
      instructorCourses: number;
      reviews: number;
    };
  }>;
  total: number;
  pages: number;
  currentPage: number;
};

export type AdminCoursesResponse = {
  courses: Array<{
    id: string;
    title: string;
    slug: string;
    description: string;
    price: number;
    status: string;
    createdAt: string;
    updatedAt: string;
    instructor: { id: string; name: string; email: string };
    category: { id: string; name: string } | null;
    _count: { lessons: number; enrollments: number; reviews: number };
  }>;
  total: number;
  pages: number;
  currentPage: number;
};

export type ApplicationsResponse = {
  applications: Array<{
    id: string;
    userId: string;
    expertise: string;
    experience: string;
    motivation: string;
    status: string;
    reviewedAt: string | null;
    reviewNotes: string | null;
    createdAt: string;
    user: {
      id: string;
      name: string;
      email: string;
      image: string | null;
      createdAt: string;
    };
  }>;
  total: number;
  pages: number;
  currentPage: number;
};

export type InstructorApplication = {
  id: string;
  userId: string;
  expertise: string;
  experience: string;
  bio: string;
  courseTopic: string;
  sampleVideo: string | null;
  linkedin: string | null;
  website: string | null;
  status: string;
  reviewedAt: string | null;
  reviewNotes: string | null;
  createdAt: string;
};

export type InstructorApplicationData = {
  expertise: string;
  experience: string;
  bio: string;
  courseTopic: string;
  sampleVideo?: string;
  linkedin?: string;
  website?: string;
};

export type InstructorStats = {
  totalCourses: number;
  publishedCourses: number;
  totalStudents: number;
  totalRevenue: number;
  averageRating: number | null;
  recentEnrollments: Array<{
    id: string;
    enrolledAt: string;
    user: { id: string; name: string; email: string };
    course: { id: string; title: string };
  }>;
};

export type InstructorCourse = {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string | null;
  price: number;
  difficulty: string;
  status: string;
  categoryId: string | null;
  category: { id: string; name: string } | null;
  createdAt: string;
  updatedAt: string;
  _count: {
    lessons: number;
    enrollments: number;
    reviews: number;
  };
};

export type InstructorLesson = {
  id: string;
  title: string;
  slug: string;
  content: string;
  videoUrl: string | null;
  duration: number;
  order: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
};

export type InstructorCourseWithLessons = {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string | null;
  price: number;
  difficulty: string;
  status: string;
  categoryId: string | null;
  category: { id: string; name: string } | null;
  lessons: InstructorLesson[];
  createdAt: string;
  updatedAt: string;
};

export type Course = {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string | null;
  price: number;
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  instructorId: string;
  categoryId: string | null;
  createdAt: string;
  updatedAt: string;
  instructor?: { id: string; name: string; image: string | null };
  category?: { id: string; name: string; slug: string };
  _count?: { lessons: number; enrollments: number; reviews: number };
};

export type CourseWithDetails = Omit<Course, 'instructor' | '_count'> & {
  lessons: Lesson[];
  reviews: Review[];
  averageRating: number;
  instructor: { id: string; name: string; image: string | null };
  _count: { lessons: number; enrollments: number; reviews: number };
};

export type CourseWithLessons = Course & {
  lessons: Lesson[];
};

export type Lesson = {
  id: string;
  title: string;
  slug: string;
  content: string;
  videoUrl: string | null;
  duration: number | null;
  order: number;
  isPublished: boolean;
  courseId: string;
  createdAt: string;
  updatedAt: string;
};

export type LessonWithProgress = Lesson & {
  isCompleted: boolean;
  completedAt: string | null;
};

export type Enrollment = {
  id: string;
  userId: string;
  courseId: string;
  progressPercent: number;
  enrolledAt: string;
  completedAt: string | null;
};

export type EnrollmentWithCourse = Enrollment & {
  course: Course & {
    instructor: { id: string; name: string; image: string | null };
    _count: { lessons: number };
  };
  _count: {
    lessonProgress: number;
  };
};

export type EnrollmentWithProgress = Enrollment & {
  course: Course & {
    instructor: { id: string; name: string; image: string | null };
    lessons: Lesson[];
    _count: { lessons: number };
  };
  lessonProgress: Array<{ lessonId: string; completedAt: string | null }>;
  completedLessons: string[];
};

export type EnrollmentForCertificate = Enrollment & {
  user: { id: string; name: string; email: string };
  course: {
    id: string;
    title: string;
    slug: string;
    instructor: { id: string; name: string };
  };
};

export type Review = {
  id: string;
  rating: number;
  comment: string | null;
  userId: string;
  courseId: string;
  createdAt: string;
  user: { id: string; name: string; image: string | null };
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  _count?: { courses: number };
};

export type PaginatedResponse<T> = {
  data: T[];
  nextCursor: string | null;
  prevCursor: string | null;
  hasMore: boolean;
  hasPrevious: boolean;
};

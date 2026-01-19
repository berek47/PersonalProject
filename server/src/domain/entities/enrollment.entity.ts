export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  progressPercent: number;
  completedAt?: Date | null;
  enrolledAt: Date;
}

export interface CreateEnrollmentDTO {
  userId: string;
  courseId: string;
}

export interface UpdateEnrollmentDTO {
  progressPercent?: number;
  completedAt?: Date;
}

export interface EnrollmentWithDetails extends Enrollment {
  user: {
    id: string;
    name: string;
    email: string;
    image?: string | null;
  };
  course: {
    id: string;
    title: string;
    slug: string;
    thumbnail?: string | null;
    instructor: {
      id: string;
      name: string;
      image?: string | null;
    };
    _count: {
      lessons: number;
    };
  };
  _count: {
    lessonProgress: number;
  };
}

export interface EnrollmentWithFullDetails extends Enrollment {
  user: {
    id: string;
    name: string;
    email: string;
    image?: string | null;
  };
  course: {
    id: string;
    title: string;
    slug: string;
    thumbnail?: string | null;
    instructorId: string;
    instructor: {
      id: string;
      name: string;
    };
  };
}

export interface LessonProgressItem {
  lessonId: string;
  completedAt: Date | null;
}

export interface EnrollmentWithLessonProgress extends Enrollment {
  course: {
    id: string;
    title: string;
    slug: string;
    thumbnail?: string | null;
    instructor: {
      id: string;
      name: string;
      image?: string | null;
    };
    lessons: Array<{
      id: string;
      title: string;
      slug: string;
      content: string;
      videoUrl?: string | null;
      duration?: number | null;
      order: number;
      isPublished: boolean;
      courseId: string;
      createdAt: Date;
      updatedAt: Date;
    }>;
    _count: {
      lessons: number;
    };
  };
  lessonProgress: LessonProgressItem[];
}

export interface EnrollmentForCertificate extends Enrollment {
  user: {
    id: string;
    name: string;
    email: string;
  };
  course: {
    id: string;
    title: string;
    slug: string;
    instructor: {
      id: string;
      name: string;
    };
  };
}

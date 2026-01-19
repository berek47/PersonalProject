import { PrismaClient } from '@prisma/client';
import { IEnrollmentRepository } from '../../../domain/repositories/enrollment.repository';
import { Enrollment, CreateEnrollmentDTO, UpdateEnrollmentDTO, EnrollmentWithDetails, EnrollmentWithFullDetails, EnrollmentWithLessonProgress, EnrollmentForCertificate } from '../../../domain/entities/enrollment.entity';

export class EnrollmentRepositoryImpl implements IEnrollmentRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: CreateEnrollmentDTO): Promise<Enrollment> {
    return this.prisma.enrollment.create({
      data: {
        userId: data.userId,
        courseId: data.courseId,
      },
    });
  }

  async findById(id: string): Promise<EnrollmentWithDetails | null> {
    return this.prisma.enrollment.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
        course: {
          select: {
            id: true,
            title: true,
            slug: true,
            thumbnail: true,
          },
        },
      },
    }) as Promise<EnrollmentWithDetails | null>;
  }

  async findByIdWithDetails(id: string): Promise<EnrollmentWithFullDetails | null> {
    return this.prisma.enrollment.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
        course: {
          select: {
            id: true,
            title: true,
            slug: true,
            thumbnail: true,
            instructorId: true,
            instructor: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    }) as Promise<EnrollmentWithFullDetails | null>;
  }

  async findByUserAndCourse(userId: string, courseId: string): Promise<Enrollment | null> {
    return this.prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
    });
  }

  async findByUserAndCourseWithProgress(userId: string, courseId: string): Promise<EnrollmentWithLessonProgress | null> {
    const enrollment = await this.prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
      include: {
        course: {
          include: {
            instructor: {
              select: {
                id: true,
                name: true,
                image: true,
              },
            },
            lessons: {
              orderBy: { order: 'asc' },
            },
            _count: {
              select: {
                lessons: {
                  where: { isPublished: true },
                },
              },
            },
          },
        },
      },
    });

    if (!enrollment) {
      return null;
    }

    const lessonIds = enrollment.course.lessons.map(l => l.id);
    const lessonProgress = await this.prisma.lessonProgress.findMany({
      where: {
        userId,
        lessonId: { in: lessonIds },
        isCompleted: true,
      },
      select: {
        lessonId: true,
        completedAt: true,
      },
    });

    return {
      ...enrollment,
      lessonProgress,
    } as EnrollmentWithLessonProgress;
  }

  async findByIdForCertificate(id: string): Promise<EnrollmentForCertificate | null> {
    return this.prisma.enrollment.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        course: {
          select: {
            id: true,
            title: true,
            slug: true,
            instructor: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    }) as Promise<EnrollmentForCertificate | null>;
  }

  async findByUser(userId: string, page: number, limit: number): Promise<{ enrollments: EnrollmentWithDetails[]; total: number }> {
    const skip = (page - 1) * limit;

    const [enrollmentsRaw, total] = await Promise.all([
      this.prisma.enrollment.findMany({
        where: { userId },
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              image: true,
            },
          },
          course: {
            include: {
              instructor: {
                select: {
                  id: true,
                  name: true,
                  image: true,
                },
              },
              _count: {
                select: {
                  lessons: {
                    where: { isPublished: true },
                  },
                },
              },
            },
          },
        },
        orderBy: { enrolledAt: 'desc' },
      }),
      this.prisma.enrollment.count({ where: { userId } }),
    ]);

    const courseIds = enrollmentsRaw.map(e => e.courseId);
    const lessonProgressCounts = await this.prisma.lessonProgress.groupBy({
      by: ['lessonId'],
      where: {
        userId,
        isCompleted: true,
        lesson: {
          courseId: { in: courseIds },
        },
      },
      _count: true,
    });

    // Get lesson to course mapping
    const lessons = await this.prisma.lesson.findMany({
      where: { courseId: { in: courseIds } },
      select: { id: true, courseId: true },
    });
    const lessonToCourse = new Map(lessons.map(l => [l.id, l.courseId]));

    const completedPerCourse = new Map<string, number>();
    for (const progress of lessonProgressCounts) {
      const courseId = lessonToCourse.get(progress.lessonId);
      if (courseId) {
        completedPerCourse.set(courseId, (completedPerCourse.get(courseId) || 0) + 1);
      }
    }

    const enrollments = enrollmentsRaw.map(enrollment => ({
      ...enrollment,
      _count: {
        lessonProgress: completedPerCourse.get(enrollment.courseId) || 0,
      },
    }));

    return { enrollments: enrollments as EnrollmentWithDetails[], total };
  }

  async findByCourse(courseId: string, page: number, limit: number): Promise<{ enrollments: EnrollmentWithDetails[]; total: number }> {
    const skip = (page - 1) * limit;

    const [enrollments, total] = await Promise.all([
      this.prisma.enrollment.findMany({
        where: { courseId },
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              image: true,
            },
          },
          course: {
            select: {
              id: true,
              title: true,
              slug: true,
              thumbnail: true,
            },
          },
        },
        orderBy: { enrolledAt: 'desc' },
      }),
      this.prisma.enrollment.count({ where: { courseId } }),
    ]);

    return { enrollments: enrollments as EnrollmentWithDetails[], total };
  }

  async update(id: string, data: UpdateEnrollmentDTO): Promise<Enrollment> {
    return this.prisma.enrollment.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.enrollment.delete({
      where: { id },
    });
  }
}

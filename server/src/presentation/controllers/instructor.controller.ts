import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { prisma } from '../../infrastructure/database/prisma.service';
import { BadRequestError, NotFoundError } from '../../shared/errors/app-error';

export class InstructorController {
  getStats = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.userId;

      if (!userId) {
        throw new BadRequestError('User ID is required');
      }

      // Get instructor's courses
      const courses = await prisma.course.findMany({
        where: { instructorId: userId },
        include: {
          enrollments: {
            include: {
              user: { select: { id: true, name: true, email: true } },
            },
            orderBy: { enrolledAt: 'desc' },
            take: 5,
          },
          reviews: true,
        },
      });

      const totalCourses = courses.length;
      const publishedCourses = courses.filter(c => c.status === 'PUBLISHED').length;

      // Calculate total students (unique enrollments across all courses)
      const allEnrollments = courses.flatMap(c => c.enrollments);
      const uniqueStudentIds = new Set(allEnrollments.map(e => e.userId));
      const totalStudents = uniqueStudentIds.size;

      // Calculate total revenue
      const totalRevenue = allEnrollments.reduce((sum, e) => {
        const course = courses.find(c => c.id === e.courseId);
        return sum + (course ? Number(course.price) : 0);
      }, 0);

      // Calculate average rating
      const allReviews = courses.flatMap(c => c.reviews);
      const averageRating = allReviews.length > 0
        ? allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
        : null;

      // Get recent enrollments with course info
      const recentEnrollments = allEnrollments
        .sort((a, b) => new Date(b.enrolledAt).getTime() - new Date(a.enrolledAt).getTime())
        .slice(0, 5)
        .map(e => {
          const course = courses.find(c => c.id === e.courseId);
          return {
            id: e.id,
            enrolledAt: e.enrolledAt.toISOString(),
            user: {
              id: e.user.id,
              name: e.user.name,
              email: e.user.email,
            },
            course: {
              id: course?.id,
              title: course?.title,
            },
          };
        });

      res.json({
        totalCourses,
        publishedCourses,
        totalStudents,
        totalRevenue,
        averageRating,
        recentEnrollments,
      });
    } catch (error) {
      next(error);
    }
  };

  getCourses = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.userId;

      if (!userId) {
        throw new BadRequestError('User ID is required');
      }

      const courses = await prisma.course.findMany({
        where: { instructorId: userId },
        include: {
          category: { select: { id: true, name: true } },
          _count: {
            select: { lessons: true, enrollments: true, reviews: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      });

      res.json({
        data: courses.map(c => ({
          ...c,
          createdAt: c.createdAt.toISOString(),
          updatedAt: c.updatedAt.toISOString(),
        })),
      });
    } catch (error) {
      next(error);
    }
  };

  getCourseWithLessons = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.userId;
      const { courseId } = req.params;

      if (!userId) {
        throw new BadRequestError('User ID is required');
      }

      const course = await prisma.course.findUnique({
        where: { id: courseId },
        include: {
          category: { select: { id: true, name: true } },
          lessons: { orderBy: { order: 'asc' } },
        },
      });

      if (!course) {
        throw new NotFoundError('Course not found');
      }

      // Verify the user is the instructor or admin
      if (course.instructorId !== userId && req.user?.role !== 'ADMIN') {
        throw new BadRequestError('You do not have permission to view this course');
      }

      res.json({
        ...course,
        createdAt: course.createdAt.toISOString(),
        updatedAt: course.updatedAt.toISOString(),
        lessons: course.lessons.map(l => ({
          ...l,
          createdAt: l.createdAt.toISOString(),
          updatedAt: l.updatedAt.toISOString(),
        })),
      });
    } catch (error) {
      next(error);
    }
  };

  submitApplication = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.userId;
      const { expertise, experience, bio, courseTopic, sampleVideo, linkedin, website } = req.body;

      if (!userId) {
        throw new BadRequestError('User ID is required');
      }

      // Check if user already has a pending or approved application
      const existingApplication = await prisma.instructorApplication.findFirst({
        where: {
          userId,
          status: { in: ['PENDING', 'APPROVED'] },
        },
      });

      if (existingApplication) {
        throw new BadRequestError(
          existingApplication.status === 'PENDING'
            ? 'You already have a pending application'
            : 'Your application has already been approved'
        );
      }

      // Check if user is already an instructor
      const user = await prisma.user.findUnique({
        where: { id: userId },
      });

      if (user?.role === 'INSTRUCTOR' || user?.role === 'ADMIN') {
        throw new BadRequestError('You are already an instructor');
      }

      const application = await prisma.instructorApplication.create({
        data: {
          userId,
          expertise,
          experience,
          bio,
          courseTopic,
          sampleVideo: sampleVideo || null,
          linkedin: linkedin || null,
          website: website || null,
          status: 'PENDING',
        },
      });

      res.status(201).json({
        success: true,
        application: {
          ...application,
          createdAt: application.createdAt.toISOString(),
        },
      });
    } catch (error) {
      next(error);
    }
  };

  getMyApplication = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.userId;

      if (!userId) {
        throw new BadRequestError('User ID is required');
      }

      const application = await prisma.instructorApplication.findFirst({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      });

      res.json({
        application: application
          ? {
              ...application,
              createdAt: application.createdAt.toISOString(),
              reviewedAt: application.reviewedAt?.toISOString() || null,
            }
          : null,
      });
    } catch (error) {
      next(error);
    }
  };
}

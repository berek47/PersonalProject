import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { prisma } from '../../infrastructure/database/prisma.service';
import { NotFoundError, ForbiddenError } from '../../shared/errors/app-error';

export class AdminController {
  //  DASHBOARD STATS

  getStats = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const [
        totalUsers,
        totalStudents,
        totalInstructors,
        totalCourses,
        publishedCourses,
        totalEnrollments,
        totalRevenue,
        pendingApplications,
        recentUsers,
        recentEnrollments,
      ] = await Promise.all([
        prisma.user.count(),
        prisma.user.count({ where: { role: 'STUDENT' } }),
        prisma.user.count({ where: { role: 'INSTRUCTOR' } }),
        prisma.course.count(),
        prisma.course.count({ where: { status: 'PUBLISHED' } }),
        prisma.enrollment.count(),
        prisma.payment.aggregate({
          where: { status: 'COMPLETED' },
          _sum: { amount: true },
        }),
        prisma.instructorApplication.count({ where: { status: 'PENDING' } }),
        prisma.user.findMany({
          take: 5,
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,
          },
        }),
        prisma.enrollment.findMany({
          take: 5,
          orderBy: { enrolledAt: 'desc' },
          include: {
            user: { select: { name: true, email: true } },
            course: { select: { title: true } },
          },
        }),
      ]);

      res.json({
        totalUsers,
        totalStudents,
        totalInstructors,
        totalCourses,
        publishedCourses,
        totalEnrollments,
        totalRevenue: totalRevenue._sum.amount || 0,
        pendingApplications,
        recentUsers: recentUsers.map((u) => ({
          ...u,
          createdAt: u.createdAt.toISOString(),
        })),
        recentEnrollments: recentEnrollments.map((e) => ({
          id: e.id,
          user: e.user,
          course: e.course,
          enrolledAt: e.enrolledAt.toISOString(),
        })),
      });
    } catch (error) {
      next(error);
    }
  };

  // USER MANAGEMENT

  getUsers = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { search, role, page = '1', limit = '20' } = req.query;
      const pageNum = parseInt(page as string, 10);
      const limitNum = parseInt(limit as string, 10);
      const skip = (pageNum - 1) * limitNum;

      const where: any = {};

      if (search) {
        where.OR = [
          { name: { contains: search as string, mode: 'insensitive' } },
          { email: { contains: search as string, mode: 'insensitive' } },
        ];
      }

      if (role && role !== 'ALL') {
        where.role = role;
      }

      const [users, total] = await Promise.all([
        prisma.user.findMany({
          where,
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
            role: true,
            banned: true,
            bannedAt: true,
            bannedReason: true,
            emailVerified: true,
            createdAt: true,
            _count: {
              select: {
                enrollments: true,
                instructorCourses: true,
                reviews: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
          skip,
          take: limitNum,
        }),
        prisma.user.count({ where }),
      ]);

      res.json({
        users: users.map((u) => ({
          ...u,
          createdAt: u.createdAt.toISOString(),
          bannedAt: u.bannedAt?.toISOString() || null,
        })),
        total,
        pages: Math.ceil(total / limitNum),
        currentPage: pageNum,
      });
    } catch (error) {
      next(error);
    }
  };

  updateUserRole = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { role } = req.body;

      if (id === req.user?.userId && role !== 'ADMIN') {
        throw new ForbiddenError('Cannot change your own admin role');
      }

      await prisma.user.update({
        where: { id },
        data: { role },
      });

      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  };

  banUser = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { reason } = req.body;

      if (id === req.user?.userId) {
        throw new ForbiddenError('Cannot ban yourself');
      }

      await prisma.user.update({
        where: { id },
        data: {
          banned: true,
          bannedAt: new Date(),
          bannedReason: reason,
        },
      });

      await prisma.session.deleteMany({
        where: { userId: id },
      });

      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  };

  unbanUser = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;

      await prisma.user.update({
        where: { id },
        data: {
          banned: false,
          bannedAt: null,
          bannedReason: null,
        },
      });

      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  };

  // COURSE MANAGEMENT

  getCourses = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { search, status, page = '1', limit = '20' } = req.query;
      const pageNum = parseInt(page as string, 10);
      const limitNum = parseInt(limit as string, 10);
      const skip = (pageNum - 1) * limitNum;

      const where: any = {};

      if (search) {
        where.OR = [
          { title: { contains: search as string, mode: 'insensitive' } },
          { instructor: { name: { contains: search as string, mode: 'insensitive' } } },
        ];
      }

      if (status && status !== 'ALL') {
        where.status = status;
      }

      const [coursesRaw, total] = await Promise.all([
        prisma.course.findMany({
          where,
          include: {
            instructor: { select: { id: true, name: true, email: true } },
            category: { select: { id: true, name: true } },
            _count: {
              select: { lessons: true, enrollments: true, reviews: true },
            },
          },
          orderBy: { createdAt: 'desc' },
          skip,
          take: limitNum,
        }),
        prisma.course.count({ where }),
      ]);

      res.json({
        courses: coursesRaw.map((course) => ({
          ...course,
          price: Number(course.price),
          createdAt: course.createdAt.toISOString(),
          updatedAt: course.updatedAt.toISOString(),
        })),
        total,
        pages: Math.ceil(total / limitNum),
        currentPage: pageNum,
      });
    } catch (error) {
      next(error);
    }
  };

  updateCourseStatus = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      await prisma.course.update({
        where: { id },
        data: { status },
      });

      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  };

  deleteCourse = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;

      await prisma.course.delete({
        where: { id },
      });

      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  };

  // INSTRUCTOR APPLICATIONS

  getApplications = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { status, page = '1', limit = '20' } = req.query;
      const pageNum = parseInt(page as string, 10);
      const limitNum = parseInt(limit as string, 10);
      const skip = (pageNum - 1) * limitNum;

      const where: any = {};

      if (status && status !== 'ALL') {
        where.status = status;
      }

      const [applications, total] = await Promise.all([
        prisma.instructorApplication.findMany({
          where,
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                image: true,
                createdAt: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
          skip,
          take: limitNum,
        }),
        prisma.instructorApplication.count({ where }),
      ]);

      res.json({
        applications: applications.map((app) => ({
          ...app,
          createdAt: app.createdAt.toISOString(),
          reviewedAt: app.reviewedAt?.toISOString() || null,
          user: {
            ...app.user,
            createdAt: app.user.createdAt.toISOString(),
          },
        })),
        total,
        pages: Math.ceil(total / limitNum),
        currentPage: pageNum,
      });
    } catch (error) {
      next(error);
    }
  };

  approveApplication = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { notes } = req.body;

      const application = await prisma.instructorApplication.findUnique({
        where: { id },
      });

      if (!application) {
        throw new NotFoundError('Application not found');
      }
      
      await prisma.$transaction([
        prisma.instructorApplication.update({
          where: { id },
          data: {
            status: 'APPROVED',
            reviewedAt: new Date(),
            reviewedBy: req.user?.userId,
            reviewNotes: notes,
          },
        }),
        prisma.user.update({
          where: { id: application.userId },
          data: { role: 'INSTRUCTOR' },
        }),
      ]);

      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  };

  rejectApplication = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { notes } = req.body;

      await prisma.instructorApplication.update({
        where: { id },
        data: {
          status: 'REJECTED',
          reviewedAt: new Date(),
          reviewedBy: req.user?.userId,
          reviewNotes: notes,
        },
      });

      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  };
}

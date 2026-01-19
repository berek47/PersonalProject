import { Router } from 'express';
import { InstructorController } from '../controllers/instructor.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { createRateLimiter } from '../middleware/rate-limit.middleware';

const router = Router();
const instructorController = new InstructorController();

// All instructor routes require authentication
router.use(authenticate);

// Application endpoints
router.post('/apply', createRateLimiter, instructorController.submitApplication);
router.get('/my-application', instructorController.getMyApplication);

// Instructor dashboard endpoints
router.get('/stats', authorize('INSTRUCTOR', 'ADMIN'), instructorController.getStats);
router.get('/courses', authorize('INSTRUCTOR', 'ADMIN'), instructorController.getCourses);
router.get('/courses/:courseId', authorize('INSTRUCTOR', 'ADMIN'), instructorController.getCourseWithLessons);

export default router;

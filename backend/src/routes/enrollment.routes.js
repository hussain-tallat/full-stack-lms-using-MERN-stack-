import express from 'express';
import {
  enrollInCourse,
  getMyEnrollments,
  getCourseEnrollments,
  unenroll,
  checkEnrollment,
  adminEnrollStudent,
} from '../controllers/enrollment.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { isInstructorOrAdmin, isAdmin, isStudent } from '../middlewares/role.middleware.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Student routes
router.post('/', isStudent, enrollInCourse);
router.get('/my', isStudent, getMyEnrollments);
router.get('/check/:courseId', isStudent, checkEnrollment);
router.delete('/:id', isStudent, unenroll);

// Instructor/Admin routes
router.get('/courses/:courseId', isInstructorOrAdmin, getCourseEnrollments);
router.post('/admin', authenticate, isAdmin, adminEnrollStudent);

export default router;

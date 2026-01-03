import express from 'express';
import {
  markLessonComplete,
  updateLastAccessed,
  getCourseProgress,
  getCourseAnalytics,
} from '../controllers/progress.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { isInstructorOrAdmin, isStudent } from '../middlewares/role.middleware.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Student routes
router.post('/complete', isStudent, markLessonComplete);
router.post('/access', isStudent, updateLastAccessed);
router.get('/course/:courseId', isStudent, getCourseProgress);

// Instructor/Admin routes
router.get('/analytics/:courseId', isInstructorOrAdmin, getCourseAnalytics);

export default router;

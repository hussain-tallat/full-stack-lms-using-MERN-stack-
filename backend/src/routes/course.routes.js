import express from 'express';
import {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  getInstructorCourses,
  assignInstructor,
} from '../controllers/course.controller.js';
import { authenticate, optionalAuth } from '../middlewares/auth.middleware.js';
import { isAdmin, isInstructorOrAdmin } from '../middlewares/role.middleware.js';
import { uploadImage, handleUploadError } from '../middlewares/upload.middleware.js';

const router = express.Router();

// Public routes
router.get('/', optionalAuth, getAllCourses);

// Instructor routes (place before '/:id' to avoid route shadowing)
router.get('/instructor/my', authenticate, isInstructorOrAdmin, getInstructorCourses);

// Get by id must come after more specific routes
router.get('/:id', optionalAuth, getCourseById);

// Protected routes
router.post('/', authenticate, isAdmin, uploadImage, handleUploadError, createCourse);
router.put('/:id', authenticate, isInstructorOrAdmin, uploadImage, handleUploadError, updateCourse);
router.put('/:id/assign-instructor', authenticate, isAdmin, assignInstructor);
router.delete('/:id', authenticate, isAdmin, deleteCourse);

// (instructor route moved earlier)

export default router;

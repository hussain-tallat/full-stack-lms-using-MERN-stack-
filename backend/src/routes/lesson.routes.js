import express from 'express';
import {
  createLesson,
  getCourseLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
} from '../controllers/lesson.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { isInstructor } from '../middlewares/role.middleware.js';
import { uploadVideo, handleUploadError } from '../middlewares/upload.middleware.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Course lessons routes
router.post('/courses/:courseId/lessons', isInstructor, uploadVideo, handleUploadError, createLesson);
router.get('/courses/:courseId/lessons', getCourseLessons);

// Individual lesson routes
router.get('/lessons/:id', getLessonById);
router.put('/lessons/:id', isInstructor, uploadVideo, handleUploadError, updateLesson);
router.delete('/lessons/:id', isInstructor, deleteLesson);

export default router;

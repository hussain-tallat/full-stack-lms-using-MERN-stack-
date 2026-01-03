import Progress from '../models/Progress.js';
import Lesson from '../models/Lesson.js';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';

/**
 * @route   POST /api/progress/complete
 * @desc    Mark lesson as complete
 * @access  Private (Student)
 */
export const markLessonComplete = async (req, res, next) => {
  try {
    const { lessonId, courseId } = req.body;

    // Check if lesson exists
    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found',
      });
    }

    // Check if user is enrolled
    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId,
    });

    if (!enrollment) {
      return res.status(403).json({
        success: false,
        message: 'You must be enrolled in this course',
      });
    }

    // Find or create progress
    let progress = await Progress.findOne({
      student: req.user._id,
      lesson: lessonId,
    });

    if (progress) {
      progress.completed = true;
      progress.completedAt = new Date();
      progress.lastAccessedAt = new Date();
    } else {
      progress = await Progress.create({
        student: req.user._id,
        lesson: lessonId,
        course: courseId,
        completed: true,
        completedAt: new Date(),
      });
    }

    await progress.save();

    res.status(200).json({
      success: true,
      message: 'Lesson marked as complete',
      data: progress,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/progress/access
 * @desc    Update last accessed time for a lesson
 * @access  Private (Student)
 */
export const updateLastAccessed = async (req, res, next) => {
  try {
    const { lessonId, courseId } = req.body;

    // Find or create progress
    let progress = await Progress.findOne({
      student: req.user._id,
      lesson: lessonId,
    });

    if (progress) {
      progress.lastAccessedAt = new Date();
      await progress.save();
    } else {
      progress = await Progress.create({
        student: req.user._id,
        lesson: lessonId,
        course: courseId,
        lastAccessedAt: new Date(),
      });
    }

    res.status(200).json({
      success: true,
      data: progress,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/progress/course/:courseId
 * @desc    Get student's progress for a course
 * @access  Private (Student)
 */
export const getCourseProgress = async (req, res, next) => {
  try {
    const { courseId } = req.params;

    // Get all lessons for the course
    const lessons = await Lesson.find({ course: courseId }).sort({ order: 1 });

    // Get progress for all lessons
    const progress = await Progress.find({
      student: req.user._id,
      course: courseId,
    });

    // Calculate completion percentage
    const totalLessons = lessons.length;
    const completedLessons = progress.filter((p) => p.completed).length;
    const completionPercentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    // Map lessons with progress
    const lessonsWithProgress = lessons.map((lesson) => {
      const lessonProgress = progress.find((p) => p.lesson.toString() === lesson._id.toString());
      return {
        lesson: lesson,
        completed: lessonProgress?.completed || false,
        completedAt: lessonProgress?.completedAt || null,
        lastAccessedAt: lessonProgress?.lastAccessedAt || null,
      };
    });

    res.status(200).json({
      success: true,
      data: {
        courseId,
        totalLessons,
        completedLessons,
        completionPercentage,
        lessons: lessonsWithProgress,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/progress/analytics/:courseId
 * @desc    Get course analytics (for instructor/admin)
 * @access  Private (Instructor/Admin)
 */
export const getCourseAnalytics = async (req, res, next) => {
  try {
    const { courseId } = req.params;

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    // Check if user is the instructor or admin
    if (req.user.role !== 'admin' && course.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view analytics for this course',
      });
    }

    // Get total enrollments
    const totalEnrollments = await Enrollment.countDocuments({ course: courseId });

    // Get total lessons
    const totalLessons = await Lesson.countDocuments({ course: courseId });

    // Get progress data
    const progressData = await Progress.aggregate([
      { $match: { course: course._id } },
      {
        $group: {
          _id: '$student',
          completedLessons: {
            $sum: { $cond: ['$completed', 1, 0] },
          },
        },
      },
    ]);

    // Calculate average completion
    const totalCompletions = progressData.reduce((sum, item) => sum + item.completedLessons, 0);
    const averageCompletion = totalEnrollments > 0 && totalLessons > 0
      ? Math.round((totalCompletions / (totalEnrollments * totalLessons)) * 100)
      : 0;

    // Get students who completed the course
    const completedStudents = progressData.filter((item) => item.completedLessons === totalLessons).length;

    res.status(200).json({
      success: true,
      data: {
        courseId,
        totalEnrollments,
        totalLessons,
        averageCompletion,
        completedStudents,
        completionRate: totalEnrollments > 0 ? Math.round((completedStudents / totalEnrollments) * 100) : 0,
      },
    });
  } catch (error) {
    next(error);
  }
};

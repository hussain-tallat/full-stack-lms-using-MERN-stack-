import Lesson from '../models/Lesson.js';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';

/**
 * @route   POST /api/courses/:courseId/lessons
 * @desc    Create a new lesson
 * @access  Private (Admin/Instructor)
 */
export const createLesson = async (req, res, next) => {
  try {
    const { title, content, order, duration } = req.body;
    const { courseId } = req.params;

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    // Only the assigned instructor may add lessons to their course
    if (!course.instructor || course.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to add lessons to this course',
      });
    }

    // Note: file uploads are accepted by middleware but not uploaded to external services.

    // Get the next order number if not provided
    let lessonOrder = order;
    if (!lessonOrder) {
      const lastLesson = await Lesson.findOne({ course: courseId }).sort({ order: -1 });
      lessonOrder = lastLesson ? lastLesson.order + 1 : 1;
    }

    const lesson = await Lesson.create({
      title,
      content,
      course: courseId,
      order: lessonOrder,
      duration: duration || 0,
    });

    res.status(201).json({
      success: true,
      message: 'Lesson created successfully',
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/courses/:courseId/lessons
 * @desc    Get all lessons for a course
 * @access  Private (Enrolled students, Instructor, Admin)
 */
export const getCourseLessons = async (req, res, next) => {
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

    // Check if user is enrolled, instructor, or admin
    const isInstructor = course.instructor.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isInstructor && !isAdmin) {
      const enrollment = await Enrollment.findOne({
        student: req.user._id,
        course: courseId,
      });

      if (!enrollment) {
        return res.status(403).json({
          success: false,
          message: 'You must be enrolled in this course to view lessons',
        });
      }
    }

    const lessons = await Lesson.find({ course: courseId }).sort({ order: 1 });

    res.status(200).json({
      success: true,
      data: lessons,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/lessons/:id
 * @desc    Get single lesson
 * @access  Private (Enrolled students, Instructor, Admin)
 */
export const getLessonById = async (req, res, next) => {
  try {
    const lesson = await Lesson.findById(req.params.id).populate('course');

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found',
      });
    }

    // Check if user is enrolled, instructor, or admin
    const isInstructor = lesson.course.instructor.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isInstructor && !isAdmin) {
      const enrollment = await Enrollment.findOne({
        student: req.user._id,
        course: lesson.course._id,
      });

      if (!enrollment) {
        return res.status(403).json({
          success: false,
          message: 'You must be enrolled in this course to view this lesson',
        });
      }
    }

    res.status(200).json({
      success: true,
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/lessons/:id
 * @desc    Update lesson
 * @access  Private (Admin/Instructor)
 */
export const updateLesson = async (req, res, next) => {
  try {
    const { title, content, order, duration } = req.body;

    const lesson = await Lesson.findById(req.params.id).populate('course');

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found',
      });
    }

    // Only the assigned instructor may update this lesson
    if (!lesson.course.instructor || lesson.course.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this lesson',
      });
    }

    // File uploads are accepted by middleware but not forwarded to external services.

    // Update fields
    if (title) lesson.title = title;
    if (content) lesson.content = content;
    if (order) lesson.order = order;
    if (duration) lesson.duration = duration;

    await lesson.save();

    res.status(200).json({
      success: true,
      message: 'Lesson updated successfully',
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/lessons/:id
 * @desc    Delete lesson
 * @access  Private (Admin/Instructor)
 */
export const deleteLesson = async (req, res, next) => {
  try {
    const lesson = await Lesson.findById(req.params.id).populate('course');

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found',
      });
    }

    // Only the assigned instructor may delete this lesson
    if (!lesson.course.instructor || lesson.course.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this lesson',
      });
    }

    await lesson.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Lesson deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

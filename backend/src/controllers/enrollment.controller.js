import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';
import { formatListResponse } from '../utils/list.util.js';

/**
 * @route   POST /api/enrollments
 * @desc    Enroll in a course
 * @access  Private (Student)
 */
export const enrollInCourse = async (req, res, next) => {
  try {
    const { courseId } = req.body;

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId,
    });

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: 'You are already enrolled in this course',
      });
    }

    // Create enrollment
    const enrollment = await Enrollment.create({
      student: req.user._id,
      course: courseId,
    });

    await enrollment.populate('course', 'title description thumbnail');

    res.status(201).json({
      success: true,
      message: 'Enrolled successfully',
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/enrollments/my
 * @desc    Get current user's enrollments
 * @access  Private (Student)
 */
export const getMyEnrollments = async (req, res, next) => {
  try {
    const query = { student: req.user._id };
    const enrollments = await Enrollment.find(query)
      .populate('course')
      .sort({ enrolledAt: -1 });

    res.status(200).json(formatListResponse(enrollments));
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/courses/:courseId/enrollments
 * @desc    Get enrollments for a course
 * @access  Private (Instructor/Admin)
 */
export const getCourseEnrollments = async (req, res, next) => {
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
        message: 'Not authorized to view enrollments for this course',
      });
    }

    const query = { course: courseId };
    const enrollments = await Enrollment.find(query)
      .populate('student', 'name email')
      .sort({ enrolledAt: -1 });

    res.status(200).json(formatListResponse(enrollments));
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/enrollments/:id
 * @desc    Unenroll from course
 * @access  Private (Admin or Student themselves)
 */
export const unenroll = async (req, res, next) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found',
      });
    }

    // Check if user is admin or the enrolled student
    if (req.user.role !== 'admin' && enrollment.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this enrollment',
      });
    }

    await enrollment.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Unenrolled successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/enrollments/check/:courseId
 * @desc    Check if user is enrolled in a course
 * @access  Private
 */
export const checkEnrollment = async (req, res, next) => {
  try {
    const { courseId } = req.params;

    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId,
    });

    res.status(200).json({
      success: true,
      data: {
        isEnrolled: !!enrollment,
        enrollment: enrollment || null,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/enrollments/admin
 * @desc    Enroll a student in a course (Admin only)
 * @access  Private (Admin)
 */
export const adminEnrollStudent = async (req, res, next) => {
  try {
    const { studentId, courseId } = req.body;

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    // Check if student exists
    const User = (await import('../models/User.js')).default;
    const student = await User.findById(studentId);
    if (!student || student.role !== 'student') {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID',
      });
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      student: studentId,
      course: courseId,
    });

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: 'Student is already enrolled in this course',
      });
    }

    // Create enrollment
    const enrollment = await Enrollment.create({
      student: studentId,
      course: courseId,
    });

    await enrollment.populate('course', 'title description thumbnail');
    await enrollment.populate('student', 'name email');

    res.status(201).json({
      success: true,
      message: 'Student enrolled successfully',
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};

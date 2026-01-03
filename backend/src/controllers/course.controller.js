import Course from '../models/Course.js';
import Lesson from '../models/Lesson.js';
import Enrollment from '../models/Enrollment.js';
import User from '../models/User.js';
import { formatListResponse } from '../utils/list.util.js';

/**
 * @route   POST /api/courses
 * @desc    Create a new course
 * @access  Private (Admin/Instructor)
 */
export const createCourse = async (req, res, next) => {
  try {
    const { title, description, instructor } = req.body;

    // Only admins can create courses (instructors cannot self-create)
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only admins can create courses',
      });
    }

    // Validate instructor assignment (cannot auto-assign)
    if (!instructor) {
      return res.status(400).json({
        success: false,
        message: 'Instructor is required when creating a course',
      });
    }

    const instructorUser = await User.findById(instructor);
    if (!instructorUser || instructorUser.role !== 'instructor') {
      return res.status(400).json({
        success: false,
        message: 'Instructor must be a valid instructor account',
      });
    }

    const course = await Course.create({
      title,
      description,
      instructor,
    });

    await course.populate('instructor', 'name email');

    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/courses
 * @desc    Get all courses
 * @access  Public
 */
export const getAllCourses = async (req, res, next) => {
  try {
    const { search, instructor } = req.query;

    // Build query
    const query = { isPublished: true };
    if (search) {
      query.$text = { $search: search };
    }
    if (instructor) {
      query.instructor = instructor;
    }

    // Get courses
    const courses = await Course.find(query)
      .populate('instructor', 'name email')
      .populate('lessonsCount')
      .populate('enrollmentsCount')
      .sort({ createdAt: -1 });

    res.status(200).json(formatListResponse(courses));
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/courses/:id
 * @desc    Get single course by ID
 * @access  Public
 */
export const getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name email')
      .populate('lessonsCount')
      .populate('enrollmentsCount');

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    // Get lessons for this course
    const lessons = await Lesson.find({ course: course._id }).sort({ order: 1 });

    res.status(200).json({
      success: true,
      data: {
        ...course.toObject(),
        lessons,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/courses/:id
 * @desc    Update course
 * @access  Private (Admin/Instructor)
 */
export const updateCourse = async (req, res, next) => {
  try {
    const { title, description, instructor, isPublished } = req.body;

    const course = await Course.findById(req.params.id);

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
        message: 'Not authorized to update this course',
      });
    }


    // Update fields
    if (title) course.title = title;
    if (description) course.description = description;
    if (instructor && req.user.role === 'admin') course.instructor = instructor;
    if (typeof isPublished !== 'undefined') course.isPublished = isPublished;

    await course.save();
    await course.populate('instructor', 'name email');

    res.status(200).json({
      success: true,
      message: 'Course updated successfully',
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/courses/:id
 * @desc    Delete course
 * @access  Private (Admin only)
 */
export const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    await course.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Course deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/courses/instructor/my
 * @desc    Get instructor's courses
 * @access  Private (Instructor)
 */
export const getInstructorCourses = async (req, res, next) => {
  try {
    const query = { instructor: req.user._id };
    const courses = await Course.find(query)
      .populate('lessonsCount')
      .populate('enrollmentsCount')
      .sort({ createdAt: -1 });

    res.status(200).json(formatListResponse(courses));
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/courses/:id/assign-instructor
 * @desc    Assign instructor to a course
 * @access  Private (Admin only)
 */
export const assignInstructor = async (req, res, next) => {
  try {
    const { instructorId } = req.body;
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    // Verify the user exists and is an instructor
    const instructor = await User.findById(instructorId);

    if (!instructor || instructor.role !== 'instructor') {
      return res.status(400).json({
        success: false,
        message: 'Invalid instructor ID',
      });
    }

    course.instructor = instructorId;
    await course.save();
    await course.populate('instructor', 'name email');

    res.status(200).json({
      success: true,
      message: 'Instructor assigned successfully',
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

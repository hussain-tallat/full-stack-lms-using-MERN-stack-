/**
 * Middleware to check if user has required role(s)
 * @param  {...string} roles - Allowed roles
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.',
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role: ${roles.join(' or ')}`,
      });
    }

    next();
  };
};

/**
 * Check if user is admin
 */
export const isAdmin = authorize('admin');

/**
 * Check if user is instructor or admin
 */
export const isInstructorOrAdmin = authorize('instructor', 'admin');

/**
 * Check if user is instructor
 */
export const isInstructor = authorize('instructor');

/**
 * Check if user is student
 */
export const isStudent = authorize('student');

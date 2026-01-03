import { Link } from 'react-router-dom';

const CourseCard = ({ course, showEnroll = false, onEnroll }) => {
  return (
    <div className="card group">
      <figure className="h-48 overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100 relative">
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg className="w-16 h-16 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
        )}
        {course.isPublished === false && (
          <div className="absolute top-3 right-3">
            <span className="badge badge-warning">Draft</span>
          </div>
        )}
      </figure>

      <div className="card-body">
        <h3 className="text-xl font-bold text-gray-900 line-clamp-2 mb-2">
          {course.title}
        </h3>

        <p className="text-sm text-gray-600 line-clamp-2 mb-4">
          {course.description}
        </p>

        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span>{course.instructor?.name || 'Unknown Instructor'}</span>
        </div>

        <div className="flex items-center gap-2 mb-4">
          {course.lessonsCount !== undefined && (
            <span className="badge badge-primary">
              {course.lessonsCount} Lessons
            </span>
          )}
          {course.enrollmentsCount !== undefined && (
            <span className="badge badge-secondary">
              {course.enrollmentsCount} Students
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 mt-auto">
          <Link to={`/courses/${course._id}`} className="btn btn-primary btn-sm flex-1">
            View Course
          </Link>
          {showEnroll && onEnroll && (
            <button
              onClick={() => onEnroll(course._id)}
              className="btn btn-secondary btn-sm flex-1"
            >
              Enroll
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;

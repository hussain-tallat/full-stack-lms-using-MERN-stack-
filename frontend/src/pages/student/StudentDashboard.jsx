import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { enrollmentsAPI } from '../../api/enrollments.api';
import { progressAPI } from '../../api/progress.api';
import LoadingSpinner from '../../components/LoadingSpinner';
import CourseCard from '../../components/CourseCard';
import toast from 'react-hot-toast';

const StudentDashboard = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [progressData, setProgressData] = useState({});

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const response = await enrollmentsAPI.getMyEnrollments();
      setEnrollments(response.data);

      // Fetch progress for each course
      for (const enrollment of response.data) {
        fetchCourseProgress(enrollment.course._id);
      }
    } catch (error) {
      toast.error('Failed to load enrollments');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCourseProgress = async (courseId) => {
    try {
      const response = await progressAPI.getCourseProgress(courseId);
      setProgressData((prev) => ({
        ...prev,
        [courseId]: response.data,
      }));
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading your dashboard..." />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">My Dashboard</h1>
        <p className="text-lg text-base-content/70">
          Track your learning progress and continue your courses
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="stat bg-base-100 shadow-xl rounded-lg">
          <div className="stat-figure text-primary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block w-8 h-8 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              ></path>
            </svg>
          </div>
          <div className="stat-title">Enrolled Courses</div>
          <div className="stat-value text-primary">{enrollments.length}</div>
        </div>

        <div className="stat bg-base-100 shadow-xl rounded-lg">
          <div className="stat-figure text-secondary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block w-8 h-8 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
              ></path>
            </svg>
          </div>
          <div className="stat-title">Completed Courses</div>
          <div className="stat-value text-secondary">
            {Object.values(progressData).filter((p) => p.completionPercentage === 100).length}
          </div>
        </div>

        <div className="stat bg-base-100 shadow-xl rounded-lg">
          <div className="stat-figure text-accent">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block w-8 h-8 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              ></path>
            </svg>
          </div>
          <div className="stat-title">Avg. Progress</div>
          <div className="stat-value text-accent">
            {enrollments.length > 0
              ? Math.round(
                Object.values(progressData).reduce(
                  (sum, p) => sum + (p.completionPercentage || 0),
                  0
                ) / enrollments.length
              )
              : 0}
            %
          </div>
        </div>
      </div>

      {/* Enrolled Courses */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">My Courses</h2>
          <Link to="/courses" className="btn btn-primary btn-sm">
            Browse More Courses
          </Link>
        </div>

        {enrollments.length === 0 ? (
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body text-center py-16">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-2xl font-bold mb-2">No courses yet</h3>
              <p className="text-base-content/70 mb-4">
                Start your learning journey by enrolling in a course
              </p>
              <Link to="/courses" className="btn btn-primary">
                Explore Courses
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrollments.map((enrollment) => {
              const course = enrollment.course;
              const progress = progressData[course._id];

              return (
                <div key={enrollment._id} className="card bg-base-100 shadow-xl card-hover">
                  <figure className="h-48 overflow-hidden">
                    {course.thumbnail ? (
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        <span className="text-6xl">📚</span>
                      </div>
                    )}
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title">{course.title}</h2>

                    {progress && (
                      <div className="mb-2">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span className="font-semibold">{progress.completionPercentage}%</span>
                        </div>
                        <progress
                          className="progress progress-primary w-full"
                          value={progress.completionPercentage}
                          max="100"
                        ></progress>
                        <p className="text-xs text-base-content/70 mt-1">
                          {progress.completedLessons} of {progress.totalLessons} lessons
                        </p>
                      </div>
                    )}

                    <div className="card-actions justify-end mt-2">
                      <Link to={`/courses/${course._id}`} className="btn btn-primary btn-sm">
                        Continue Learning
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;

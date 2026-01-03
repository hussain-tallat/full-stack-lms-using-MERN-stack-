import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { coursesAPI } from '../../api/courses.api';
import { progressAPI } from '../../api/progress.api';
import LoadingSpinner from '../../components/LoadingSpinner';
import CourseCard from '../../components/CourseCard';
import toast from 'react-hot-toast';

const InstructorDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState({});

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await coursesAPI.getInstructorCourses();
      setCourses(response.data);

      // Fetch analytics for each course
      for (const course of response.data) {
        fetchCourseAnalytics(course._id);
      }
    } catch (error) {
      toast.error('Failed to load courses');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCourseAnalytics = async (courseId) => {
    try {
      const response = await progressAPI.getCourseAnalytics(courseId);
      setAnalytics((prev) => ({
        ...prev,
        [courseId]: response.data,
      }));
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading your dashboard..." />;
  }

  const totalStudents = Object.values(analytics).reduce(
    (sum, a) => sum + (a.totalEnrollments || 0),
    0
  );
  const avgCompletion = courses.length > 0
    ? Math.round(
      Object.values(analytics).reduce((sum, a) => sum + (a.averageCompletion || 0), 0) /
      courses.length
    )
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Instructor Dashboard</h1>
        <p className="text-lg text-base-content/70">
          Manage your courses and track student progress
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
          <div className="stat-title">My Courses</div>
          <div className="stat-value text-primary">{courses.length}</div>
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
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              ></path>
            </svg>
          </div>
          <div className="stat-title">Total Students</div>
          <div className="stat-value text-secondary">{totalStudents}</div>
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
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              ></path>
            </svg>
          </div>
          <div className="stat-title">Avg. Completion</div>
          <div className="stat-value text-accent">{avgCompletion}%</div>
        </div>
      </div>

      {/* Courses */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">My Courses</h2>
        </div>

        {courses.length === 0 ? (
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body text-center py-16">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-2xl font-bold mb-2">No courses yet</h3>
              <p className="text-base-content/70 mb-4">
                Create your first course and start teaching
              </p>
              <div className="text-sm text-base-content/60">Contact admin to create a course for you.</div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => {
              const courseAnalytics = analytics[course._id];

              return (
                <div key={course._id} className="card bg-base-100 shadow-xl card-hover">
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

                    {courseAnalytics && (
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Students:</span>
                          <span className="font-semibold">{courseAnalytics.totalEnrollments}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Avg. Progress:</span>
                          <span className="font-semibold">{courseAnalytics.averageCompletion}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Completed:</span>
                          <span className="font-semibold">{courseAnalytics.completedStudents}</span>
                        </div>
                      </div>
                    )}

                    <div className="card-actions justify-end mt-4">
                      <Link
                        to={`/instructor/courses/${course._id}/lessons`}
                        className="btn btn-primary btn-sm"
                      >
                        Manage Lessons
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

export default InstructorDashboard;

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { coursesAPI } from '../api/courses.api';
import { enrollmentsAPI } from '../api/enrollments.api';
import { progressAPI } from '../api/progress.api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const CourseDetail = () => {
  const { id } = useParams();
  const { user, isStudent } = useAuth();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    fetchCourseDetails();
    if (user) {
      checkEnrollment();
    }
  }, [id, user]);

  const fetchCourseDetails = async () => {
    try {
      const response = await coursesAPI.getCourseById(id);
      setCourse(response.data);
      setLessons(response.data.lessons || []);
    } catch (error) {
      toast.error('Failed to load course details');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const checkEnrollment = async () => {
    try {
      const response = await enrollmentsAPI.checkEnrollment(id);
      setIsEnrolled(response.data.isEnrolled);

      if (response.data.isEnrolled) {
        fetchProgress();
      }
    } catch (error) {
      console.error('Error checking enrollment:', error);
    }
  };

  const fetchProgress = async () => {
    try {
      const response = await progressAPI.getCourseProgress(id);
      setProgress(response.data);
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  const handleEnroll = async () => {
    if (!user) {
      toast.error('Please login to enroll');
      return;
    }

    setEnrolling(true);
    try {
      await enrollmentsAPI.enrollInCourse(id);
      toast.success('Enrolled successfully!');
      setIsEnrolled(true);
      fetchProgress();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to enroll');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading course..." />;
  }

  if (!course) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold">Course not found</h2>
        <Link to="/courses" className="btn btn-primary mt-4">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Course Header */}
      <div className="card bg-base-100 shadow-xl mb-8">
        <div className="card-body">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-lg text-base-content/70 mb-4">{course.description}</p>

              <div className="flex flex-wrap gap-4 mb-4">
                <div className="badge badge-lg badge-primary">
                  👨‍🏫 {course.instructor?.name}
                </div>
                <div className="badge badge-lg badge-outline">
                  📚 {lessons.length} Lessons
                </div>
                {course.enrollmentsCount !== undefined && (
                  <div className="badge badge-lg badge-outline">
                    👥 {course.enrollmentsCount} Students
                  </div>
                )}
              </div>

              {progress && (
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">Your Progress</span>
                    <span>{progress.completionPercentage}%</span>
                  </div>
                  <progress
                    className="progress progress-primary w-full"
                    value={progress.completionPercentage}
                    max="100"
                  ></progress>
                  <p className="text-sm text-base-content/70 mt-1">
                    {progress.completedLessons} of {progress.totalLessons} lessons completed
                  </p>
                </div>
              )}

              {isStudent && !isEnrolled && (
                <button
                  onClick={handleEnroll}
                  className={`btn btn-primary btn-lg ${enrolling ? 'loading' : ''}`}
                  disabled={enrolling}
                >
                  {enrolling ? 'Enrolling...' : 'Enroll in this Course'}
                </button>
              )}

              {isEnrolled && (
                <div className="alert alert-success">
                  <span>✓ You are enrolled in this course</span>
                </div>
              )}
            </div>

            {course.thumbnail && (
              <div className="w-full md:w-1/3">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="rounded-lg shadow-lg w-full"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lessons List */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-2xl mb-4">Course Content</h2>

          {lessons.length === 0 ? (
            <p className="text-base-content/70">No lessons available yet</p>
          ) : (
            <div className="space-y-2">
              {lessons.map((lesson, index) => {
                const lessonProgress = progress?.lessons?.find(
                  (l) => l.lesson._id === lesson._id
                );
                const isCompleted = lessonProgress?.completed || false;

                return (
                  <div
                    key={lesson._id}
                    className={`flex items-center gap-4 p-4 rounded-lg border ${isCompleted ? 'bg-success/10 border-success' : 'bg-base-200'
                      }`}
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-content flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{lesson.title}</h3>
                      {lesson.duration > 0 && (
                        <p className="text-sm text-base-content/70">
                          ⏱️ {lesson.duration} minutes
                        </p>
                      )}
                    </div>
                    {isCompleted && (
                      <div className="badge badge-success">Completed</div>
                    )}
                    {isEnrolled && (
                      <Link
                        to={`/student/lesson/${lesson._id}`}
                        className="btn btn-sm btn-primary"
                      >
                        {isCompleted ? 'Review' : 'Start'}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;

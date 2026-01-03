import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { lessonsAPI } from '../../api/lessons.api';
import { progressAPI } from '../../api/progress.api';
import LoadingSpinner from '../../components/LoadingSpinner';
import toast from 'react-hot-toast';

const LessonView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    fetchLesson();
  }, [id]);

  const fetchLesson = async () => {
    try {
      const response = await lessonsAPI.getLessonById(id);
      setLesson(response.data);

      // Update last accessed
      await progressAPI.updateLastAccessed(id, response.data.course._id);
    } catch (error) {
      toast.error('Failed to load lesson');
      console.error(error);
      navigate('/student');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkComplete = async () => {
    if (!lesson) return;

    setCompleting(true);
    try {
      await progressAPI.markLessonComplete(lesson._id, lesson.course._id);
      toast.success('Lesson marked as complete!');
      navigate(`/courses/${lesson.course._id}`);
    } catch (error) {
      toast.error('Failed to mark lesson as complete');
      console.error(error);
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading lesson..." />;
  }

  if (!lesson) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold">Lesson not found</h2>
        <button onClick={() => navigate('/student')} className="btn btn-primary mt-4">
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Lesson Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate(`/courses/${lesson.course._id}`)}
          className="btn btn-ghost btn-sm mb-4"
        >
          ← Back to Course
        </button>
        <h1 className="text-4xl font-bold mb-2">{lesson.title}</h1>
        <div className="flex gap-4 text-sm text-base-content/70">
          <span>📚 {lesson.course.title}</span>
          {lesson.duration > 0 && <span>⏱️ {lesson.duration} minutes</span>}
        </div>
      </div>

      {/* Video Player */}
      {lesson.videoUrl && (
        <div className="mb-8">
          <div className="aspect-video bg-black rounded-lg overflow-hidden">
            <video
              controls
              className="w-full h-full"
              src={lesson.videoUrl}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}

      {/* Lesson Content */}
      <div className="card bg-base-100 shadow-xl mb-6">
        <div className="card-body">
          <h2 className="card-title text-2xl mb-4">Lesson Content</h2>
          <div className="prose max-w-none">
            <p className="whitespace-pre-wrap">{lesson.content}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => navigate(`/courses/${lesson.course._id}`)}
          className="btn btn-outline"
        >
          Back to Course
        </button>
        <button
          onClick={handleMarkComplete}
          className={`btn btn-primary ${completing ? 'loading' : ''}`}
          disabled={completing}
        >
          {completing ? 'Marking Complete...' : 'Mark as Complete'}
        </button>
      </div>
    </div>
  );
};

export default LessonView;

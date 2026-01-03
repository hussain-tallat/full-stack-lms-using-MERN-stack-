import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useParams, Link } from 'react-router-dom';
import { lessonsAPI } from '../../api/lessons.api';
import { coursesAPI } from '../../api/courses.api';
import LoadingSpinner from '../../components/LoadingSpinner';
import toast from 'react-hot-toast';

const LessonManagement = () => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const { user } = useAuth();
  const [selectedLesson, setSelectedLesson] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    duration: '',
    order: '',
    videoUrl: '',
    isFreePreview: false,
  });

  useEffect(() => {
    fetchData();
  }, [courseId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const courseRes = await coursesAPI.getCourseById(courseId);
      setCourse(courseRes.data);
      setLessons(courseRes.data.lessons || []);
    } catch (error) {
      toast.error('Failed to load course data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('content', formData.content);
      data.append('duration', formData.duration);
      data.append('order', formData.order);
      data.append('isFreePreview', formData.isFreePreview);
      data.append('courseId', courseId);

      // Handle video file or URL if you have file upload implemented
      // For now assuming videoUrl is a string or handled separately
      if (formData.videoUrl) {
        data.append('videoUrl', formData.videoUrl);
      }

      if (isEditing) {
        await lessonsAPI.updateLesson(selectedLesson._id, data);
        toast.success('Lesson updated successfully');
      } else {
        await lessonsAPI.createLesson(courseId, data);
        toast.success('Lesson created successfully');
      }
      setShowModal(false);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save lesson');
      console.error(error);
    }
  };

  const handleDelete = async (lessonId) => {
    if (!confirm('Are you sure you want to delete this lesson?')) return;
    try {
      await lessonsAPI.deleteLesson(lessonId);
      toast.success('Lesson deleted successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete lesson');
      console.error(error);
    }
  };

  const openCreateModal = () => {
    setIsEditing(false);
    setFormData({
      title: '',
      content: '',
      duration: '',
      order: lessons.length + 1,
      videoUrl: '',
      isFreePreview: false,
    });
    setShowModal(true);
  };

  const openEditModal = (lesson) => {
    setIsEditing(true);
    setSelectedLesson(lesson);
    setFormData({
      title: lesson.title,
      content: lesson.content,
      duration: lesson.duration,
      order: lesson.order,
      videoUrl: lesson.videoUrl || '',
      isFreePreview: lesson.isFreePreview,
    });
    setShowModal(true);
  };

  if (loading) return <LoadingSpinner message="Loading lessons..." />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="text-sm breadcrumbs mb-4">
          <ul>
            <li><Link to="/admin">Dashboard</Link></li>
            <li>{course?.title}</li>
            <li>Lessons</li>
          </ul>
        </div>
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Manage Lessons</h1>
            <p className="text-base-content/70">
              {course?.title}
            </p>
          </div>
          {/* Admins are not allowed to add lessons; only instructors can. */}
          {user?.role === 'instructor' && (
            <button onClick={openCreateModal} className="btn btn-primary">
              Add New Lesson
            </button>
          )}
        </div>
      </div>

      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Title</th>
                  <th>Duration</th>
                  <th>Preview</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {lessons.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-8 text-base-content/50">
                      No lessons found. Create your first lesson!
                    </td>
                  </tr>
                ) : (
                  lessons.map((lesson) => (
                    <tr key={lesson._id}>
                      <td>{lesson.order}</td>
                      <td>{lesson.title}</td>
                      <td>{lesson.duration} min</td>
                      <td>
                        {lesson.isFreePreview ? (
                          <span className="badge badge-success badge-sm">Free</span>
                        ) : (
                          <span className="badge badge-ghost badge-sm">Locked</span>
                        )}
                      </td>
                      <td className="flex gap-2">
                        {user?.role === 'instructor' ? (
                          <>
                            <button
                              onClick={() => openEditModal(lesson)}
                              className="btn btn-warning btn-xs"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(lesson._id)}
                              className="btn btn-error btn-xs"
                            >
                              Delete
                            </button>
                          </>
                        ) : (
                          <span className="text-sm text-base-content/60">Read only</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">
              {isEditing ? 'Edit Lesson' : 'Add New Lesson'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text">Content/Description</span>
                </label>
                <textarea
                  className="textarea textarea-bordered h-24"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  required
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text">Duration (min)</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    required
                  />
                </div>
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text">Order</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-control w-full mb-4">
                <label className="label cursor-pointer">
                  <span className="label-text">Free Preview</span>
                  <input
                    type="checkbox"
                    className="toggle toggle-success"
                    checked={formData.isFreePreview}
                    onChange={(e) => setFormData({ ...formData, isFreePreview: e.target.checked })}
                  />
                </label>
              </div>

              <div className="modal-action">
                <button
                  type="button"
                  className="btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {isEditing ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LessonManagement;

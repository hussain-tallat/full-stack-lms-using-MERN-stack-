import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usersAPI } from '../../api/users.api';
import { coursesAPI } from '../../api/courses.api';
import { enrollmentsAPI } from '../../api/enrollments.api';
import LoadingSpinner from '../../components/LoadingSpinner';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  

  // Modal states
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [showCreateUserModal, setShowCreateUserModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedInstructor, setSelectedInstructor] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [enrollCourseId, setEnrollCourseId] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // User form state
  const [userForm, setUserForm] = useState({ name: '', email: '', password: '', role: 'student' });

  // Course form state
  const [courseForm, setCourseForm] = useState({
    title: '',
    description: '',
    instructor: '',
    isPublished: true,
  });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'users') {
        const response = await usersAPI.getAllUsers();
        setUsers(response.data);
      } else if (activeTab === 'courses') {
        const response = await coursesAPI.getAllCourses();
        setCourses(response.data);
      } else {
        // Fetch overview data (client-side slice)
        const [usersRes, coursesRes] = await Promise.all([
          usersAPI.getAllUsers(),
          coursesAPI.getAllCourses(),
        ]);
        setUsers(usersRes.data);
        setCourses(coursesRes.data);
      }

      // Fetch instructors and students for dropdowns
      const instructorsRes = await usersAPI.getAllUsers({ role: 'instructor' });
      setInstructors(instructorsRes.data);

      const studentsRes = await usersAPI.getAllUsers({ role: 'student' });
      setStudents(studentsRes.data);

    } catch (error) {
      toast.error('Failed to load data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      await usersAPI.deleteUser(userId);
      toast.success('User deleted successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete user');
      console.error(error);
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (!confirm('Are you sure you want to delete this course?')) return;

    try {
      await coursesAPI.deleteCourse(courseId);
      toast.success('Course deleted successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete course');
      console.error(error);
    }
  };

  const handleAssignInstructor = async (e) => {
    e.preventDefault();
    try {
      await coursesAPI.assignInstructor(selectedCourse._id, selectedInstructor);
      toast.success('Instructor assigned successfully');
      setShowAssignModal(false);
      fetchData();
    } catch (error) {
      toast.error('Failed to assign instructor');
      console.error(error);
    }
  };

  const handleEnrollStudent = async (e) => {
    e.preventDefault();
    try {
      await enrollmentsAPI.adminEnrollStudent(selectedStudent, enrollCourseId);
      toast.success('Student enrolled successfully');
      setShowEnrollModal(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to enroll student');
      console.error(error);
    }
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('title', courseForm.title);
      formData.append('description', courseForm.description);
      formData.append('instructor', courseForm.instructor);
      formData.append('isPublished', courseForm.isPublished);

      if (isEditing) {
        await coursesAPI.updateCourse(selectedCourse._id, formData);
        toast.success('Course updated successfully');
      } else {
        await coursesAPI.createCourse(formData);
        toast.success('Course created successfully');
      }
      setShowCourseModal(false);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save course');
      console.error(error);
    }
  };

  const openAssignModal = (course) => {
    setSelectedCourse(course);
    setSelectedInstructor(course.instructor?._id || '');
    setShowAssignModal(true);
  };

  const openCreateCourseModal = () => {
    setIsEditing(false);
    setCourseForm({
      title: '',
      description: '',
      instructor: '',
      isPublished: true,
    });
    setShowCourseModal(true);
  };

  const openEditCourseModal = (course) => {
    setIsEditing(true);
    setSelectedCourse(course);
    setCourseForm({
      title: course.title,
      description: course.description,
      instructor: course.instructor?._id || '',
      isPublished: course.isPublished,
    });
    setShowCourseModal(true);
  };

  if (loading && activeTab === 'overview') {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-lg text-base-content/70">
            Manage users, courses, and platform settings
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={openCreateCourseModal}
            className="btn btn-success text-white"
          >
            Create Course
          </button>
          <button
            onClick={() => setShowCreateUserModal(true)}
            className="btn btn-secondary"
          >
            Create User
          </button>
          <button
            onClick={() => setShowEnrollModal(true)}
            className="btn btn-primary"
          >
            Enroll Student
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-boxed mb-8">
        <a
          className={`tab ${activeTab === 'overview' ? 'tab-active' : ''}`}
          onClick={() => {
            setActiveTab('overview');
          }}
        >
          Overview
        </a>
        <a
          className={`tab ${activeTab === 'users' ? 'tab-active' : ''}`}
          onClick={() => {
            setActiveTab('users');
          }}
        >
          Users
        </a>
        <a
          className={`tab ${activeTab === 'courses' ? 'tab-active' : ''}`}
          onClick={() => {
            setActiveTab('courses');
          }}
        >
          Courses
        </a>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="stat bg-base-100 shadow-xl rounded-lg">
              <div className="stat-title">Total Users</div>
              <div className="stat-value text-primary">{users.length}</div>
            </div>
            <div className="stat bg-base-100 shadow-xl rounded-lg">
              <div className="stat-title">Total Courses</div>
              <div className="stat-value text-secondary">{courses.length}</div>
            </div>
            <div className="stat bg-base-100 shadow-xl rounded-lg">
              <div className="stat-title">Platform Status</div>
              <div className="stat-value text-accent text-2xl">Active</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title">Recent Users</h2>
                <div className="overflow-x-auto">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.slice(0, 5).map((user) => (
                        <tr key={user._id}>
                          <td>{user.name}</td>
                          <td>
                            <div className="badge badge-sm">{user.role}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title">Recent Courses</h2>
                <div className="overflow-x-auto">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Instructor</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.slice(0, 5).map((course) => (
                        <tr key={course._id}>
                          <td>{course.title}</td>
                          <td>{course.instructor?.name}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div>
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                          <div className="badge">{user.role}</div>
                        </td>
                        <td>
                          <button
                            onClick={() => handleDeleteUser(user._id)}
                            className="btn btn-error btn-xs"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          
        </div>
      )}

      {/* Create User Modal */}
      {showCreateUserModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">Create New User</h3>
            <form onSubmit={async (e) => {
              e.preventDefault();
              try {
                await usersAPI.createUser(userForm);
                toast.success('User created successfully');
                setShowCreateUserModal(false);
                setUserForm({ name: '', email: '', password: '', role: 'student' });
                fetchData();
              } catch (error) {
                toast.error(error.response?.data?.message || 'Failed to create user');
                console.error(error);
              }
            }}>
              <div className="form-control w-full mb-4">
                <label className="label"><span className="label-text">Full Name</span></label>
                <input type="text" className="input input-bordered" value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} required />
              </div>
              <div className="form-control w-full mb-4">
                <label className="label"><span className="label-text">Email</span></label>
                <input type="email" className="input input-bordered" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} required />
              </div>
              <div className="form-control w-full mb-4">
                <label className="label"><span className="label-text">Password</span></label>
                <input type="password" className="input input-bordered" value={userForm.password} onChange={(e) => setUserForm({ ...userForm, password: e.target.value })} required />
              </div>
              <div className="form-control w-full mb-4">
                <label className="label"><span className="label-text">Role</span></label>
                <select className="select select-bordered" value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}>
                  <option value="student">Student</option>
                  <option value="instructor">Instructor</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="modal-action">
                <button type="button" className="btn" onClick={() => setShowCreateUserModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Courses Tab */}
      {activeTab === 'courses' && (
        <div>
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Instructor</th>
                      <th>Students</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course) => (
                      <tr key={course._id}>
                        <td>{course.title}</td>
                        <td>{course.instructor?.name || 'Unassigned'}</td>
                        <td>{course.enrollmentsCount || 0}</td>
                        <td className="flex gap-2">
                          <button
                            onClick={() => openAssignModal(course)}
                            className="btn btn-info btn-xs text-white"
                          >
                            Assign
                          </button>
                          <button
                            onClick={() => openEditCourseModal(course)}
                            className="btn btn-info btn-xs text-white"
                          >
                            Edit
                          </button>
                          <Link
                            to={`/admin/courses/${course._id}/lessons`}
                            className="btn btn-secondary btn-xs"
                          >
                            Lessons
                          </Link>
                          <Link
                            to={`/courses/${course._id}`}
                            className="btn btn-primary btn-xs"
                          >
                            View
                          </Link>
                          <button
                            onClick={() => handleDeleteCourse(course._id)}
                            className="btn btn-error btn-xs"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          
        </div>
      )}

      {/* Assign Instructor Modal */}
      {showAssignModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">Assign Instructor</h3>
            <form onSubmit={handleAssignInstructor}>
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text">Select Instructor</span>
                </label>
                <select
                  className="select select-bordered"
                  value={selectedInstructor}
                  onChange={(e) => setSelectedInstructor(e.target.value)}
                  required
                >
                  <option value="">Select an instructor</option>
                  {instructors.map(instructor => (
                    <option key={instructor._id} value={instructor._id}>
                      {instructor.name} ({instructor.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="modal-action">
                <button type="button" className="btn" onClick={() => setShowAssignModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Assign</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Enroll Student Modal */}
      {showEnrollModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">Enroll Student</h3>
            <form onSubmit={handleEnrollStudent}>
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text">Select Student</span>
                </label>
                <select
                  className="select select-bordered"
                  value={selectedStudent}
                  onChange={(e) => setSelectedStudent(e.target.value)}
                  required
                >
                  <option value="">Select a student</option>
                  {students.map(student => (
                    <option key={student._id} value={student._id}>
                      {student.name} ({student.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text">Select Course</span>
                </label>
                <select
                  className="select select-bordered"
                  value={enrollCourseId}
                  onChange={(e) => setEnrollCourseId(e.target.value)}
                  required
                >
                  <option value="">Select a course</option>
                  {courses.map(course => (
                    <option key={course._id} value={course._id}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="modal-action">
                <button type="button" className="btn" onClick={() => setShowEnrollModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Enroll</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create/Edit Course Modal */}
      {showCourseModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">{isEditing ? 'Edit Course' : 'Create New Course'}</h3>
            <form onSubmit={handleCourseSubmit}>
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text">Course Title</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={courseForm.title}
                  onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text">Description</span>
                </label>
                <textarea
                  className="textarea textarea-bordered h-24"
                  value={courseForm.description}
                  onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                  required
                ></textarea>
              </div>
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text">Instructor</span>
                </label>
                <select
                  className="select select-bordered"
                  value={courseForm.instructor}
                  onChange={(e) => setCourseForm({ ...courseForm, instructor: e.target.value })}
                >
                  <option value="">Select an instructor (Optional)</option>
                  {instructors.map(instructor => (
                    <option key={instructor._id} value={instructor._id}>
                      {instructor.name} ({instructor.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-control w-full mb-4">
                <label className="label cursor-pointer">
                  <span className="label-text">Published</span>
                  <input
                    type="checkbox"
                    className="toggle toggle-primary"
                    checked={courseForm.isPublished}
                    onChange={(e) => setCourseForm({ ...courseForm, isPublished: e.target.checked })}
                  />
                </label>
              </div>
              <div className="modal-action">
                <button type="button" className="btn" onClick={() => setShowCourseModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{isEditing ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

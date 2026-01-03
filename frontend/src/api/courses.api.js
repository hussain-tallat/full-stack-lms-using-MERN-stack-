import axios from './axios';

export const coursesAPI = {
  getAllCourses: async (params = {}) => {
    const response = await axios.get('/courses', { params });
    return response.data;
  },

  getCourseById: async (id) => {
    const response = await axios.get(`/courses/${id}`);
    return response.data;
  },

  createCourse: async (formData) => {
    const response = await axios.post('/courses', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  updateCourse: async (id, formData) => {
    const response = await axios.put(`/courses/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  deleteCourse: async (id) => {
    const response = await axios.delete(`/courses/${id}`);
    return response.data;
  },

  getInstructorCourses: async (params = {}) => {
    const response = await axios.get('/courses/instructor/my', { params });
    return response.data;
  },

  assignInstructor: async (courseId, instructorId) => {
    const response = await axios.put(`/courses/${courseId}/assign-instructor`, { instructorId });
    return response.data;
  },
};

import axios from './axios';

export const enrollmentsAPI = {
  enrollInCourse: async (courseId) => {
    const response = await axios.post('/enrollments', { courseId });
    return response.data;
  },

  getMyEnrollments: async (params = {}) => {
    const response = await axios.get('/enrollments/my', { params });
    return response.data;
  },

  getCourseEnrollments: async (courseId, params = {}) => {
    const response = await axios.get(`/enrollments/courses/${courseId}`, { params });
    return response.data;
  },

  checkEnrollment: async (courseId) => {
    const response = await axios.get(`/enrollments/check/${courseId}`);
    return response.data;
  },

  unenroll: async (enrollmentId) => {
    const response = await axios.delete(`/enrollments/${enrollmentId}`);
    return response.data;
  },

  adminEnrollStudent: async (studentId, courseId) => {
    const response = await axios.post('/enrollments/admin', { studentId, courseId });
    return response.data;
  },
};

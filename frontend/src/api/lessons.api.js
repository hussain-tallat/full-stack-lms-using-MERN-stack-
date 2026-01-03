import axios from './axios';

export const lessonsAPI = {
  getCourseLessons: async (courseId) => {
    const response = await axios.get(`/courses/${courseId}/lessons`);
    return response.data;
  },

  getLessonById: async (id) => {
    const response = await axios.get(`/lessons/${id}`);
    return response.data;
  },

  createLesson: async (courseId, formData) => {
    const response = await axios.post(`/courses/${courseId}/lessons`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  updateLesson: async (id, formData) => {
    const response = await axios.put(`/lessons/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  deleteLesson: async (id) => {
    const response = await axios.delete(`/lessons/${id}`);
    return response.data;
  },
};

import axios from './axios';

export const progressAPI = {
  markLessonComplete: async (lessonId, courseId) => {
    const response = await axios.post('/progress/complete', { lessonId, courseId });
    return response.data;
  },

  updateLastAccessed: async (lessonId, courseId) => {
    const response = await axios.post('/progress/access', { lessonId, courseId });
    return response.data;
  },

  getCourseProgress: async (courseId) => {
    const response = await axios.get(`/progress/course/${courseId}`);
    return response.data;
  },

  getCourseAnalytics: async (courseId) => {
    const response = await axios.get(`/progress/analytics/${courseId}`);
    return response.data;
  },
};

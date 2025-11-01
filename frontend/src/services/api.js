/**
 * API Service
 * Handles all API calls to the backend
 */

import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Upload resume file and get analysis
 * @param {File} file - The resume file to upload
 * @returns {Promise} Analysis data
 */
export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append('resume', file);

  const response = await api.post('/resume/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

/**
 * Generate interview questions for a session
 * @param {string} sessionId - The session ID
 * @returns {Promise} Questions data
 */
export const generateQuestions = async (sessionId) => {
  const response = await api.post('/questions/generate', { sessionId });
  return response.data;
};

/**
 * Get all sessions
 * @returns {Promise} Sessions list
 */
export const getAllSessions = async () => {
  const response = await api.get('/sessions');
  return response.data;
};

/**
 * Get session by ID
 * @param {string} sessionId - The session ID
 * @returns {Promise} Session data
 */
export const getSessionById = async (sessionId) => {
  const response = await api.get(`/sessions/${sessionId}`);
  return response.data;
};

export default api;


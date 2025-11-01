/**
 * API Routes
 * Defines all API endpoints
 */

const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { uploadAndAnalyze } = require('../controllers/resumeController');
const { 
  generateQuestions, 
  getAllSessions, 
  getSessionById 
} = require('../controllers/questionController');

// Resume routes
router.post('/resume/upload', upload.single('resume'), uploadAndAnalyze);

// Question routes
router.post('/questions/generate', generateQuestions);

// Session routes
router.get('/sessions', getAllSessions);
router.get('/sessions/:id', getSessionById);

module.exports = router;


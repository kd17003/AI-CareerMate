/**
 * Question Controller
 * Handles interview question generation and session management
 */

const Session = require('../models/Session');
const { generateInterviewQuestions } = require('../services/openaiService');

/**
 * Generate interview questions for a session
 * POST /api/questions/generate
 */
const generateQuestions = async (req, res) => {
  try {
    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({ 
        success: false, 
        message: 'Session ID is required' 
      });
    }

    // Find session
    const session = await Session.findById(sessionId);
    
    if (!session) {
      return res.status(404).json({ 
        success: false, 
        message: 'Session not found' 
      });
    }

    // Generate questions using OpenAI
    const questions = await generateInterviewQuestions(
      session.resumeText, 
      session.analysis
    );

    // Update session with questions
    session.questions = questions;
    await session.save();

    res.status(200).json({
      success: true,
      message: 'Questions generated successfully',
      data: {
        questions: questions,
        sessionId: session._id
      }
    });

  } catch (error) {
    console.error('Error in generateQuestions:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating questions',
      error: error.message
    });
  }
};

/**
 * Get all sessions
 * GET /api/sessions
 */
const getAllSessions = async (req, res) => {
  try {
    const sessions = await Session.find()
      .sort({ createdAt: -1 }) // Most recent first
      .select('-resumeText') // Exclude resume text for list view
      .limit(50); // Limit to 50 most recent

    res.status(200).json({
      success: true,
      count: sessions.length,
      data: sessions
    });
  } catch (error) {
    console.error('Error in getAllSessions:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching sessions',
      error: error.message
    });
  }
};

/**
 * Get single session by ID
 * GET /api/sessions/:id
 */
const getSessionById = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);

    if (!session) {
      return res.status(404).json({ 
        success: false, 
        message: 'Session not found' 
      });
    }

    res.status(200).json({
      success: true,
      data: session
    });
  } catch (error) {
    console.error('Error in getSessionById:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching session',
      error: error.message
    });
  }
};

module.exports = {
  generateQuestions,
  getAllSessions,
  getSessionById
};


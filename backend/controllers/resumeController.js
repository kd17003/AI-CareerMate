/**
 * Resume Controller
 * Handles resume upload and analysis
 */

const Session = require('../models/Session');
const { parsePDF, parseText } = require('../utils/pdfParser');
const { analyzeResume } = require('../services/openaiService');
const fs = require('fs');

/**
 * Upload and analyze resume
 * POST /api/resume/upload
 */
const uploadAndAnalyze = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        message: 'No file uploaded' 
      });
    }

    const file = req.file;
    let resumeText = '';

    // Parse file based on type
    if (file.mimetype === 'application/pdf') {
      const dataBuffer = fs.readFileSync(file.path);
      resumeText = await parsePDF(dataBuffer);
    } else if (file.mimetype === 'text/plain') {
      resumeText = parseText(fs.readFileSync(file.path, 'utf8'));
    } else {
      // Try to read as text for other formats
      try {
        resumeText = parseText(fs.readFileSync(file.path, 'utf8'));
      } catch (error) {
        return res.status(400).json({ 
          success: false, 
          message: 'Unsupported file format' 
        });
      }
    }

    // Check if resume text is not empty
    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Could not extract text from file' 
      });
    }

    // Analyze resume using OpenAI
    const analysis = await analyzeResume(resumeText);

    // Save session to database
    const session = new Session({
      resumeText: resumeText.substring(0, 5000), // Store first 5000 chars
      fileName: file.originalname,
      fileType: file.mimetype,
      analysis: analysis
    });

    await session.save();

    // Clean up uploaded file
    fs.unlinkSync(file.path);

    res.status(200).json({
      success: true,
      message: 'Resume analyzed successfully',
      data: {
        sessionId: session._id,
        analysis: analysis,
        fileName: file.originalname
      }
    });

  } catch (error) {
    console.error('Error in uploadAndAnalyze:', error);
    
    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    // Provide user-friendly error messages
    let errorMessage = 'Error analyzing resume';
    let statusCode = 500;

    if (error.message && error.message.includes('quota') || error.message.includes('rate limit')) {
      errorMessage = 'Cohere API quota exceeded. You have 100 free requests per month. Check your usage at https://dashboard.cohere.com/';
      statusCode = 402; // Payment required
    } else if (error.message && error.message.includes('API key') || error.message.includes('unauthorized')) {
      errorMessage = 'Invalid Cohere API key. Please check your COHERE_API_KEY in the backend/.env file';
      statusCode = 401; // Unauthorized
    } else if (error.message) {
      errorMessage = `Error: ${error.message}`;
    }

    res.status(statusCode).json({
      success: false,
      message: errorMessage,
      error: error.message
    });
  }
};

module.exports = {
  uploadAndAnalyze
};


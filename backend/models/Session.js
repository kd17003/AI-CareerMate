/**
 * Session Model
 * Stores resume analysis sessions with analysis results and questions
 */

const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  resumeText: {
    type: String,
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  fileType: {
    type: String,
    required: true
  },
  analysis: {
    strengths: [String],
    weaknesses: [String],
    skills: [String],
    experienceSummary: String,
    suggestions: [String],
    overallScore: Number
  },
  questions: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt
});

// Index for faster queries
sessionSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Session', sessionSchema);


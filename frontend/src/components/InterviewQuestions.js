/**
 * Interview Questions Component
 * Displays generated interview questions
 */

import React, { useState } from 'react';
import './InterviewQuestions.css';

const InterviewQuestions = ({ sessionId, questions: initialQuestions }) => {
  const [questions, setQuestions] = useState(initialQuestions || []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateQuestions = async () => {
    if (!sessionId) {
      setError('No session ID available');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { generateQuestions: generateQuestionsAPI } = await import('../services/api');
      const result = await generateQuestionsAPI(sessionId);

      if (result.success && result.data.questions) {
        setQuestions(result.data.questions);
      } else {
        setError('Failed to generate questions');
      }
    } catch (err) {
      console.error('Error generating questions:', err);
      setError(err.response?.data?.message || 'Failed to generate questions');
    } finally {
      setLoading(false);
    }
  };

  if (questions.length === 0 && !loading) {
    return (
      <div className="questions-container">
        <div className="questions-header">
          <h2>❓ Interview Questions</h2>
        </div>
        <div className="generate-section">
          <p>Generate personalized interview questions based on your resume analysis.</p>
          <button
            className="generate-btn"
            onClick={generateQuestions}
            disabled={!sessionId || loading}
          >
            Generate Questions
          </button>
          {error && <p className="error-message">{error}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="questions-container">
      <div className="questions-header">
        <h2>❓ Interview Questions</h2>
        {questions.length > 0 && (
          <button
            className="regenerate-btn"
            onClick={generateQuestions}
            disabled={loading}
          >
            {loading ? 'Generating...' : '🔄 Regenerate'}
          </button>
        )}
      </div>

      {loading && questions.length === 0 && (
        <div className="loading-state">
          <p>Generating personalized questions...</p>
        </div>
      )}

      {error && <p className="error-message">{error}</p>}

      {questions.length > 0 && (
        <div className="questions-list">
          {questions.map((question, index) => (
            <div key={index} className="question-card">
              <div className="question-number">{index + 1}</div>
              <div className="question-text">{question}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InterviewQuestions;


/**
 * Resume Analysis Component
 * Displays the AI-generated resume analysis
 */

import React from 'react';
import './ResumeAnalysis.css';

const ResumeAnalysis = ({ analysis, fileName }) => {
  if (!analysis) {
    return null;
  }

  const { strengths, weaknesses, skills, experienceSummary, suggestions, overallScore } = analysis;

  return (
    <div className="analysis-container">
      <div className="analysis-header">
        <h2>📊 Resume Analysis</h2>
        {fileName && <p className="file-name">{fileName}</p>}
      </div>

      {overallScore !== undefined && (
        <div className="score-section">
          <div className="score-circle">
            <div className="score-value">{overallScore}</div>
            <div className="score-label">Overall Score</div>
          </div>
        </div>
      )}

      <div className="analysis-grid">
        {strengths && strengths.length > 0 && (
          <div className="analysis-card strengths">
            <h3>✅ Strengths</h3>
            <ul>
              {strengths.map((strength, index) => (
                <li key={index}>{strength}</li>
              ))}
            </ul>
          </div>
        )}

        {weaknesses && weaknesses.length > 0 && (
          <div className="analysis-card weaknesses">
            <h3>⚠️ Areas for Improvement</h3>
            <ul>
              {weaknesses.map((weakness, index) => (
                <li key={index}>{weakness}</li>
              ))}
            </ul>
          </div>
        )}

        {skills && skills.length > 0 && (
          <div className="analysis-card skills">
            <h3>🛠️ Skills Identified</h3>
            <div className="skills-tags">
              {skills.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {experienceSummary && (
          <div className="analysis-card experience">
            <h3>💼 Experience Summary</h3>
            <p>{experienceSummary}</p>
          </div>
        )}

        {suggestions && suggestions.length > 0 && (
          <div className="analysis-card suggestions">
            <h3>💡 Suggestions</h3>
            <ul>
              {suggestions.map((suggestion, index) => (
                <li key={index}>{suggestion}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeAnalysis;


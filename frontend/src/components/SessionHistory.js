/**
 * Session History Component
 * Displays previous resume analysis sessions
 */

import React, { useState, useEffect } from 'react';
import './SessionHistory.css';

const SessionHistory = ({ onSelectSession }) => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      setLoading(true);
      const { getAllSessions } = await import('../services/api');
      const result = await getAllSessions();

      if (result.success) {
        setSessions(result.data || []);
      } else {
        setError('Failed to load sessions');
      }
    } catch (err) {
      console.error('Error loading sessions:', err);
      setError('Failed to load sessions');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="history-container">
        <h2>📚 Session History</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="history-container">
        <h2>📚 Session History</h2>
        <p className="error-message">{error}</p>
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div className="history-container">
        <h2>📚 Session History</h2>
        <p className="no-sessions">No previous sessions found. Upload a resume to get started!</p>
      </div>
    );
  }

  return (
    <div className="history-container">
      <div className="history-header">
        <h2>📚 Session History</h2>
        <button className="refresh-btn" onClick={loadSessions}>
          🔄 Refresh
        </button>
      </div>

      <div className="sessions-list">
        {sessions.map((session) => (
          <div
            key={session._id}
            className="session-card"
            onClick={() => onSelectSession && onSelectSession(session._id)}
          >
            <div className="session-info">
              <h3 className="session-file-name">{session.fileName}</h3>
              <p className="session-date">{formatDate(session.createdAt)}</p>
              {session.analysis?.overallScore !== undefined && (
                <div className="session-score">
                  Score: <strong>{session.analysis.overallScore}</strong>
                </div>
              )}
            </div>
            <div className="session-stats">
              {session.analysis?.skills && (
                <div className="stat-item">
                  <span className="stat-label">Skills:</span>
                  <span className="stat-value">{session.analysis.skills.length}</span>
                </div>
              )}
              {session.questions && session.questions.length > 0 && (
                <div className="stat-item">
                  <span className="stat-label">Questions:</span>
                  <span className="stat-value">{session.questions.length}</span>
                </div>
              )}
            </div>
            <div className="session-arrow">→</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SessionHistory;


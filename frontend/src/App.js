/**
 * Main App Component
 * Main application component that orchestrates all features
 */

import React, { useState, useEffect } from 'react';
import ResumeUpload from './components/ResumeUpload';
import ResumeAnalysis from './components/ResumeAnalysis';
import InterviewQuestions from './components/InterviewQuestions';
import SessionHistory from './components/SessionHistory';
import './App.css';

function App() {
  const [currentSession, setCurrentSession] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [activeTab, setActiveTab] = useState('upload'); // 'upload', 'history'

  const handleUploadSuccess = (data) => {
    setCurrentSession(data.sessionId);
    setAnalysis(data.analysis);
    setQuestions([]);
    setActiveTab('upload');
    // Show success message
    alert('Resume analyzed successfully!');
  };

  const handleUploadError = (error) => {
    alert(`Error: ${error}`);
  };

  const handleSelectSession = async (sessionId) => {
    try {
      const { getSessionById } = await import('./services/api');
      const result = await getSessionById(sessionId);

      if (result.success) {
        setCurrentSession(sessionId);
        setAnalysis(result.data.analysis);
        setQuestions(result.data.questions || []);
        setActiveTab('upload');
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (error) {
      console.error('Error loading session:', error);
      alert('Failed to load session');
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="container">
          <h1>🚀 AI CareerMate</h1>
          <p className="tagline">AI-Powered Resume Analysis & Interview Preparation</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="tabs">
            <button
              className={`tab ${activeTab === 'upload' ? 'active' : ''}`}
              onClick={() => setActiveTab('upload')}
            >
              📄 Analyze Resume
            </button>
            <button
              className={`tab ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              📚 History
            </button>
          </div>

          {activeTab === 'upload' && (
            <div className="upload-section">
              <ResumeUpload
                onUploadSuccess={handleUploadSuccess}
                onUploadError={handleUploadError}
              />

              {analysis && (
                <>
                  <ResumeAnalysis analysis={analysis} />
                  
                  <InterviewQuestions
                    sessionId={currentSession}
                    questions={questions}
                  />
                </>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <SessionHistory onSelectSession={handleSelectSession} />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>
            Built with React, Node.js, MongoDB & OpenAI API
          </p>
          <p className="footer-note">
            💡 Tip: Upload your resume to get personalized analysis and interview questions!
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;


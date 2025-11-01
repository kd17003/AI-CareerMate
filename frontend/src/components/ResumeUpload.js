/**
 * Resume Upload Component
 * Handles file upload with drag-and-drop support
 */

import React, { useState, useRef } from 'react';
import './ResumeUpload.css';

const ResumeUpload = ({ onUploadSuccess, onUploadError }) => {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    // Validate file type
    const allowedTypes = ['application/pdf', 'text/plain'];
    const fileExtension = selectedFile.name.split('.').pop().toLowerCase();
    
    if (!allowedTypes.includes(selectedFile.type) && 
        !['pdf', 'txt'].includes(fileExtension)) {
      alert('Please upload a PDF or TXT file');
      return;
    }

    // Validate file size (5MB)
    if (selectedFile.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) {
      alert('Please select a file first');
      return;
    }

    setUploading(true);
    try {
      const { uploadResume } = await import('../services/api');
      const result = await uploadResume(file);
      
      if (result.success && onUploadSuccess) {
        onUploadSuccess(result.data);
      }
      setFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Upload error:', error);
      let errorMessage = 'Failed to upload resume';
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      // Show user-friendly error message
      if (onUploadError) {
        onUploadError(errorMessage);
      } else {
        alert(`Error: ${errorMessage}`);
      }
    } finally {
      setUploading(false);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="resume-upload-container">
      <div
        className={`upload-area ${dragActive ? 'drag-active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt"
          onChange={handleFileInput}
          style={{ display: 'none' }}
        />

        {!file ? (
          <div className="upload-placeholder">
            <div className="upload-icon">📄</div>
            <p className="upload-text">
              Drag and drop your resume here, or{' '}
              <button className="browse-btn" onClick={handleBrowseClick}>
                browse
              </button>
            </p>
            <p className="upload-hint">Supports PDF and TXT files (max 5MB)</p>
          </div>
        ) : (
          <div className="file-selected">
            <div className="file-info">
              <span className="file-icon">📎</span>
              <span className="file-name">{file.name}</span>
              <span className="file-size">
                {(file.size / 1024).toFixed(2)} KB
              </span>
            </div>
            <button
              className="remove-file-btn"
              onClick={() => {
                setFile(null);
                if (fileInputRef.current) {
                  fileInputRef.current.value = '';
                }
              }}
            >
              Remove
            </button>
          </div>
        )}
      </div>

      {file && (
        <button
          className="upload-btn"
          onClick={handleUpload}
          disabled={uploading}
        >
          {uploading ? 'Analyzing...' : 'Analyze Resume'}
        </button>
      )}
    </div>
  );
};

export default ResumeUpload;


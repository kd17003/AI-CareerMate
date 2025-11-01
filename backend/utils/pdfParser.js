/**
 * PDF Parser Utility
 * Extracts text content from PDF files
 */

const pdf = require('pdf-parse');

/**
 * Parse PDF file and extract text content
 * @param {Buffer} dataBuffer - PDF file buffer
 * @returns {Promise<string>} Extracted text content
 */
const parsePDF = async (dataBuffer) => {
  try {
    const data = await pdf(dataBuffer);
    return data.text;
  } catch (error) {
    throw new Error(`Failed to parse PDF: ${error.message}`);
  }
};

/**
 * Parse text file (already in string format)
 * @param {string} textContent - Text file content
 * @returns {string} Cleaned text content
 */
const parseText = (textContent) => {
  return textContent.trim();
};

module.exports = {
  parsePDF,
  parseText
};


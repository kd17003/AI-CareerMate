/**
 * Cohere AI Service
 * Handles all interactions with Cohere API
 * Used for resume analysis and interview question generation
 */

const { CohereClient } = require('cohere-ai');

// Initialize Cohere client
const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});

/**
 * Analyze resume content and provide detailed feedback
 * @param {string} resumeText - The extracted text from resume
 * @returns {Promise<Object>} Analysis object with strengths, weaknesses, and suggestions
 */
const analyzeResume = async (resumeText) => {
  try {
    const prompt = `You are an expert career counselor and resume analyst. Analyze the following resume and provide a comprehensive analysis.

Return your response as a JSON object with the following structure (ONLY return valid JSON, no other text):
{
  "strengths": ["strength1", "strength2", "strength3"],
  "weaknesses": ["weakness1", "weakness2"],
  "skills": ["skill1", "skill2", "skill3"],
  "experienceSummary": "Brief summary of experience",
  "suggestions": ["suggestion1", "suggestion2", "suggestion3"],
  "overallScore": 85
}

Resume content:
${resumeText.substring(0, 4000)}`;

    const response = await cohere.generate({
      model: 'command',
      prompt: prompt,
      max_tokens: 1000,
      temperature: 0.7,
    });

    const responseText = response.generations[0].text;
    
    // Extract JSON from response (handles cases where response includes markdown code blocks)
    let jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
      }
    }
    
    // Fallback if JSON parsing fails
    return {
      strengths: ["Strong technical background", "Relevant work experience"],
      weaknesses: ["Could use more quantifiable achievements"],
      skills: ["JavaScript", "React", "Node.js"],
      experienceSummary: "Experienced developer with solid foundation",
      suggestions: ["Add more metrics to achievements", "Highlight specific project outcomes"],
      overallScore: 75,
      rawResponse: responseText
    };
  } catch (error) {
    console.error('Cohere API Error:', error);
    throw new Error(`Failed to analyze resume: ${error.message}`);
  }
};

/**
 * Generate personalized interview questions based on resume
 * @param {string} resumeText - The extracted text from resume
 * @param {Object} analysis - The resume analysis object
 * @returns {Promise<Array>} Array of interview questions
 */
const generateInterviewQuestions = async (resumeText, analysis = null) => {
  try {
    const contextPrompt = analysis 
      ? `Based on the following resume analysis:
Skills: ${analysis.skills?.join(', ') || 'Not specified'}
Experience: ${analysis.experienceSummary || 'Not specified'}

`
      : '';

    const prompt = `${contextPrompt}You are an expert interview coach. Generate 10 personalized interview questions based on this resume.

Focus on:
- Technical skills mentioned
- Work experience and projects
- Behavioral questions related to their background
- Role-specific questions

Return your response as a JSON array of strings (ONLY return valid JSON array, no other text):
["question1", "question2", "question3", ...]

Resume content:
${resumeText.substring(0, 3000)}`;

    const response = await cohere.generate({
      model: 'command',
      prompt: prompt,
      max_tokens: 800,
      temperature: 0.8,
    });

    const responseText = response.generations[0].text;
    
    // Extract JSON array from response
    let jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
      }
    }
    
    // Fallback questions
    return [
      "Tell me about yourself and your background.",
      "What attracted you to this role?",
      "Describe a challenging project you worked on.",
      "How do you stay updated with technology trends?",
      "What is your greatest professional achievement?",
      "Can you walk me through a technical problem you solved?",
      "How do you handle working under pressure?",
      "What programming languages are you most comfortable with?",
      "Describe a time you worked in a team.",
      "What are your career goals for the next 5 years?"
    ];
  } catch (error) {
    console.error('Cohere API Error:', error);
    throw new Error(`Failed to generate questions: ${error.message}`);
  }
};

module.exports = {
  analyzeResume,
  generateInterviewQuestions
};

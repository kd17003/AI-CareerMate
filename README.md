# AI CareerMate 🚀

An AI-powered web application that analyzes resumes and generates personalized interview questions using Cohere AI API. Built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- 📄 **Resume Upload**: Upload PDF or text resumes
- 🤖 **AI Resume Analysis**: Get detailed analysis of your resume including strengths, weaknesses, and suggestions
- 💡 **Interview Questions**: Generate personalized interview questions based on your resume content
- 📊 **Session History**: View your previous analyses and generated questions
- 🎨 **Modern UI**: Clean and responsive React frontend

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- Cohere AI API (for resume analysis and question generation)
- Multer for file uploads
- PDF parsing library

### Frontend
- React.js
- Axios for API calls
- Modern CSS with styled components
- File upload component

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas account)
- Cohere API key ([Get one here](https://dashboard.cohere.com/api-keys)) - Free tier: 100 requests/month
- npm or yarn package manager

## Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd AI-CareerMate
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory (copy from `.env.example`):
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/ai-careermate
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-careermate
COHERE_API_KEY=your_cohere_api_key_here
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` directory (copy from `.env.example`):
```env
REACT_APP_API_URL=http://localhost:5001/api
```

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
AI-CareerMate/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── resumeController.js
│   │   └── questionController.js
│   ├── models/
│   │   ├── Resume.js
│   │   └── Session.js
│   ├── routes/
│   │   └── api.js
│   ├── middleware/
│   │   └── upload.js
│   ├── services/
│   │   └── openaiService.js
│   ├── utils/
│   │   └── pdfParser.js
│   ├── .env
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ResumeUpload.js
│   │   │   ├── ResumeAnalysis.js
│   │   │   ├── InterviewQuestions.js
│   │   │   └── SessionHistory.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── .env
│   └── package.json
└── README.md
```

## Usage

1. **Upload Resume**: Click "Upload Resume" and select a PDF or text file
2. **View Analysis**: After upload, the AI will analyze your resume and display:
   - Key strengths
   - Areas for improvement
   - Skills summary
   - Experience highlights
3. **Generate Questions**: Click "Generate Interview Questions" to get personalized questions
4. **View History**: Access your previous sessions from the history section

## API Endpoints

- `POST /api/resume/upload` - Upload and analyze resume
- `POST /api/questions/generate` - Generate interview questions
- `GET /api/sessions` - Get all analysis sessions
- `GET /api/sessions/:id` - Get specific session details

## Learning Outcomes

This project demonstrates:
- ✅ Full-stack development with MERN stack
- ✅ RESTful API design
- ✅ File upload handling
- ✅ Third-party API integration (Cohere AI)
- ✅ Database operations with MongoDB
- ✅ React component architecture
- ✅ Modern JavaScript (ES6+)
- ✅ Environment variable management
- ✅ Error handling and validation

## Deployment

### Backend Deployment (Heroku/Vercel/Railway)
1. Set environment variables in your hosting platform
2. Update MongoDB URI for production
3. Deploy backend code

### Frontend Deployment (Vercel/Netlify)
1. Update `REACT_APP_API_URL` to production backend URL
2. Deploy frontend code

## Future Enhancements

- [ ] User authentication and profiles
- [ ] Multiple resume management
- [ ] Export analysis as PDF
- [ ] Job matching based on resume
- [ ] AI-powered resume improvement suggestions
- [ ] Interview question categories (technical, behavioral, etc.)

## Contributing

Feel free to fork this project and submit pull requests!

## License

MIT License

## Contact

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ for career growth and learning**


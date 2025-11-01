# 🚀 AI CareerMate - Step-by-Step Setup Guide

This guide will walk you through setting up the AI CareerMate project from scratch. Follow each step carefully!

## Prerequisites Checklist

Before you begin, make sure you have:

- [ ] Node.js installed (v14 or higher) - [Download here](https://nodejs.org/)
- [ ] MongoDB installed locally OR a MongoDB Atlas account - [Download MongoDB](https://www.mongodb.com/try/download/community) OR [Sign up for Atlas](https://www.mongodb.com/cloud/atlas/register)
- [ ] OpenAI API key - [Get one here](https://platform.openai.com/api-keys)
- [ ] A code editor (VS Code recommended)
- [ ] Git (optional, for version control)

## Step 1: Verify Node.js Installation

Open your terminal/command prompt and run:

```bash
node --version
npm --version
```

You should see version numbers. If not, install Node.js from the link above.

## Step 2: Set Up MongoDB

### Option A: Local MongoDB (Recommended for Beginners)

1. Download and install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Follow the installation instructions for your operating system
3. Start MongoDB service (usually starts automatically on Windows/Mac)
4. Your connection string will be: `mongodb://localhost:27017/ai-careermate`

### Option B: MongoDB Atlas (Cloud - Free Tier Available)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a free account
3. Create a new cluster (choose the FREE tier)
4. Create a database user (remember the username and password!)
5. Whitelist your IP address (Add IP Address → Add Current IP Address)
6. Click "Connect" → "Connect your application"
7. Copy the connection string (it looks like: `mongodb+srv://username:password@cluster.mongodb.net/ai-careermate`)
8. Replace `<password>` with your actual password

## Step 3: Get OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Click "Create new secret key"
5. **Copy and save this key immediately** (you won't be able to see it again!)

## Step 4: Backend Setup

1. Open terminal in the project root directory
2. Navigate to backend folder:
   ```bash
   cd backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```
   This will install all required packages (Express, MongoDB, OpenAI, etc.)

4. Create `.env` file:
   - Copy `.env.example` to `.env` (or create a new file named `.env`)
   - Open `.env` in a text editor
   - Fill in your values:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ai-careermate
   # OR for MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-careermate
   OPENAI_API_KEY=sk-your-actual-openai-api-key-here
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=./uploads
   ```

   **Important**: Replace the placeholder values with your actual:
   - MongoDB connection string
   - OpenAI API key

5. Create uploads directory (if it doesn't exist):
   ```bash
   mkdir uploads
   ```

6. Test the backend:
   ```bash
   npm start
   ```

   You should see:
   ```
   ✅ MongoDB Connected: ...
   🚀 Server running on port 5000
   ```

   If you see errors, check:
   - Is MongoDB running? (for local setup)
   - Is your MongoDB connection string correct?
   - Is your OpenAI API key valid?

7. Test the API:
   - Open your browser and go to: `http://localhost:5000/health`
   - You should see: `{"status":"OK","message":"AI CareerMate API is running",...}`

## Step 5: Frontend Setup

1. Open a **NEW terminal window** (keep the backend running)
2. Navigate to frontend folder:
   ```bash
   cd frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```
   This may take a few minutes as it downloads React and other packages.

4. Create `.env` file:
   - Copy `.env.example` to `.env` (or create a new file named `.env`)
   - Add this line:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

5. Start the frontend:
   ```bash
   npm start
   ```

   This will:
   - Start the React development server
   - Open your browser to `http://localhost:3000`
   - You should see the AI CareerMate homepage!

## Step 6: Test the Application

1. Make sure both backend (port 5000) and frontend (port 3000) are running
2. In your browser, you should see the AI CareerMate interface
3. Try uploading a resume:
   - Click "Upload Resume" or drag and drop a PDF/TXT file
   - Wait for analysis (this may take 10-30 seconds)
   - You should see your resume analysis!
4. Click "Generate Questions" to get interview questions

## Troubleshooting Common Issues

### Backend won't start

**Error: "MongoDB connection failed"**
- Make sure MongoDB is running (for local setup)
- Check your `MONGODB_URI` in `.env` is correct
- For Atlas: Make sure your IP is whitelisted

**Error: "OpenAI API Error"**
- Verify your OpenAI API key is correct
- Make sure you have credits in your OpenAI account
- Check if the API key has the right permissions

**Error: "Port 5000 already in use"**
- Change `PORT` in backend `.env` to another number (e.g., 5001)
- Update `REACT_APP_API_URL` in frontend `.env` accordingly

### Frontend won't start

**Error: "Port 3000 already in use"**
- The terminal will ask if you want to use another port - type 'Y'
- Or manually set: `PORT=3001 npm start`

**Error: "Cannot connect to API"**
- Make sure backend is running
- Check `REACT_APP_API_URL` in frontend `.env` matches your backend URL
- Make sure CORS is enabled (it should be by default)

### File upload issues

**Error: "File too large"**
- Maximum file size is 5MB
- Compress your PDF or use a smaller file

**Error: "Could not extract text"**
- Make sure your PDF has selectable text (not just images)
- Try converting the PDF to text first, or use a TXT file

## Project Structure Overview

```
AI-CareerMate/
├── backend/              # Node.js/Express backend
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── services/        # OpenAI integration
│   ├── middleware/      # File upload handling
│   ├── utils/           # Helper functions
│   └── server.js        # Entry point
│
├── frontend/            # React frontend
│   ├── public/          # Static files
│   └── src/
│       ├── components/  # React components
│       ├── services/    # API service
│       └── App.js       # Main component
│
└── README.md            # Project documentation
```

## Next Steps

Once everything is working:

1. **Customize the UI**: Edit components in `frontend/src/components/`
2. **Modify AI prompts**: Edit `backend/services/openaiService.js`
3. **Add features**: 
   - User authentication
   - Export analysis as PDF
   - Multiple resume management
   - More question categories

## Deployment Guide (Optional)

### Deploy Backend to Heroku/Railway

1. Create account on Heroku or Railway
2. Connect your GitHub repository
3. Add environment variables (MONGODB_URI, OPENAI_API_KEY)
4. Deploy!

### Deploy Frontend to Vercel/Netlify

1. Create account on Vercel or Netlify
2. Connect your GitHub repository
3. Set build command: `npm run build`
4. Set environment variable: `REACT_APP_API_URL` = your deployed backend URL
5. Deploy!

## Learning Resources

- [MongoDB Tutorial](https://www.mongodb.com/docs/manual/tutorial/)
- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [OpenAI API Docs](https://platform.openai.com/docs)

## Getting Help

If you encounter issues:

1. Check the error message in the terminal
2. Verify all environment variables are set correctly
3. Make sure all dependencies are installed
4. Check MongoDB and backend are running
5. Review the troubleshooting section above

## Success! 🎉

You now have a fully functional AI-powered resume analysis application! This project demonstrates:

- ✅ Full-stack MERN development
- ✅ RESTful API design
- ✅ Third-party API integration (OpenAI)
- ✅ File upload handling
- ✅ Database operations
- ✅ Modern React UI

**Great work! You can now add this to your resume!** 🚀


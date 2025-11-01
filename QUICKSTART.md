# ⚡ Quick Start Guide

Get up and running in 5 minutes!

## 1. Install Backend Dependencies

```bash
cd backend
npm install
```

## 2. Set Up Backend Environment

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-careermate
OPENAI_API_KEY=your_openai_api_key_here
```

## 3. Start Backend

```bash
cd backend
npm start
```

You should see: `🚀 Server running on port 5000`

## 4. Install Frontend Dependencies

Open a **new terminal**:

```bash
cd frontend
npm install
```

## 5. Set Up Frontend Environment

Create `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 6. Start Frontend

```bash
npm start
```

The app will open at `http://localhost:3000`

## 7. Test It!

1. Upload a PDF or TXT resume
2. Wait for analysis (10-30 seconds)
3. View your resume analysis
4. Generate interview questions

## Troubleshooting

- **Backend won't start?** Check MongoDB is running and `.env` has correct values
- **Frontend won't connect?** Make sure backend is running on port 5000
- **API errors?** Verify your OpenAI API key is valid and has credits

For detailed setup, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)


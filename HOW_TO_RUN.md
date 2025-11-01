# 🚀 How to Run AI CareerMate

## Quick Start Guide

### Prerequisites Check
Before running, make sure you have:
1. ✅ MongoDB connection string in `backend/.env`
2. ✅ OpenAI API key in `backend/.env`

---

## Step-by-Step: Running the Project

### Step 1: Open Terminal 1 - Start Backend Server

```bash
cd /Users/kashish/AI-CareerMate/backend
npm start
```

**You should see:**
```
✅ MongoDB Connected: ...
🚀 Server running on port 5000
📍 API available at http://localhost:5000/api
```

**⚠️ If you see errors:**
- Check that `backend/.env` has your actual MongoDB URI (not the placeholder)
- Check that `backend/.env` has your actual OpenAI API key (not the placeholder)

**✅ Keep this terminal open!** The backend server must keep running.

---

### Step 2: Open Terminal 2 - Start Frontend

Open a **NEW terminal window** and run:

```bash
cd /Users/kashish/AI-CareerMate/frontend
npm start
```

**You should see:**
```
Compiled successfully!

You can now view ai-careermate-frontend in the browser.

  Local:            http://localhost:3000
```

**✅ Your browser should automatically open to http://localhost:3000**

If it doesn't open automatically, manually go to: `http://localhost:3000`

---

### Step 3: Test the Application

1. You should see the **AI CareerMate** homepage
2. Click the **"Analyze Resume"** tab
3. **Upload a resume:**
   - Click "browse" or drag & drop a PDF/TXT file
   - Click "Analyze Resume" button
   - Wait 10-30 seconds (AI is analyzing!)
4. **View your analysis** - You'll see strengths, weaknesses, skills, etc.
5. **Generate Questions** - Click "Generate Questions" to get interview questions

---

## 🛑 Stopping the Servers

To stop the servers:
1. In **Terminal 1** (backend): Press `Ctrl + C`
2. In **Terminal 2** (frontend): Press `Ctrl + C`

---

## ⚠️ Important Notes

### Both Servers Must Run Simultaneously
- **Backend** runs on port 5000
- **Frontend** runs on port 3000
- **Keep both terminals open** while using the app

### If Port 5000 is Already in Use:
Edit `backend/.env`:
```
PORT=5001
```

Then edit `frontend/.env`:
```
REACT_APP_API_URL=http://localhost:5001/api
```

### If Port 3000 is Already in Use:
The terminal will ask if you want to use another port - press `Y` and Enter.

---

## 📋 Quick Reference Commands

**Start Backend:**
```bash
cd /Users/kashish/AI-CareerMate/backend && npm start
```

**Start Frontend:**
```bash
cd /Users/kashish/AI-CareerMate/frontend && npm start
```

---

## ❓ Troubleshooting

**Backend won't start?**
- Check `backend/.env` has correct MongoDB URI and OpenAI key
- Make sure MongoDB is running (for local) or Atlas cluster is active
- Check you have internet connection

**Frontend shows "Cannot connect to API"?**
- Make sure backend is running first
- Check `frontend/.env` has: `REACT_APP_API_URL=http://localhost:5000/api`

**File upload fails?**
- Make sure file is PDF or TXT format
- Check file size is under 5MB
- Make sure `backend/uploads` folder exists

---

**Ready? Start with Terminal 1!** 🚀


# 🎯 START HERE - Quick Setup Checklist

Follow these steps **in order**. Check each box as you complete it!

---

## ⚡ Quick Version (If You're Confident)

```bash
# 1. Install backend dependencies
cd backend
npm install

# 2. Create backend/.env file with:
#    MONGODB_URI=your-mongodb-connection-string
#    OPENAI_API_KEY=your-api-key
#    PORT=5000

# 3. Create uploads folder
mkdir uploads

# 4. Install frontend dependencies (new terminal)
cd ../frontend
npm install

# 5. Create frontend/.env file with:
#    REACT_APP_API_URL=http://localhost:5000/api

# 6. Start backend (terminal 1)
cd ../backend
npm start

# 7. Start frontend (terminal 2)
cd ../frontend
npm start
```

---

## 📋 Detailed Checklist

### Prerequisites
- [ ] Node.js installed? (`node --version` should work)
- [ ] MongoDB Atlas account OR local MongoDB installed
- [ ] OpenAI API key (from platform.openai.com)

### Backend Setup
- [ ] Navigate to `backend` folder
- [ ] Run `npm install`
- [ ] Create `backend/.env` file
- [ ] Add MongoDB connection string to `.env`
- [ ] Add OpenAI API key to `.env`
- [ ] Run `mkdir uploads` to create uploads folder

### Frontend Setup
- [ ] Navigate to `frontend` folder
- [ ] Run `npm install`
- [ ] Create `frontend/.env` file
- [ ] Add API URL to `.env`

### Running the Project
- [ ] Open Terminal 1 → `cd backend` → `npm start`
- [ ] Open Terminal 2 → `cd frontend` → `npm start`
- [ ] Browser opens to http://localhost:3000
- [ ] Upload a resume and test!

---

## 📖 For Detailed Instructions

**Read:** [INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md) - Complete step-by-step guide

**Quick Reference:** [QUICKSTART.md](./QUICKSTART.md) - Commands only

---

## 🚨 Most Common Issues

1. **Backend won't start?** → Check `.env` file has correct MongoDB URI and OpenAI key
2. **Frontend can't connect?** → Make sure backend is running first
3. **Port already in use?** → Change PORT in backend `.env` to 5001

---

**Ready? Start with [INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md)!**


# 📦 Complete Installation & Running Guide

Follow these steps **in order** to install and run your AI CareerMate project.

---

## 🔍 STEP 0: Check What You Have

Before starting, let's verify your system:

### Check Node.js Installation

Open your terminal (Mac: Terminal, Windows: Command Prompt or PowerShell) and run:

```bash
node --version
npm --version
```

**Expected Output:**
```
v18.x.x  (or higher)
9.x.x    (or higher)
```

**❌ If you see "command not found":**
- Install Node.js from: https://nodejs.org/
- Download the LTS (Long Term Support) version
- Install it, then restart your terminal
- Run the commands again

---

## 📍 STEP 1: Navigate to Project Directory

Open terminal and navigate to your project folder:

```bash
cd /Users/kashish/AI-CareerMate
```

**Verify you're in the right place:**
```bash
ls
```

You should see: `backend`, `frontend`, `README.md`, etc.

---

## 🗄️ STEP 2: Set Up MongoDB

You have **TWO options** - choose ONE:

### Option A: MongoDB Atlas (Cloud - Recommended for Beginners) ⭐

1. **Go to:** https://www.mongodb.com/cloud/atlas/register
2. **Sign up** for a free account (use your email)
3. **Create a Free Cluster:**
   - Click "Build a Database"
   - Choose "FREE" (M0) tier
   - Select a cloud provider (AWS is fine)
   - Click "Create Cluster" (takes 3-5 minutes)

4. **Create Database User:**
   - Go to "Database Access" (left sidebar)
   - Click "Add New Database User"
   - Authentication Method: "Password"
   - Username: `careermate-user` (or anything you want)
   - Password: Create a strong password (SAVE THIS!)
   - Database User Privileges: "Read and write to any database"
   - Click "Add User"

5. **Whitelist Your IP:**
   - Go to "Network Access" (left sidebar)
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0) - for development only
   - Click "Confirm"

6. **Get Connection String:**
   - Go to "Database" (left sidebar)
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/`)
   - **Replace `<password>` with your actual password**
   - **Add database name at the end:** `/ai-careermate`
   - **Final string example:** `mongodb+srv://careermate-user:YourPassword123@cluster0.xxxxx.mongodb.net/ai-careermate`

**✅ Save this connection string - you'll need it in Step 4!**

---

### Option B: Local MongoDB (For Advanced Users)

1. **Download MongoDB:**
   - Go to: https://www.mongodb.com/try/download/community
   - Select your OS (Mac/Windows)
   - Download and install

2. **Start MongoDB:**
   - **Mac:** MongoDB usually starts automatically
   - **Windows:** MongoDB runs as a service (starts automatically)

3. **Connection String:**
   ```
   mongodb://localhost:27017/ai-careermate
   ```

---

## 🔑 STEP 3: Get OpenAI API Key

1. **Go to:** https://platform.openai.com/
2. **Sign up** or **Log in** (use your email)
3. **Add Payment Method** (required, but they give you $5 free credit)
   - Go to "Billing" → "Payment methods"
   - Add a credit card (you'll get $5 free to start)
4. **Get API Key:**
   - Go to: https://platform.openai.com/api-keys
   - Click "Create new secret key"
   - Name it: "CareerMate"
   - **COPY THE KEY IMMEDIATELY** (starts with `sk-...`)
   - **SAVE IT** - you won't see it again!

**✅ Save this API key - you'll need it in Step 4!**

---

## ⚙️ STEP 4: Configure Backend

### 4.1: Navigate to Backend Folder

```bash
cd backend
```

### 4.2: Install Backend Dependencies

```bash
npm install
```

**This will take 1-2 minutes.** You'll see lots of text scrolling - that's normal!

**Expected output:** Should end with something like:
```
added 150 packages in 30s
```

### 4.3: Create Backend Environment File

Create a file named `.env` in the `backend` folder:

**On Mac/Linux:**
```bash
touch .env
nano .env
```

**On Windows (Command Prompt):**
```bash
type nul > .env
notepad .env
```

**On Windows (PowerShell):**
```bash
New-Item -ItemType File -Path .env
notepad .env
```

### 4.4: Add Configuration to .env File

Copy and paste this into your `.env` file, then **replace the values**:

```env
PORT=5000

# MongoDB Connection (CHOOSE ONE)

# For MongoDB Atlas (Cloud):
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/ai-careermate

# OR for Local MongoDB:
# MONGODB_URI=mongodb://localhost:27017/ai-careermate

# OpenAI API Key (REPLACE with your actual key)
OPENAI_API_KEY=sk-your-actual-api-key-here

# File Upload Settings (keep these as-is)
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

**⚠️ Important:**
- Replace `your-username` and `your-password` with your MongoDB Atlas credentials
- Replace `sk-your-actual-api-key-here` with your OpenAI API key
- Keep the quotes if any - just paste your values

**Save the file** (Ctrl+X, then Y, then Enter in nano, or File → Save in Notepad)

### 4.5: Create Uploads Folder

```bash
mkdir uploads
```

---

## ⚙️ STEP 5: Configure Frontend

### 5.1: Navigate to Frontend Folder

Open a **NEW terminal window** (keep the first one open) and:

```bash
cd /Users/kashish/AI-CareerMate/frontend
```

Or if you're already in backend, go back and then to frontend:

```bash
cd ..
cd frontend
```

### 5.2: Install Frontend Dependencies

```bash
npm install
```

**This will take 3-5 minutes** (React is large). You'll see lots of text - that's normal!

**Expected output:** Should end with:
```
added 2000+ packages in 2m
```

### 5.3: Create Frontend Environment File

**On Mac/Linux:**
```bash
touch .env
nano .env
```

**On Windows:**
```bash
type nul > .env
notepad .env
```

### 5.4: Add Configuration to Frontend .env File

Add this line:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

**Save the file** and close.

---

## 🚀 STEP 6: Start the Backend Server

Go back to your **first terminal** (or open a new one):

```bash
cd /Users/kashish/AI-CareerMate/backend
npm start
```

**Expected output:**
```
✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
🚀 Server running on port 5000
📍 API available at http://localhost:5000/api
```

**✅ SUCCESS!** Your backend is running. **Keep this terminal open!**

**❌ If you see errors:**
- **"MongoDB connection failed"**: Check your `.env` MONGODB_URI
- **"Port 5000 already in use"**: Change PORT in `.env` to 5001, then update frontend `.env` to use 5001
- **"OpenAI API Error"**: Check your API key in `.env`

---

## 🚀 STEP 7: Start the Frontend

In your **second terminal** (or open a new one):

```bash
cd /Users/kashish/AI-CareerMate/frontend
npm start
```

**Expected output:**
```
Compiled successfully!

You can now view ai-careermate-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
```

**✅ SUCCESS!** Your browser should automatically open to `http://localhost:3000`

**❌ If you see errors:**
- **"Port 3000 already in use"**: Press `Y` to use another port, or close the other application
- **"Cannot connect to API"**: Make sure backend is running (Step 6)

---

## ✅ STEP 8: Test the Application

1. **You should see** the AI CareerMate homepage in your browser
2. **Click "Analyze Resume"** tab
3. **Upload a resume:**
   - Click "browse" or drag & drop a PDF/TXT file
   - Click "Analyze Resume"
   - Wait 10-30 seconds (AI is analyzing!)
4. **View your analysis** - strengths, weaknesses, skills, etc.
5. **Click "Generate Questions"** to get interview questions

**🎉 Congratulations! Your app is working!**

---

## 🛑 How to Stop the Application

**To stop the servers:**

1. **Stop Backend:** In the backend terminal, press `Ctrl + C`
2. **Stop Frontend:** In the frontend terminal, press `Ctrl + C`

---

## 🔄 Running the Project Again (Next Time)

After you've installed everything once, running the project is simple:

**Terminal 1 - Backend:**
```bash
cd /Users/kashish/AI-CareerMate/backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd /Users/kashish/AI-CareerMate/frontend
npm start
```

That's it! No need to install dependencies again (unless you delete `node_modules`).

---

## ❓ Common Issues & Solutions

### Issue 1: "npm: command not found"
**Solution:** Install Node.js from nodejs.org

### Issue 2: Backend won't start - MongoDB error
**Solutions:**
- Check `.env` file has correct MONGODB_URI
- For Atlas: Make sure IP is whitelisted (0.0.0.0/0)
- For Atlas: Make sure password in connection string is URL-encoded (replace special chars with % codes)
- Test connection string directly

### Issue 3: Backend won't start - OpenAI error
**Solutions:**
- Check `.env` has correct OPENAI_API_KEY (starts with `sk-`)
- Make sure you have credits in your OpenAI account
- Check API key hasn't expired

### Issue 4: Frontend shows "Cannot connect to API"
**Solutions:**
- Make sure backend is running (check Terminal 1)
- Check `frontend/.env` has `REACT_APP_API_URL=http://localhost:5000/api`
- Make sure port matches (if you changed backend port)

### Issue 5: File upload fails
**Solutions:**
- Make sure file is PDF or TXT
- Check file size is under 5MB
- Make sure `backend/uploads` folder exists

### Issue 6: "Port already in use"
**Solution:** 
- Change PORT in `backend/.env` to another number (5001, 5002, etc.)
- Update `frontend/.env` to match: `REACT_APP_API_URL=http://localhost:5001/api`

---

## 📋 Quick Checklist

Before running, make sure you have:

- [ ] Node.js installed (node --version works)
- [ ] MongoDB Atlas account set up OR local MongoDB installed
- [ ] OpenAI API key created
- [ ] `backend/.env` file created with correct values
- [ ] `frontend/.env` file created
- [ ] Backend dependencies installed (`npm install` in backend folder)
- [ ] Frontend dependencies installed (`npm install` in frontend folder)
- [ ] `backend/uploads` folder created

---

## 🎓 What Each Command Does

- `npm install` - Downloads and installs all required packages (libraries)
- `npm start` - Starts the server/application
- `cd folder-name` - Changes directory (navigates to folder)
- `mkdir folder-name` - Creates a new folder
- `touch .env` (Mac/Linux) or `type nul > .env` (Windows) - Creates empty file
- `Ctrl + C` - Stops the running process

---

## 📞 Need Help?

If you're stuck:
1. Read the error message carefully
2. Check the "Common Issues" section above
3. Verify all `.env` files are correct
4. Make sure MongoDB and OpenAI are set up correctly

**You've got this! Good luck! 🚀**


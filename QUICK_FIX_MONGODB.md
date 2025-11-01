# ⚡ Quick Fix: Update MongoDB Connection

Your `.env` file currently has placeholder values. You have **2 options**:

---

## Option 1: Use MongoDB Atlas (Cloud) - Recommended

### Get Your Connection String:

1. **If you haven't set up MongoDB Atlas:**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up (free account)
   - Create a free cluster (takes 3-5 minutes)
   - Create a database user
   - Whitelist IP address (0.0.0.0/0 for development)
   - Get connection string from "Connect" → "Connect your application"

2. **Update `backend/.env` file:**

   Open the file:
   ```bash
   cd /Users/kashish/AI-CareerMate/backend
   nano .env
   ```

   **Find this line:**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ai-careermate
   ```

   **Replace with your actual connection string:**
   ```
   MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.abc123.mongodb.net/ai-careermate
   ```

   **Save:** `Ctrl + X`, then `Y`, then `Enter`

---

## Option 2: Use Local MongoDB (For Testing)

If you have MongoDB installed locally:

1. **Edit `backend/.env`:**

   ```bash
   cd /Users/kashish/AI-CareerMate/backend
   nano .env
   ```

2. **Comment out the Atlas line and uncomment local:**
   ```
   # MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ai-careermate
   MONGODB_URI=mongodb://localhost:27017/ai-careermate
   ```

3. **Make sure MongoDB is running:**
   ```bash
   # Check if MongoDB is running
   brew services list | grep mongodb
   
   # Or start it manually
   mongod
   ```

---

## After Updating .env:

**Restart the backend server:**

1. Stop current server: Press `Ctrl + C`
2. Start again:
   ```bash
   npm start
   ```

**You should see:**
```
✅ MongoDB Connected: [your-cluster-name or localhost]
🚀 Server running on port 5001
```

**No more errors!** 🎉

---

## ⚠️ Don't Forget OpenAI API Key!

Also update this line in `backend/.env`:
```
OPENAI_API_KEY=sk-your-actual-api-key-here
```

Get your API key from: https://platform.openai.com/api-keys


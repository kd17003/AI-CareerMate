# 🔧 Fix MongoDB Connection Error

## Current Error:
```
❌ Error connecting to MongoDB: querySrv ENOTFOUND _mongodb._tcp.cluster0.xxxxx.mongodb.net
```

**This means your `.env` file still has placeholder values instead of your actual MongoDB connection string.**

---

## ✅ Solution: Update MongoDB Connection String

### Step 1: Get Your MongoDB Atlas Connection String

**If you haven't set up MongoDB Atlas yet:**

1. **Go to:** https://www.mongodb.com/cloud/atlas/register
2. **Sign up** for a free account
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
   - **Final string example:** 
     ```
     mongodb+srv://careermate-user:YourPassword123@cluster0.abc123.mongodb.net/ai-careermate
     ```

---

### Step 2: Update backend/.env File

**Open the file:**
```bash
cd /Users/kashish/AI-CareerMate/backend
nano .env
```

**Or use your preferred editor (VS Code, TextEdit, etc.)**

**Find this line:**
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ai-careermate
```

**Replace it with your actual connection string:**
```
MONGODB_URI=mongodb+srv://your-actual-username:your-actual-password@cluster0.your-actual-cluster.mongodb.net/ai-careermate
```

**Save the file:**
- In nano: Press `Ctrl + X`, then `Y`, then `Enter`
- In other editors: Save normally

---

### Step 3: Restart the Backend Server

1. **Stop the current server:** Press `Ctrl + C` in the terminal
2. **Start it again:**
   ```bash
   npm start
   ```

**You should now see:**
```
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
🚀 Server running on port 5001
```

---

## 🔍 Alternative: Use Local MongoDB

If you prefer to use local MongoDB instead:

1. **Install MongoDB locally:** https://www.mongodb.com/try/download/community
2. **Start MongoDB** (usually starts automatically)
3. **Update `backend/.env`:**
   ```
   MONGODB_URI=mongodb://localhost:27017/ai-careermate
   ```
4. **Restart the server**

---

## ⚠️ Important Notes

- **Password Encoding:** If your password has special characters (like `@`, `#`, `%`), you need to URL-encode them:
  - `@` becomes `%40`
  - `#` becomes `%23`
  - `%` becomes `%25`
  - etc.

- **Connection String Format:** 
  ```
  mongodb+srv://username:password@cluster.mongodb.net/database-name
  ```

- **No Spaces:** Make sure there are no spaces in the connection string

---

## ✅ Verify It's Working

After updating and restarting, you should see:
```
✅ MongoDB Connected: [your-cluster-name]
🚀 Server running on port 5001
📍 API available at http://localhost:5001/api
```

**No error messages!** 🎉

---

## 📝 Quick Checklist

- [ ] MongoDB Atlas account created
- [ ] Database user created
- [ ] IP address whitelisted (0.0.0.0/0)
- [ ] Connection string copied
- [ ] Password replaced in connection string
- [ ] Database name added (`/ai-careermate`)
- [ ] `backend/.env` file updated
- [ ] Backend server restarted
- [ ] MongoDB connection successful (no errors)


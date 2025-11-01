# 🔧 Fix MongoDB Local Setup Issue

## The Problem:
MongoDB is looking for a data directory at `/data/db` which doesn't exist on your system.

## ⚠️ Recommended Solution: Use MongoDB Atlas (Cloud)

**This is MUCH easier for beginners!** You don't need to set up local directories.

### Quick Setup:

1. **Go to:** https://www.mongodb.com/cloud/atlas/register
2. **Sign up** (free account)
3. **Create a free cluster** (takes 3-5 minutes)
4. **Create database user:**
   - Database Access → Add New Database User
   - Username: `careermate-user`
   - Password: (create and save it!)
5. **Whitelist IP:**
   - Network Access → Add IP Address
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
6. **Get connection string:**
   - Database → Connect → Connect your application
   - Copy the string (looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/`)
   - Replace `<password>` with your actual password
   - Add `/ai-careermate` at the end

**Example connection string:**
```
mongodb+srv://careermate-user:MyPassword123@cluster0.abc123.mongodb.net/ai-careermate
```

7. **Update `backend/.env`:**
   ```bash
   cd /Users/kashish/AI-CareerMate/backend
   nano .env
   ```

   Change:
   ```
   MONGODB_URI=mongodb://localhost:27017/ai-careermate
   ```

   To:
   ```
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/ai-careermate
   ```

8. **Save and restart backend server**

---

## Alternative: Fix Local MongoDB (Advanced)

If you really want to use local MongoDB:

### Option 1: Create data directory (requires sudo)

```bash
sudo mkdir -p /data/db
sudo chown -R $(whoami) /data/db
mongod
```

### Option 2: Use custom data directory

```bash
# Create a local data directory
mkdir -p ~/mongodb-data

# Start MongoDB with custom path
mongod --dbpath ~/mongodb-data
```

Then run this in a separate terminal each time you want to use MongoDB.

---

## 💡 My Recommendation

**Use MongoDB Atlas!** It's:
- ✅ Free
- ✅ No setup required
- ✅ Works immediately
- ✅ Accessible from anywhere
- ✅ No local configuration needed

The local MongoDB setup requires creating system directories and is more complex. MongoDB Atlas is perfect for learning and development!


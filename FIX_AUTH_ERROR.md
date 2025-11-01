# 🔐 Fix MongoDB Authentication Error

## Current Error:
```
❌ Error connecting to MongoDB: bad auth : Authentication failed.
```

**This means:**
- ✅ Your connection string format is correct (reached MongoDB)
- ❌ Your username/password combination is incorrect

---

## ✅ Solutions to Try:

### Solution 1: Verify Your Credentials in MongoDB Atlas

1. **Go to MongoDB Atlas Dashboard:**
   - Login at: https://cloud.mongodb.com/
   - Go to your cluster: `cluster0.wypaacl.mongodb.net`

2. **Check Database Users:**
   - Click "Database Access" (left sidebar)
   - Verify your username exists
   - If you forgot the password, click "Edit" next to the user
   - You can reset the password (write it down!)

3. **Verify Your Connection String:**
   - Go to "Database" → "Connect"
   - Click "Connect your application"
   - Make sure you're using the correct username that appears in "Database Access"

---

### Solution 2: Check Password Special Characters

If your password has special characters, you need to **URL-encode** them:

- `@` → `%40`
- `#` → `%23`
- `%` → `%25`
- `&` → `%26`
- `+` → `%2B`
- `=` → `%3D`
- `/` → `%2F`
- `?` → `%3F`
- `:` → `%3A`

**Example:**
- Password: `MyP@ss#123`
- Encoded: `MyP%40ss%23123`
- Connection string: `mongodb+srv://username:MyP%40ss%23123@cluster0.wypaacl.mongodb.net/ai-careermate`

---

### Solution 3: Double-Check Your .env File

**Edit your `.env` file:**
```bash
cd /Users/kashish/AI-CareerMate/backend
nano .env
```

**Make sure it looks like this (with YOUR actual values):**
```env
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.wypaacl.mongodb.net/ai-careermate?appName=Cluster0
```

**Common mistakes:**
- ❌ Still has `<db_username>` or `<db_password>` placeholders
- ❌ Has extra spaces
- ❌ Missing the database name `/ai-careermate` before the `?`
- ❌ Password not URL-encoded if it has special characters

---

### Solution 4: Create a New Database User (If Needed)

If you're not sure about your credentials:

1. **Go to MongoDB Atlas** → "Database Access"
2. **Delete the old user** (if unsure)
3. **Create a new user:**
   - Click "Add New Database User"
   - Username: `careermate-user` (simple, no special chars)
   - Password: Create a simple password (no special characters)
   - Example: `CareerMate123`
   - Privileges: "Read and write to any database"
   - Click "Add User"
4. **Update your `.env` file** with the new username and password

---

### Solution 5: Verify IP Whitelist

Make sure your IP is whitelisted:

1. Go to "Network Access" in MongoDB Atlas
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

---

## 🔍 Quick Check Command

After updating your `.env`, verify the format:

```bash
cd /Users/kashish/AI-CareerMate/backend
cat .env | grep MONGODB_URI
```

**Should NOT contain:**
- `<db_username>`
- `<db_password>`
- Any angle brackets `<>`

**Should contain:**
- Your actual username
- Your actual password (or URL-encoded if special chars)
- `cluster0.wypaacl.mongodb.net`
- `/ai-careermate`

---

## ✅ After Fixing

1. **Save your `.env` file**
2. **Restart the backend server:**
   ```bash
   # Stop: Ctrl + C
   # Start again:
   npm start
   ```

**You should see:**
```
✅ MongoDB Connected: cluster0.wypaacl.mongodb.net
🚀 Server running on port 5001
```

---

## 💡 Pro Tip

Use a **simple password without special characters** to avoid URL-encoding issues:
- ✅ Good: `CareerMate123`
- ❌ Avoid: `MyP@ss#123` (requires encoding)


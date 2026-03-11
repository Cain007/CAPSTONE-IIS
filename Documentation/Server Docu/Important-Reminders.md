# Important Reminders & Warnings
**Things You Must Remember**

> **Pin this file!** These are easy-to-forget but critical details.

---

## 🚨 CRITICAL WARNINGS

### ⚠️ **NEVER Commit `.env` to Git**
```powershell
# .env contains:
DATABASE_URL with password: trigun23
JWT_SECRET

# If committed, ANYONE can access your database!
```

**Check it's in `.gitignore`:**
```
B:\OAppAlt\student-faculty-app\server\.gitignore
# Should contain: .env
```

---

### ⚠️ **Change Default Password IMMEDIATELY**
```
Email: owner@eridanus.com
Password: Admin@123  ← CHANGE THIS!
```

**Why:** This password is in documentation and could be guessed.

**How to change:** (After login endpoint is created)
1. Login with `Admin@123`
2. Go to settings
3. Change to strong password: `MySecure#Pass2026!`

---

### ⚠️ **Never Run These Commands in Production**

```powershell
# ❌ NEVER in production:
npx prisma migrate reset  # Deletes all data!
npx prisma db push --force-reset  # Deletes all data!
DROP DATABASE iis-db;  # Destroys everything!
```

**These are LOCAL DEVELOPMENT ONLY commands.**

---

## 🔐 Security Reminders

### **Passwords are Hashed**
Your database stores passwords like this:
```
Plain text: Admin@123
In database: $2a$12$vKq2fL8Z... (60 characters)
```

**You CANNOT reverse this!** If user forgets password, they must reset it (can't recover old one).

---

### **JWT Tokens Expire**
- **Default expiration:** 2 hours
- After 2 hours, user must login again
- This is GOOD for security!

**Don't make it too long:** Max 24 hours for security

---

### **Account Locking**
After 5 failed login attempts:
- Account locks for 15 minutes
- User cannot login (even with correct password!)
- Automatic unlock after 15 minutes
- Reset by admin if needed

---

## 💾 Backup Reminders

### **When to Backup:**
- ✅ Before major code changes
- ✅ Before updating dependencies
- ✅ Before deployment
- ✅ Weekly (in production)
- ✅ Before running `prisma migrate reset`

### **Where to Store Backups:**
```
✅ Local: C:\Backups\iis-db\
✅ External drive
✅ Cloud storage (Google Drive, OneDrive)
❌ NOT in same folder as database
❌ NOT committed to Git
```

### **Backup Naming Convention:**
```
iis-db-2026-03-11-1530.backup
│      │    │  │  │
│      │    │  │  └── Time (3:30 PM)
│      │    │  └────── Day
│      │    └────────── Month
│      └──────────────── Year
└──────────────────────── Database name
```

---

## 🔧 Maintenance Reminders

### **After Pulling Code from Git:**
```powershell
cd B:\OAppAlt\student-faculty-app\server
npm install           # Install new dependencies
npx prisma generate   # Regenerate Prisma Client
npm run dev           # Start server
```

**Forget this?** You'll get "Cannot find module" errors.

---

### **After Editing `schema.prisma`:**
```powershell
npx prisma migrate dev --name describe_your_change
npx prisma generate
```

**Forget this?** Database won't match your code.

---

### **Keep Dependencies Updated:**
```powershell
# Check for updates monthly
npm outdated

# Update all (test first!)
npm update

# Update Prisma
npm install prisma@latest @prisma/client@latest
npx prisma generate
```

---

## 🚀 Server Running Reminders

### **Server Must Be Running for Frontend to Work**
```
Frontend (React): localhost:5173
  ↓ sends requests to ↓
Backend (Express): localhost:3000  ← MUST BE RUNNING!
  ↓ queries ↓
Database (PostgreSQL): localhost:5432  ← MUST BE RUNNING!
```

**If backend stops:** Frontend will show "Network Error"

---

### **How to Know Server is Running:**

**Terminal shows:**
```
🚀 Server Started Successfully!
🌐 Server URL: http://localhost:3000
```

**Terminal NOT showing this?** Server is off!

**Check with browser:**
```
http://localhost:3000  → Should show JSON, not "Cannot connect"
```

---

## 📁 File Organization Reminders

### **Files You Edit Often:**
```
server/
├── src/server.ts           ← Your main code
├── prisma/schema.prisma    ← Database structure
└── .env                    ← Configuration
```

### **Files You Never Edit:**
```
server/
├── node_modules/           ← Auto-generated, ignore
├── prisma/migrations/      ← Auto-generated, don't touch
└── dist/                   ← Compiled code, auto-generated
```

---

## 🗄️ Database Reminders

### **Table Names in Code vs Database:**

**In your code (Prisma):**
```typescript
prisma.user.findMany()         // Singular
prisma.loginHistory.findMany() // camelCase
```

**In database (PostgreSQL):**
```sql
SELECT * FROM users;           -- Plural
SELECT * FROM login_history;   -- snake_case
```

Prisma handles the conversion automatically!

---

### **Database Connection String Format:**
```
postgresql://USERNAME:PASSWORD@HOST:PORT/DATABASE

Example:
postgresql://postgres:trigun23@localhost:5432/iis-db
           ↑        ↑          ↑         ↑    ↑
           User     Password   Host      Port Database
```

**Common mistakes:**
- ❌ Missing `://` after postgresql
- ❌ Wrong password (spaces, typos)
- ❌ Wrong database name (case-sensitive!)
- ❌ Special characters not URL-encoded

---

## ⏰ Time-Based Reminders

### **Daily (When Working):**
- [ ] Start PostgreSQL service
- [ ] `cd` to server folder
- [ ] Run `npm run dev`
- [ ] Check terminal for errors

### **Weekly (Production):**
- [ ] Check login_history for suspicious activity
- [ ] Review failed login attempts
- [ ] Backup database
- [ ] Check server logs

### **Monthly:**
- [ ] Update npm dependencies
- [ ] Clean old login_history (older than 6 months)
- [ ] Review user accounts (deactivate old ones)
- [ ] Check disk space

---

## 🎓 Learning Reminders

### **Understand Before Changing:**

**Before editing server code, ask yourself:**
1. What does this code do?
2. What will my change affect?
3. Have I tested it locally?
4. Have I backed up the database?

### **Read Error Messages Carefully:**

```
Error: Cannot find module '@prisma/client'
       ↑           ↑
   What broke    Why it broke

Solution: npx prisma generate
```

Most errors tell you exactly what's wrong!

---

### **Use Version Control:**

```powershell
# Before making changes:
git status                # Check what's changed
git add .                 # Stage changes
git commit -m "Added phone number field"  # Save changes
git push                  # Backup to GitHub
```

**Why:** If something breaks, you can roll back!

---

## 💡 Pro Tips to Remember

### **Tip 1: Two Terminals**
- Terminal 1: Server running (`npm run dev`)
- Terminal 2: Run commands (`npx prisma studio`)

---

### **Tip 2: Bookmark These URLs**
```
http://localhost:3000/health     - Server health
http://localhost:3000/api/test-db - Database test
http://localhost:5555             - Prisma Studio
http://localhost:5173             - Your React app
```

---

### **Tip 3: Quick Database Check**
```powershell
psql -U postgres -d iis-db -c "SELECT COUNT(*) FROM users;"
```
Shows number of users without opening pgAdmin.

---

### **Tip 4: Environment Variables**
```
.env (local)          ← Your computer only
.env.production       ← Production server
.env.example          ← Template for team
```

Never mix these up!

---

## 🆘 "Oh No!" Moments

### **"I deleted important data!"**
**Solution:** Restore from backup
```powershell
# Find your latest backup
# Use pgAdmin Restore feature
```

**Prevention:** Backup before making changes!

---

### **"I forgot my database password!"**
**Solution 1:** Check `.env` file
```powershell
cat .env
# Look for DATABASE_URL
```

**Solution 2:** Reset password
```sql
ALTER USER postgres PASSWORD 'new_password';
```

---

### **"Server won't start!"**
**Checklist:**
1. Is PostgreSQL running? (services.msc)
2. Is port 3000 free? (`netstat -ano | findstr :3000`)
3. Did you run `npm install`?
4. Is `.env` file present and correct?
5. Check terminal error messages

---

### **"Nothing works after git pull!"**
**Fix:**
```powershell
npm install
npx prisma generate
npm run dev
```

---

## 📝 Before You Deploy Checklist

- [ ] Changed default owner password
- [ ] Generated strong JWT_SECRET
- [ ] Updated DATABASE_URL for production
- [ ] Tested all endpoints
- [ ] Backed up database
- [ ] Removed console.log statements
- [ ] Set NODE_ENV=production
- [ ] Tested on production-like environment

---

## 🎯 Key Takeaways

1. **`.env` is secret** - Never commit it
2. **Backup before changes** - Always
3. **Read error messages** - They usually tell you what's wrong
4. **Test locally first** - Never experiment in production
5. **Keep it simple** - Don't overcomplicate

---

**Print this page!** Keep it near your desk. Future you will thank present you. 🙏

---

**Questions to ask yourself regularly:**
- When did I last backup?
- Is my `.env` file in `.gitignore`?
- Are my dependencies up to date?
- Have I reviewed recent login attempts?
- Do I understand the code I'm about to change?

**If you answered "no" or "I don't know" to any of these, address them now!**

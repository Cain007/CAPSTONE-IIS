# Server Maintenance Guide
**How to Keep Your Server Running Smoothly**

> **For:** Future you who forgot how everything works 😊  
> **When to use:** Troubleshooting, updates, daily operations

---

## 🚀 How to Start the Server

### **Quick Start (Every Day Use):**

```powershell
# 1. Open terminal in VS Code
# 2. Navigate to server folder
cd B:\OAppAlt\student-faculty-app\server

# 3. Start development server
npm run dev
```

**You should see:**
```
🚀 ================================
🚀 Server Started Successfully!
🚀 ================================
🌐 Server URL:  http://localhost:3000
```

**Server is now running!** Keep this terminal open.

### **To Stop the Server:**
Press `Ctrl + C` in the terminal

---

## 🔧 Common Commands Cheat Sheet

### **Daily Operations:**

| Command | What It Does | When to Use |
|---------|--------------|-------------|
| `npm run dev` | Start development server | Every time you work on backend |
| `Ctrl + C` | Stop server | When you're done working |
| `npm run prisma:studio` | Open database GUI | View/edit data visually |

### **Database Management:**

| Command | What It Does | When to Use |
|---------|--------------|-------------|
| `npx prisma migrate dev` | Create/apply database changes | After changing `schema.prisma` |
| `npx prisma generate` | Regenerate Prisma Client | After pulling new code |
| `npm run seed` | Create owner account | Fresh database setup |
| `npx prisma studio` | Open database viewer | Check data without pgAdmin |

### **Troubleshooting:**

| Command | What It Does | When to Use |
|---------|--------------|-------------|
| `npm install` | Install dependencies | After pulling new code |
| `npm run build` | Compile TypeScript | Before production deployment |
| `npm start` | Run production server | On production server (not local) |

---

## 🆘 Troubleshooting Common Issues

### **Problem 1: "Port 3000 is already in use"**

**Symptoms:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Cause:** Server is already running in another terminal, or another app is using port 3000.

**Solution 1 - Find and kill the process:**
```powershell
# Find what's using port 3000
netstat -ano | findstr :3000

# You'll see something like:
# TCP    0.0.0.0:3000    0.0.0.0:0    LISTENING    12345

# Kill that process (replace 12345 with actual PID)
taskkill /PID 12345 /F
```

**Solution 2 - Change port:**
1. Open `.env` file
2. Change `PORT=3000` to `PORT=3001`
3. Restart server

---

### **Problem 2: "Cannot connect to database"**

**Symptoms:**
```
Error: Can't reach database server at localhost:5432
```

**Causes & Solutions:**

**Cause 1: PostgreSQL service not running**
```powershell
# Check if PostgreSQL is running
services.msc

# Find "postgresql-x64-15" (or your version)
# If stopped, right-click → Start
```

**Cause 2: Wrong password in .env**
1. Open `.env` file
2. Check `DATABASE_URL="postgresql://postgres:trigun23@localhost:5432/iis-db"`
3. Make sure password is correct
4. No extra spaces or quotes

**Cause 3: Database doesn't exist**
1. Open pgAdmin4
2. Check if `iis-db` database exists
3. If not, create it or run `npx prisma migrate dev`

---

### **Problem 3: "Cannot find module '@prisma/client'"**

**Symptoms:**
```
Error: Cannot find module '@prisma/client'
```

**Cause:** Prisma Client not generated after installation.

**Solution:**
```powershell
npx prisma generate
```

---

### **Problem 4: "Prisma schema has changed"**

**Symptoms:**
```
⚠️ Your Prisma schema was updated. Please run prisma generate
```

**Cause:** Someone changed `schema.prisma` file.

**Solution:**
```powershell
# 1. Regenerate Prisma Client
npx prisma generate

# 2. Apply database changes
npx prisma migrate dev

# 3. Restart server
npm run dev
```

---

### **Problem 5: Server starts but pages show errors**

**Symptoms:**
- Server runs fine
- But http://localhost:3000/health shows error
- Or database queries fail

**Check List:**
1. ✅ Is PostgreSQL running? (Check services)
2. ✅ Is `.env` file correct? (Password, database name)
3. ✅ Did you run migrations? (`npx prisma migrate dev`)
4. ✅ Did you seed database? (`npm run seed`)
5. ✅ Check server terminal for error messages

---

### **Problem 6: "Forgot my database password"**

**If you forgot `trigun23` password:**

**Option 1 - View it in .env:**
```powershell
# Open .env file in server folder
# Look for DATABASE_URL line
# Password is after postgres: and before @localhost
```

**Option 2 - Reset PostgreSQL password:**
```sql
-- Open pgAdmin4 Query Tool
ALTER USER postgres PASSWORD 'new_password_here';

-- Then update .env file with new password
```

---

## 📊 How to View Database Data

### **Method 1: Prisma Studio (Easiest)**

```powershell
cd B:\OAppAlt\student-faculty-app\server
npx prisma studio
```

Opens browser at http://localhost:5555 with a GUI to:
- ✅ View all tables
- ✅ Edit data
- ✅ Add new records
- ✅ Delete records

**Perfect for:** Quick checks, testing data

---

### **Method 2: pgAdmin4 (Professional)**

1. Open **pgAdmin4**
2. Navigate: **capstone-database → Databases → iis-db → Schemas → public → Tables**
3. Right-click table (e.g., `users`) → **"View/Edit Data"** → **"All Rows"**

**Perfect for:** Complex queries, database management

---

### **Method 3: Test Endpoint (While server is running)**

Open browser: **http://localhost:3000/api/test-db**

Shows all users in JSON format.

**Perfect for:** Quick check if server is connected to database

---

## 🔄 How to Update Dependencies

### **Check for Updates:**
```powershell
cd B:\OAppAlt\student-faculty-app\server
npm outdated
```

Shows packages with newer versions available.

### **Update All Dependencies:**
```powershell
npm update
```

### **Update Specific Package:**
```powershell
npm install package-name@latest
```

### **Update Prisma:**
```powershell
npm install prisma@latest @prisma/client@latest
npx prisma generate
```

**⚠️ Warning:** Test everything after updating!

---

## 🗄️ Database Maintenance

### **Backup Database:**

**Method 1 - Using pgAdmin4:**
1. Right-click `iis-db` database
2. Select **"Backup..."**
3. Choose location (e.g., `Desktop/iis-db-backup-2026-03-11.sql`)
4. Click **"Backup"**

**Method 2 - Using command line:**
```powershell
pg_dump -U postgres -d iis-db -F c -f "C:\backups\iis-db-backup.dump"
```

### **Restore Database:**

**Using pgAdmin4:**
1. Right-click `iis-db` database
2. Select **"Restore..."**
3. Choose your backup file
4. Click **"Restore"**

---

### **Reset Database (Clean Slate):**

**⚠️ WARNING: This deletes ALL data!**

```powershell
# This will:
# 1. Drop database
# 2. Create fresh database
# 3. Run migrations
# 4. Run seed (creates owner account)
npx prisma migrate reset
```

---

### **Add New Migration (After Schema Changes):**

**Example:** Adding a "phone_number" column to users table

1. **Edit `prisma/schema.prisma`:**
```prisma
model User {
  id          Int    @id @default(autoincrement())
  email       String @unique
  phoneNumber String? @map("phone_number")  // ← Add this line
  // ... rest of fields
}
```

2. **Create migration:**
```powershell
npx prisma migrate dev --name add_phone_number
```

3. **Prisma will:**
   - Generate SQL to add column
   - Apply changes to database
   - Regenerate Prisma Client

---

## 🔒 Security Reminders

### **DO:**
✅ Keep `.env` file secret (never commit to Git)  
✅ Use strong JWT_SECRET (generate new one for production)  
✅ Change default owner password after first login  
✅ Use HTTPS in production  
✅ Keep dependencies updated  
✅ Review login_history table for suspicious activity  

### **DON'T:**
❌ Never commit `.env` to Git  
❌ Never share database passwords publicly  
❌ Never run `prisma migrate reset` in production  
❌ Never disable CORS without understanding risks  
❌ Never store plain text passwords  

---

## 📝 Maintenance Checklist

### **Daily:**
- [ ] Start server with `npm run dev`
- [ ] Check terminal for errors
- [ ] Test health endpoint: http://localhost:3000/health

### **Weekly:**
- [ ] Review login_history table for failed attempts
- [ ] Check for dependency updates: `npm outdated`
- [ ] Backup database (if in production)

### **Monthly:**
- [ ] Update dependencies: `npm update`
- [ ] Review and clean old login_history records
- [ ] Check disk space (database grows over time)

### **Before Deployment:**
- [ ] Test all endpoints
- [ ] Run `npm run build` successfully
- [ ] Backup database
- [ ] Update production environment variables
- [ ] Test on production server

---

## 🆘 Emergency Contacts

### **Documentation:**
- Server Setup: `Server-Setup-Summary.md`
- This file: `Server-Maintenance-Guide.md`
- Quick Reference: `Server-Quick-Reference.md` (if created)

### **Official Docs:**
- Prisma: https://www.prisma.io/docs
- Express: https://expressjs.com
- PostgreSQL: https://www.postgresql.org/docs

### **Common Error Solutions:**
- Prisma Errors: https://www.prisma.io/docs/reference/api-reference/error-reference
- Node.js Errors: https://nodejs.org/api/errors.html

---

## 💡 Pro Tips

### **Tip 1: Use Prisma Studio for Quick Checks**
```powershell
npx prisma studio
```
Faster than opening pgAdmin4!

### **Tip 2: Watch Logs in Real-Time**
Server terminal shows all requests and errors in real-time while running.

### **Tip 3: Test Database Connection Without Code**
```powershell
psql -U postgres -d iis-db -h localhost -p 5432
```
If this works, your credentials are correct.

### **Tip 4: Generate Secure JWT Secret**
```powershell
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```
Copy output to `.env` as `JWT_SECRET`

### **Tip 5: Check Server is Running**
```powershell
curl http://localhost:3000/health
```
Or just open in browser.

---

**Remember:** The server is like a car - it needs regular maintenance, but once you understand it, it's easy to keep running! 🚗

**Next:** See `Server-Quick-Reference.md` for one-page cheat sheet.

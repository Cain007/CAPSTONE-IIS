# Server Documentation Index
**Complete Guide to Backend Server Management**

> **Created:** March 11, 2026  
> **Project:** Intelligent Inventory and Sales Forecasting System  
> **Company:** Eridanus Marketing Corporation

---

## 📚 Documentation Files

### **1. Server Setup Summary** 📦
**File:** `Server-Setup-Summary.md`

**What's Inside:**
- What we built in the server folder
- Database tables explained
- Technology stack overview
- Security features
- File structure
- How everything works together

**Read this when:**
- You want to understand what the server does
- Explaining the project to someone
- Refreshing your memory after a break
- Preparing for capstone defense

---

### **2. Server Maintenance Guide** 🔧
**File:** `Server-Maintenance-Guide.md`

**What's Inside:**
- How to start/stop the server
- Common commands cheat sheet
- Troubleshooting 10+ common issues
- Database maintenance tasks
- Backup and restore procedures
- Update dependencies guide

**Read this when:**
- Server won't start
- Getting errors
- Need to backup database
- Want to update packages
- Something broke and you need to fix it

---

### **3. Server Quick Reference** ⚡
**File:** `Server-Quick-Reference.md`

**What's Inside:**
- One-page cheat sheet
- Quick commands
- Login credentials
- API endpoints
- Important files
- Quick fixes

**Read this when:**
- You need something fast
- Can't remember a command
- Need credentials
- Quick troubleshooting

---

### **4. Database Management Guide** 🗄️
**File:** `Database-Management-Guide.md`

**What's Inside:**
- Tables explained in detail
- Understanding migrations
- How to make database changes
- Backup and restore methods
- Viewing and editing data
- Database cleanup
- Performance tips

**Read this when:**
- Need to add/change database fields
- Want to view data
- Create backups
- Understand migrations
- Clean old data

---

### **5. Important Reminders & Warnings** ⚠️
**File:** `Important-Reminders.md`

**What's Inside:**
- Critical security warnings
- Easy-to-forget details
- Backup reminders
- Maintenance checklists
- "Oh no!" moment solutions
- Pre-deployment checklist

**Read this when:**
- About to make major changes
- Before deployment
- You messed something up
- Need a checklist
- Want to avoid common mistakes

---

## 🚀 Quick Start Guide

**First Time Setup:** (Already Done ✅)
1. Installed PostgreSQL
2. Created `iis-db` database
3. Ran `npm install`
4. Ran `npx prisma migrate dev`
5. Ran `npm run seed`

**Daily Workflow:**
```powershell
# 1. Open terminal in VS Code
# 2. Navigate to server
cd B:\OAppAlt\student-faculty-app\server

# 3. Start server
npm run dev

# 4. Server runs at http://localhost:3000
# 5. Keep terminal open while working
# 6. Press Ctrl+C when done
```

---

## 📞 "I Need Help With..."

### **Starting the Server**
→ Read: `Server-Quick-Reference.md` (Quick Commands section)

### **Server Won't Start**
→ Read: `Server-Maintenance-Guide.md` (Troubleshooting section)

### **Database Error**
→ Read: `Server-Maintenance-Guide.md` (Problem 2)

### **Add New Database Field**
→ Read: `Database-Management-Guide.md` (How to Make Database Changes)

### **View Data in Database**
→ Read: `Database-Management-Guide.md` (Viewing and Editing Data)

### **Backup Database**
→ Read: `Database-Management-Guide.md` (Backup and Restore)

### **Forgot Password/Credentials**
→ Read: `Server Quick-Reference.md` (Login Credentials)

### **Understanding What We Built**
→ Read: `Server-Setup-Summary.md` (Full overview)

### **Before Making Big Changes**
→ Read: `Important-Reminders.md` (Warnings and checklists)

---

## 🎯 Reading Order for Learning

### **New to This Project?** Read in this order:

1. **Server-Setup-Summary.md** (30 min read)
   - Understand what we built
   - Learn technology stack
   - See how everything connects

2. **Server-Quick-Reference.md** (5 min read)
   - Learn essential commands
   - Bookmark this page

3. **Important-Reminders.md** (15 min read)
   - Critical warnings
   - Security best practices

4. **Server-Maintenance-Guide.md** (As needed)
   - Reference when problems occur

5. **Database-Management-Guide.md** (As needed)
   - When working with database

---

## 🏗️ Project Structure Overview

```
B:\OAppAlt\student-faculty-app\
├── client/                    # React frontend (port 5173)
│   └── src/
│       └── features/
│           └── auth/
│               └── login/
│                   └── authentication-page.tsx
│
├── server/                    # Express backend (port 3000)
│   ├── src/
│   │   ├── config/
│   │   │   └── prisma.ts     # Database connection
│   │   └── server.ts         # Main server file
│   │
│   ├── prisma/
│   │   ├── schema.prisma     # Database blueprint
│   │   ├── seed.ts           # Create owner account
│   │   └── migrations/       # Change history
│   │
│   └── .env                  # Secrets (passwords, etc.)
│
└── Documentation/             # You are here! 📍
    ├── Server-Setup-Summary.md
    ├── Server-Maintenance-Guide.md
    ├── Server-Quick-Reference.md
    ├── Database-Management-Guide.md
    ├── Important-Reminders.md
    └── Server-Documentation-Index.md  ← This file
```

---

## 🔐 Critical Information

### **Database Credentials:**
- **Server Name:** capstone-database (in pgAdmin4)
- **Database:** iis-db
- **Username:** postgres
- **Password:** trigun23
- **Port:** 5432

### **Default Login:**
- **Email:** owner@eridanus.com
- **Password:** Admin@123 ⚠️ Change this!
- **Role:** owner

### **Server URLs:**
- **API Base:** http://localhost:3000
- **Health Check:** http://localhost:3000/health
- **Test Database:** http://localhost:3000/api/test-db
- **Prisma Studio:** http://localhost:5555 (when running)

---

## 📊 Current Status

**✅ Completed:**
- PostgreSQL installed and configured
- Database `iis-db` created
- 3 tables created (users, login_history, password_reset_tokens)
- Owner account seeded
- Server connected to database
- Test endpoints working

**🔄 In Progress:**
- Authentication endpoints (login, register)
- Frontend integration
- JWT token implementation
- Password change functionality

**⏳ Coming Next:**
- User management (create admin/staff accounts)
- Role-based access control
- Dashboard pages
- Inventory management
- Sales forecasting

---

## 🎓 Learning Resources

### **Official Documentation:**
- **Prisma:** https://www.prisma.io/docs
- **Express:** https://expressjs.com
- **PostgreSQL:** https://www.postgresql.org/docs
- **TypeScript:** https://www.typescriptlang.org/docs

### **Video Tutorials:**
- **Prisma Crash Course:** https://www.youtube.com/results?search_query=prisma+crash+course
- **Express + TypeScript:** https://www.youtube.com/results?search_query=express+typescript+tutorial
- **PostgreSQL Basics:** https://www.youtube.com/results?search_query=postgresql+tutorial

---

## 💡 Pro Tips

1. **Bookmark this index page** - It's your navigation hub
2. **Print Server-Quick-Reference.md** - Keep it at your desk
3. **Read Important-Reminders.md** - Before making changes
4. **Use Prisma Studio** - Fastest way to view data
5. **Keep two terminals open** - One for server, one for commands

---

## 🆘 Emergency Contacts

### **Server Won't Start:**
1. Check `Server-Maintenance-Guide.md` → Troubleshooting
2. Check if PostgreSQL service is running
3. Check `.env` file for correct credentials

### **Database Issues:**
1. Check `Database-Management-Guide.md`
2. Verify credentials in pgAdmin4
3. Check if database `iis-db` exists

### **Lost/Forgot Something:**
1. Check `Server-Quick-Reference.md` first
2. Search this index for topic
3. Check specific guide

---

## 📝 Maintenance Schedule

### **Daily (During Development):**
- [ ] Start server: `npm run dev`
- [ ] Check terminal for errors
- [ ] Test endpoints in browser

### **Weekly:**
- [ ] Check for dependency updates: `npm outdated`
- [ ] Review login_history table
- [ ] Backup database (in production)

### **Monthly:**
- [ ] Update dependencies: `npm update`
- [ ] Clean old login_history records
- [ ] Review and improve code

### **Before Deployment:**
- [ ] Read `Important-Reminders.md` checklist
- [ ] Backup database
- [ ] Test all endpoints
- [ ] Update production .env
- [ ] Deploy!

---

## 🎯 Success Criteria

**You understand the server when you can:**
- ✅ Start and stop the server without help
- ✅ Explain what each technology does (Express, Prisma, PostgreSQL)
- ✅ View data in the database
- ✅ Fix common errors yourself
- ✅ Backup and restore the database
- ✅ Explain the authentication flow

**Not there yet?** Read `Server-Setup-Summary.md` again!

---

## 🎉 Congratulations!

You now have complete documentation for your server!

**What you can do:**
- Understand how your backend works
- Troubleshoot issues independently
- Maintain and update the server
- Explain the system to others
- Deploy with confidence

---

## 📞 Need More Help?

1. **Search this documentation** - Use Ctrl+F in files
2. **Check official docs** - Links provided above
3. **Google the error message** - Usually finds solutions
4. **Ask ChatGPT/Copilot** - Describe your issue with context

---

**Remember:** Documentation is a living document. Update it when:
- You find better solutions
- You add new features
- You discover new issues
- You learn helpful tips

**Keep learning, keep building! 🚀**

---

*Last Updated: March 11, 2026*  
*Author: Your Setup Assistant*  
*Project: Eridanus Marketing Corporation - IIS*

# Server Quick Reference
**One-Page Cheat Sheet**

---

## ⚡ Quick Commands

```powershell
# Navigate to server
cd B:\OAppAlt\student-faculty-app\server

# Start server (development)
npm run dev

# Stop server
Ctrl + C

# View database data
npx prisma studio

# Restart database
npx prisma migrate reset
```

---

## 🔑 Login Credentials

**Default Owner Account:**
- Email: `owner@eridanus.com`
- Password: `Admin@123`
- Role: `owner`

**Database:**
- Name: `iis-db`
- Username: `postgres`
- Password: `trigun23`
- Port: `5432`

---

## 🌐 API Endpoints

| URL | Purpose |
|-----|---------|
| http://localhost:3000 | API info |
| http://localhost:3000/health | Server health check |
| http://localhost:3000/api/test-db | Database test |

---

## 📁 Important Files

| File | Purpose | Safe to Edit? |
|------|---------|---------------|
| `.env` | Secrets & config | ✅ Yes (but don't commit) |
| `prisma/schema.prisma` | Database structure | ✅ Yes (then run migrate) |
| `src/server.ts` | Main server code | ✅ Yes |
| `package.json` | Dependencies | ⚠️ Careful |
| `prisma/migrations/` | Database history | ❌ Don't touch |

---

## 🆘 Quick Fixes

**Server won't start?**
```powershell
# Kill port 3000
netstat -ano | findstr :3000
taskkill /PID [number] /F
```

**Database error?**
```powershell
# Check PostgreSQL service
services.msc
# Find "postgresql-x64-15" → Start
```

**After pulling code?**
```powershell
npm install
npx prisma generate
npm run dev
```

---

## 📊 Database Tables

| Table | Contains |
|-------|----------|
| `users` | All user accounts |
| `login_history` | Login attempts (audit) |
| `password_reset_tokens` | Password reset links |

---

## 🔒 Security Notes

- `.env` is in `.gitignore` ✅
- Passwords are hashed with bcrypt ✅
- JWT tokens expire in 2 hours ✅
- Account locks after 5 failed logins ✅

---

## 📞 Need Help?

1. Check `Server-Maintenance-Guide.md`
2. Check `Server-Setup-Summary.md`
3. Search error on Google
4. https://www.prisma.io/docs

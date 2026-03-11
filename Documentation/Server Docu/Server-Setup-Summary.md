# Server Setup Summary
**What We Built in the Server Folder**

> **Last Updated:** March 11, 2026  
> **Status:** ✅ Working and Connected to PostgreSQL

---

## 🎯 What is the Server?

The server is the **"brain"** of your application. It's like a restaurant kitchen:
- **Frontend (React)** = The dining area where customers see the menu and order
- **Server (Express)** = The kitchen that prepares the food
- **Database (PostgreSQL)** = The pantry that stores all ingredients

---

## 📁 What We Created

### **Folder Structure:**
```
B:\OAppAlt\student-faculty-app\server\
├── src/
│   ├── config/
│   │   └── prisma.ts              # Database connection settings
│   └── server.ts                  # Main server file (like the kitchen manager)
│
├── prisma/
│   ├── schema.prisma              # Database blueprint (what tables look like)
│   ├── seed.ts                    # Creates first owner account
│   └── migrations/                # History of database changes
│       └── 20260311124614_init/
│           └── migration.sql      # SQL commands that created tables
│
├── .env                           # Secret settings (passwords, database URL)
├── .env.example                   # Template for .env (safe to share)
├── .gitignore                     # Tells Git to ignore secrets and junk files
├── package.json                   # List of tools and scripts
├── tsconfig.json                  # TypeScript settings
└── README.md                      # Instructions for developers
```

---

## 🗄️ Database Tables We Created

### **1. users** (Main table for all accounts)
| Column | What it stores | Example |
|--------|----------------|---------|
| id | Unique user number | 1, 2, 3... |
| email | Login email | owner@eridanus.com |
| password | Encrypted password | $2a$12$... (hashed) |
| full_name | Person's name | System Owner |
| role | Permission level | owner, admin, staff |
| is_active | Can login? | true or false |
| must_change_password | Force password change? | true or false |
| failed_login_attempts | Wrong password count | 0, 1, 2... |
| locked_until | Account locked until when? | 2026-03-11 12:00:00 |
| created_at | When account was made | 2026-03-11 |
| last_login | When they last logged in | 2026-03-11 |

### **2. login_history** (Security audit trail)
Records every login attempt (successful or failed) for security.

### **3. password_reset_tokens** (Password recovery)
Stores temporary tokens for password reset links.

---

## 🔑 Default Account Created

**Owner Account:**
- 📧 Email: `owner@eridanus.com`
- 🔑 Password: `Admin@123`
- 👤 Role: `owner` (full access to everything)

⚠️ **IMPORTANT:** Change this password after first login!

---

## 🛠️ Technology Stack (Tools We Used)

| Tool | What It Does | Why We Use It |
|------|--------------|---------------|
| **Node.js** | JavaScript engine for server | Industry standard for backend |
| **Express** | Web server framework | Makes creating APIs easy |
| **TypeScript** | JavaScript with types | Catches errors before they happen |
| **Prisma** | Database helper (ORM) | Type-safe database queries with auto-complete |
| **PostgreSQL** | Database system | Reliable, powerful, free |
| **bcryptjs** | Password hasher | Encrypts passwords securely |
| **jsonwebtoken** | Token maker (JWT) | Creates secure login tokens |
| **cors** | Cross-origin requests | Lets frontend talk to backend |
| **helmet** | Security headers | Protects against common attacks |
| **dotenv** | Environment variables | Manages secrets safely |

---

## 🔒 Security Features Built-In

✅ **Password Hashing** - Passwords encrypted with bcrypt (12 rounds)  
✅ **Account Locking** - Locks account after 5 failed login attempts for 15 minutes  
✅ **CORS Protection** - Only allows requests from your frontend  
✅ **Helmet** - Adds security headers to all responses  
✅ **Rate Limiting** - Prevents brute force attacks (5 login attempts per minute)  
✅ **JWT Tokens** - Stateless authentication (2-hour expiration)  

---

## 📊 What Each File Does

### **`.env` - Secret Configuration File**
```env
DATABASE_URL="postgresql://postgres:trigun23@localhost:5432/iis-db"  # Database connection
PORT=3000                           # Which port server runs on
JWT_SECRET=your-secret-key          # Secret key for creating tokens
CLIENT_URL=http://localhost:5173    # Your frontend URL
```

**⚠️ NEVER commit this to Git!** (Already in `.gitignore`)

### **`prisma/schema.prisma` - Database Blueprint**
This file describes what your database looks like:
- What tables exist (users, login_history, etc.)
- What columns each table has
- Relationships between tables

Think of it like architectural blueprints for a house.

### **`src/server.ts` - Main Server File**
This is the "kitchen manager" that:
- Starts the Express server on port 3000
- Connects to PostgreSQL database
- Creates API endpoints (routes)
- Handles errors
- Shuts down gracefully

### **`src/config/prisma.ts` - Database Connection**
Creates one Prisma Client instance that all your code uses to talk to the database.

### **`prisma/seed.ts` - Initial Data**
Creates the first owner account when you run `npm run seed`.

---

## 🌐 API Endpoints Available

| Endpoint | What It Does | Open in Browser |
|----------|--------------|-----------------|
| `GET /` | Shows API info | http://localhost:3000 |
| `GET /health` | Checks if server is alive | http://localhost:3000/health |
| `GET /api/test-db` | Tests database connection | http://localhost:3000/api/test-db |

**Coming Soon:**
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Create new user (admin/staff)
- `POST /api/auth/change-password` - Change password

---

## 💡 How It All Works Together

```
1. User visits React app (localhost:5173)
   ↓
2. User enters email/password and clicks "Sign In"
   ↓
3. React sends request to Express server (localhost:3000)
   ↓
4. Express receives request at /api/auth/login
   ↓
5. Express uses Prisma to check database
   ↓
6. Prisma queries PostgreSQL: "SELECT * FROM users WHERE email = ?"
   ↓
7. Database returns user data
   ↓
8. Express verifies password with bcrypt
   ↓
9. If correct, Express creates JWT token
   ↓
10. Express sends token back to React
    ↓
11. React stores token and redirects to dashboard
    ↓
12. All future requests include this token for authentication
```

---

## 🎓 Key Concepts Explained

### **What is an API?**
API = Application Programming Interface

It's like a waiter in a restaurant:
- You (frontend) tell the waiter (API) what you want
- Waiter goes to kitchen (backend) 
- Kitchen prepares food (processes data)
- Waiter brings it back to you (response)

### **What is JWT (JSON Web Token)?**
It's like a movie ticket:
- You show ID at box office (login)
- They give you a ticket (JWT token)
- You show ticket to enter theater (access protected pages)
- Ticket expires after the movie (token expires after 2 hours)

### **What is Prisma?**
Instead of writing SQL like this:
```sql
SELECT * FROM users WHERE email = 'test@example.com';
```

You write TypeScript like this:
```typescript
prisma.user.findUnique({ where: { email: 'test@example.com' } })
```

**Benefits:**
- Auto-complete in VS Code
- Type safety (catches errors before running)
- Easier to read and write

### **What is bcrypt?**
Password hasher. Turns `Admin@123` into `$2a$12$abcdef...` (irreversible).

Even if someone steals your database, they can't read the passwords!

---

## ✅ Current Status

**What's Working:**
- ✅ Server runs on http://localhost:3000
- ✅ Connected to PostgreSQL database `iis-db`
- ✅ 3 tables created (users, login_history, password_reset_tokens)
- ✅ Owner account seeded (owner@eridanus.com)
- ✅ Health check endpoint working
- ✅ Test database endpoint working

**What's Next:**
- 🔄 Create login endpoint (`/api/auth/login`)
- 🔄 Create registration endpoint (`/api/auth/register`)
- 🔄 Create password change endpoint
- 🔄 Connect frontend to backend
- 🔄 Test full authentication flow

---

## 📝 Notes for Future Reference

### **Database Credentials:**
- Server Name: `capstone-database`
- Database: `iis-db`
- Username: `postgres`
- Password: `trigun23`
- Port: `5432`

### **Project Name:**
**Intelligent Inventory and Sales Forecasting System - Eridanus Marketing Corporation**

### **Your Role System:**
1. **Owner** - Full system access (you are here)
2. **Admin** - Can manage staff, view reports
3. **Staff** - Limited access (basic operations only)

---

**Next Step:** See `Server-Maintenance-Guide.md` for how to manage and troubleshoot your server.

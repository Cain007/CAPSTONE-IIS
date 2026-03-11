# Authentication System Requirements
**What You Need to Build - Checklist Format**

---

## 1. Functional Requirements (What It Must Do)

### Core Authentication Features

#### ✅ User Login
- [ ] Login page with email and password fields
- [ ] "Remember me" checkbox (optional)
- [ ] "Forgot password" link
- [ ] Show/hide password toggle
- [ ] Login button disabled until form is valid
- [ ] Loading state while checking credentials
- [ ] Error messages for invalid credentials
- [ ] Redirect to appropriate dashboard based on role

#### ✅ User Registration (Admin function)
- [ ] Only Owner can create Admin accounts
- [ ] Only Owner/Admin can create Staff accounts
- [ ] Registration form fields:
  - [ ] Full name
  - [ ] Email address
  - [ ] Role selection (dropdown)
  - [ ] Auto-generate temporary password
  - [ ] Send welcome email with credentials
- [ ] Email validation (no duplicates)
- [ ] Reject temporary/disposable emails

#### ✅ Password Management
- [ ] Initial password change on first login (mandatory)
- [ ] Password requirements:
  - [ ] Minimum 8 characters
  - [ ] At least 1 uppercase letter
  - [ ] At least 1 lowercase letter
  - [ ] At least 1 number
  - [ ] At least 1 special character
- [ ] Password strength indicator (Weak/Medium/Strong)
- [ ] Confirm password field (must match)
- [ ] "Forgot Password" flow:
  - [ ] Enter email
  - [ ] Send reset link to email
  - [ ] Link expires in 1 hour
  - [ ] Create new password

#### ✅ Session Management
- [ ] Session expires after 2 hours of inactivity
- [ ] Warning popup 5 minutes before expiration
- [ ] "Extend session" option
- [ ] Logout button on all pages
- [ ] Auto-logout on browser close (optional)
- [ ] Remember device for 30 days (if "Remember me" checked)

#### ✅ Role-Based Access Control (RBAC)
- [ ] Redirect users to role-specific dashboards
- [ ] Hide/show navigation items based on role
- [ ] Disable buttons for unauthorized actions
- [ ] API endpoints check user role before executing
- [ ] Error message if user tries to access forbidden page

#### ✅ Account Management
- [ ] View user profile
- [ ] Edit profile information:
  - [ ] Full name
  - [ ] Contact number
  - [ ] Profile picture (optional)
- [ ] Change password (requires current password)
- [ ] View login history (last 10 logins)
- [ ] Active sessions list (which devices logged in)
- [ ] Option to logout all other sessions

---

## 2. Non-Functional Requirements (How It Should Work)

### Performance
- [ ] Login response time < 2 seconds
- [ ] Page load after login < 3 seconds
- [ ] Token validation < 500ms
- [ ] Support at least 50 concurrent users

### Security
- [ ] Passwords hashed using bcrypt (12 rounds)
- [ ] JWT tokens for session management
- [ ] HTTPS only (no HTTP access)
- [ ] Prevent SQL injection
- [ ] Prevent XSS attacks
- [ ] CORS properly configured
- [ ] Rate limiting (max 5 login attempts per minute)
- [ ] Lock account after 5 failed attempts (15-minute cooldown)
- [ ] Tokens stored securely (httpOnly cookies or localStorage)
- [ ] Sensitive data never logged to console in production

### Usability
- [ ] Mobile-responsive design
- [ ] Clear error messages (no technical jargon)
- [ ] Keyboard navigation support
- [ ] Loading indicators for all async operations
- [ ] Auto-focus on email field when page loads
- [ ] Form fields remember values on error (except password)

### Reliability
- [ ] 99% uptime target
- [ ] Graceful error handling (never crash the app)
- [ ] Automatic retry for failed network requests (3 attempts)
- [ ] Offline detection and notification
- [ ] Database connection pooling

### Maintainability
- [ ] Code follows clean architecture principles
- [ ] Functions are small and single-purpose
- [ ] Comments for complex logic
- [ ] Environment variables for configuration
- [ ] Separate files for routes, controllers, models
- [ ] TypeScript for type safety

---

## 3. Technical Requirements

### Frontend (React + TypeScript)

#### Dependencies Needed:
```json
{
  "react": "^18.x",
  "react-router-dom": "^6.x",
  "axios": "^1.x",
  "jwt-decode": "^3.x",
  "react-hook-form": "^7.x",
  "zod": "^3.x"
}
```

#### Files to Create:
```
client/src/
├── components/
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── RoleBasedRoute.tsx
│   └── common/
│       ├── Input.tsx
│       ├── Button.tsx
│       └── ErrorMessage.tsx
├── pages/
│   ├── LoginPage.tsx
│   ├── ForgotPasswordPage.tsx
│   ├── ResetPasswordPage.tsx
│   ├── OwnerDashboard.tsx
│   ├── AdminDashboard.tsx
│   └── StaffDashboard.tsx
├── services/
│   ├── authService.ts
│   └── api.ts
├── hooks/
│   ├── useAuth.tsx
│   └── useRole.tsx
├── contexts/
│   └── AuthContext.tsx
└── utils/
    ├── tokenManager.ts
    └── validators.ts
```

---

### Backend (Node.js + Express + SQLite/PostgreSQL)

#### Dependencies Needed:
```json
{
  "express": "^4.x",
  "bcryptjs": "^2.x",
  "jsonwebtoken": "^9.x",
  "cors": "^2.x",
  "dotenv": "^16.x",
  "express-validator": "^7.x",
  "express-rate-limit": "^6.x",
  "helmet": "^7.x",
  "@prisma/client": "^5.x",
  "prisma": "^5.x" // dev dependency
}
```

#### Files to Create:
```
server/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Initial data (owner account)
├── src/
│   ├── config/
│   │   └── jwt.ts
│   ├── controllers/
│   │   ├── authController.ts
│   │   └── userController.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── role.ts
│   │   └── validation.ts
│   ├── routes/
│   │   ├── authRoutes.ts
│   │   └── userRoutes.ts
│   ├── utils/
│   │   ├── password.ts
│   │   ├── jwt.ts
│   │   └── email.ts
│   └── server.ts
├── .env
├── package.json
└── tsconfig.json
```

**Note:** With Prisma, models are auto-generated from `schema.prisma`, so no need for manual model files.

---

## 4. Database Requirements (Prisma + PostgreSQL)

### Prisma Schema File

Create file: `server/prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id                   Int       @id @default(autoincrement())
  email                String    @unique
  password             String
  fullName             String    @map("full_name")
  role                 Role
  isActive             Boolean   @default(true) @map("is_active")
  mustChangePassword   Boolean   @default(true) @map("must_change_password")
  failedLoginAttempts  Int       @default(0) @map("failed_login_attempts")
  lockedUntil          DateTime? @map("locked_until")
  createdAt            DateTime  @default(now()) @map("created_at")
  createdBy            Int?      @map("created_by")
  updatedAt            DateTime  @updatedAt @map("updated_at")
  lastLogin            DateTime? @map("last_login")
  
  loginHistory         LoginHistory[]
  passwordResetTokens  PasswordResetToken[]
  
  @@map("users")
}

model LoginHistory {
  id             Int       @id @default(autoincrement())
  userId         Int?      @map("user_id")
  email          String
  success        Boolean
  ipAddress      String?   @map("ip_address")
  userAgent      String?   @map("user_agent")
  failureReason  String?   @map("failure_reason")
  createdAt      DateTime  @default(now()) @map("created_at")
  
  user           User?     @relation(fields: [userId], references: [id])
  
  @@map("login_history")
}

model PasswordResetToken {
  id        Int      @id @default(autoincrement())
  userId    Int      @map("user_id")
  token     String   @unique
  expiresAt DateTime @map("expires_at")
  used      Boolean  @default(false)
  createdAt DateTime @default(now()) @map("created_at")
  
  user      User     @relation(fields: [userId], references: [id])
  
  @@map("password_reset_tokens")
}

enum Role {
  owner
  admin
  staff
}
```

### Prisma Commands

```bash
# Initialize Prisma
npx prisma init --datasource-provider postgresql

# Create and apply migrations
npx prisma migrate dev --name init

# Generate Prisma Client (auto-generates TypeScript types)
npx prisma generate

# View database in browser
npx prisma studio

# Seed database with initial owner account
npx prisma db seed
```

---

## 5. API Endpoints Required

### Authentication Endpoints

```
POST   /api/auth/login
       Body: { email, password }
       Response: { success, token, user: { id, email, role, full_name } }

POST   /api/auth/logout
       Headers: { Authorization: Bearer <token> }
       Response: { success, message }

POST   /api/auth/verify-token
       Headers: { Authorization: Bearer <token> }
       Response: { valid, user }

POST   /api/auth/refresh-token
       Headers: { Authorization: Bearer <token> }
       Response: { token }

POST   /api/auth/forgot-password
       Body: { email }
       Response: { success, message }

POST   /api/auth/reset-password
       Body: { token, newPassword }
       Response: { success, message }

POST   /api/auth/change-password
       Headers: { Authorization: Bearer <token> }
       Body: { currentPassword, newPassword }
       Response: { success, message }
```

### User Management Endpoints

```
GET    /api/users
       Role: Owner, Admin
       Response: { users: [...] }

POST   /api/users
       Role: Owner (all roles), Admin (staff only)
       Body: { email, full_name, role }
       Response: { success, user, tempPassword }

GET    /api/users/:id
       Role: Owner, Admin (staff only), Self
       Response: { user }

PUT    /api/users/:id
       Role: Owner, Admin (staff only), Self (limited)
       Body: { full_name, ... }
       Response: { success, user }

DELETE /api/users/:id
       Role: Owner only
       Response: { success, message }

PATCH  /api/users/:id/deactivate
       Role: Owner, Admin (staff only)
       Response: { success, message }

GET    /api/users/:id/login-history
       Role: Owner, Self
       Response: { history: [...] }
```

---

## 6. Environment Variables (.env)

```bash
# Server
PORT=3000
NODE_ENV=development

# Database (PostgreSQL)
# Local Development:
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/eridanus_db"

# Production (example for Railway, Render, Supabase):
# DATABASE_URL="postgresql://user:pass@host:5432/dbname?sslmode=require"

# JWT
JWT_SECRET=your-super-secret-key-change-this
JWT_EXPIRATION=2h

# Email (for password reset)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=noreply@eridanus.com
EMAIL_PASSWORD=your-email-password
EMAIL_FROM=Eridanus System <noreply@eridanus.com>

# Security
BCRYPT_ROUNDS=12
MAX_LOGIN_ATTEMPTS=5
ACCOUNT_LOCK_DURATION=15 # minutes
RATE_LIMIT_WINDOW=1 # minute
RATE_LIMIT_MAX_REQUESTS=5

# Frontend URL (for CORS)
CLIENT_URL=http://localhost:5173
```

---

## 7. Testing Requirements

### Manual Testing Checklist:
- [ ] Can login with correct credentials
- [ ] Cannot login with wrong password
- [ ] Cannot login with non-existent email
- [ ] Account locks after 5 failed attempts
- [ ] Session expires after 2 hours
- [ ] Owner can access all pages
- [ ] Admin cannot access owner-only pages
- [ ] Staff cannot access admin pages
- [ ] Logout works correctly
- [ ] Forgot password email arrives
- [ ] Reset password link works
- [ ] Password must match requirements
- [ ] Cannot use temporary emails

### Automated Tests (Optional):
- [ ] Unit tests for password hashing
- [ ] Unit tests for token generation
- [ ] Integration tests for login endpoint
- [ ] Integration tests for role authorization
- [ ] E2E tests for complete login flow

---

## 8. Documentation Requirements

- [ ] API documentation (endpoints, request/response format)
- [ ] User manual (how to login, reset password)
- [ ] Admin manual (how to create users)
- [ ] Developer setup guide (how to run locally)
- [ ] Deployment guide (how to deploy to production)
- [ ] Security policy document
- [ ] Privacy policy (optional)

---

## 9. Deployment Requirements

- [ ] PostgreSQL database provisioned (Render, Railway, Supabase, or AWS RDS)
- [ ] Run Prisma migrations: `npx prisma migrate deploy`
- [ ] Prisma Client generated in build step
- [ ] Environment variables configured (including DATABASE_URL)
- [ ] HTTPS certificate installed
- [ ] Domain name configured
- [ ] Email service configured (SendGrid, Mailgun, etc.)
- [ ] Monitoring setup (error logging)
- [ ] Database backup strategy implemented
- [ ] Connection pooling configured (PgBouncer for production)
- [ ] Rollback plan documented

---

## Priority Levels (For Development)

### 🔴 CRITICAL (Must Have for MVP)
- Login/Logout
- Role-based access control
- Password hashing
- JWT token management
- User creation by Owner/Admin

### 🟡 IMPORTANT (Should Have)
- Forgot password
- Change password
- Session management
- Account locking
- Login history

### 🟢 NICE TO HAVE (Can Add Later)
- Remember me
- Profile pictures
- Email notifications
- Two-factor authentication
- Activity logs
- Advanced reporting

---

## Estimated Timeline (For Capstone)

```
Week 1-2: Setup & Database Design
  • Project structure
  • Database schema
  • Basic frontend layout

Week 3-4: Core Authentication
  • Login/logout
  • Password hashing
  • JWT implementation

Week 5-6: Role-Based Access
  • Route protection
  • Permission checks
  • Role-specific dashboards

Week 7: Advanced Features
  • Forgot password
  • Account management
  • Session handling

Week 8: Testing & Documentation
  • Bug fixes
  • Documentation
  • Deployment preparation
```

---

## Next: Implementation Guide
Ready to start building? Check `05-Implementation-Guide.md` for step-by-step instructions! 🚀

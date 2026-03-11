# Implementation Guide - Step by Step  
**How to Build Your Authentication System**

> **🔄 Updated for Prisma + PostgreSQL**  
> This guide now uses **Prisma ORM** with **PostgreSQL** instead of SQLite for better scalability, type safety, and production readiness.

---

## Technology Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Frontend** | React + TypeScript + Vite | Modern, fast, type-safe |
| **Backend** | Node.js + Express + TypeScript | Scalable, widely used |
| **Database** | PostgreSQL | Enterprise-grade, reliable |
| **ORM** | Prisma | Type-safe, auto-complete, migrations |
| **Authentication** | JWT + bcrypt | Stateless, secure |

---

## Phase 1: Project Setup (Day 1-2)

### Step 1.1: Initialize Backend

```bash
# Create server directory
mkdir server
cd server

# Initialize Node.js project with TypeScript
npm init -y

# Install dependencies
npm install express bcryptjs jsonwebtoken cors dotenv express-validator
npm install express-rate-limit helmet @prisma/client

# Install dev dependencies
npm install -D typescript tsx nodemon @types/express @types/node @types/bcryptjs @types/jsonwebtoken @types/cors
npm install -D prisma

# Initialize Prisma with PostgreSQL
npx prisma init --datasource-provider postgresql
```

### Step 1.2: Initialize Frontend

```bash
# Create React app with TypeScript
cd client
npm install

# Install additional dependencies
npm install react-router-dom axios jwt-decode
npm install react-hook-form zod @hookform/resolvers
```

### Step 1.3: Create .env File

```bash
# server/.env
PORT=3000
NODE_ENV=development

# PostgreSQL Database URL
# Local Development:
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/eridanus_db"

# Production (Railway, Render, Supabase):
# DATABASE_URL="postgresql://user:pass@host:5432/dbname?sslmode=require"

JWT_SECRET=change-this-to-random-string-in-production
JWT_EXPIRATION=2h
BCRYPT_ROUNDS=12
MAX_LOGIN_ATTEMPTS=5
CLIENT_URL=http://localhost:5173
```

**Generate a secure JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

**⚠️ Security Note:** Never commit `.env` to Git! Add to `.gitignore`

---

## Phase 2: Database Setup with Prisma (Day 3)

### Step 2.1: Install PostgreSQL

**Windows:**
1. Download from: https://www.postgresql.org/download/windows/
2. Install with default settings
3. Remember your postgres password

**Or use Docker:**
```bash
docker run --name eridanus-postgres -e POSTGRES_PASSWORD=yourpassword -p 5432:5432 -d postgres
```

**Create Database:**
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE eridanus_db;

# Exit
\q
```

### Step 2.2: Create Prisma Schema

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

### Step 2.3: Create Seed File (Initial Owner Account)

Create file: `server/prisma/seed.ts`

```typescript
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Hash password: Admin@123
  const hashedPassword = await bcrypt.hash('Admin@123', 12);
  
  // Create owner account
  const owner = await prisma.user.upsert({
    where: { email: 'owner@eridanus.com' },
    update: {},
    create: {
      email: 'owner@eridanus.com',
      password: hashedPassword,
      fullName: 'System Owner',
      role: 'owner',
      isActive: true,
      mustChangePassword: true,
    },
  });

  console.log('✅ Seed data created:', owner);
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

**Add to package.json:**
```json
{
  "prisma": {
    "seed": "tsx prisma/seed.ts"
  }
}
```

### Step 2.4: Run Migrations

```bash
# Create migration and apply to database
npx prisma migrate dev --name init

# Generate Prisma Client (auto-generates TypeScript types)
npx prisma generate

# Seed database with owner account
npx prisma db seed

# Open Prisma Studio to view data (optional)
npx prisma studio
```

---

## Phase 3: Backend Implementation (Day 4-7)

### Step 3.1: Create TypeScript Config

Create file: `server/tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

**Update package.json scripts:**
```json
{
  "scripts": {
    "dev": "nodemon --exec tsx src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

### Step 3.2: Password Utilities

Create file: `server/src/utils/password.ts`

```typescript
import bcrypt from 'bcryptjs';

export const hashPassword = async (password: string): Promise<string> => {
  const rounds = parseInt(process.env.BCRYPT_ROUNDS || '12');
  return await bcrypt.hash(password, rounds);
};

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  return await bcrypt.compare(password, hash);
};

export const generateRandomPassword = (): string => {
  const length = 12;
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
  let password = '';
  
  // Ensure at least one of each type
  password += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)];
  password += 'abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 26)];
  password += '0123456789'[Math.floor(Math.random() * 10)];
  password += '!@#$%^&*'[Math.floor(Math.random() * 8)];
  
  // Fill the rest
  for (let i = password.length; i < length; i++) {
    password += charset[Math.floor(Math.random() * charset.length)];
  }
  
  // Shuffle
  return password.split('').sort(() => Math.random() - 0.5).join('');
};
```

### Step 3.3: JWT Utilities

Create file: `server/src/utils/jwt.ts`

```typescript
import jwt from 'jsonwebtoken';

interface TokenPayload {
  userId: number;
  email: string;
  role: string;
}

export const generateToken = (payload: TokenPayload): string => {
  return jwt.sign(
    payload,
    process.env.JWT_SECRET!,
    { expiresIn: process.env.JWT_EXPIRATION || '2h' }
  );
};

export const verifyToken = (token: string): TokenPayload | null => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;
  } catch (error) {
    return null;
  }
};
```

### Step 3.4: Prisma Client Instance

Create file: `server/src/config/prisma.ts`

```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

export default prisma;
```

### Step 3.5: Authentication Middleware

Create file: `server/src/middleware/auth.ts`

```typescript
import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';

interface AuthRequest extends Request {
  user?: {
    userId: number;
    email: string;
    role: string;
  };
}

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  
  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'Access token required' 
    });
  }
  
  const decoded = verifyToken(token);
  
  if (!decoded) {
    return res.status(403).json({ 
      success: false, 
      message: 'Invalid or expired token' 
    });
  }
  
  req.user = decoded;
  next();
};

export const requireRole = (...allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Authentication required' 
      });
    }
    
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        message: 'Insufficient permissions' 
      });
    }
    
    next();
  };
};
```

### Step 3.6: Auth Controller with Prisma

Create file: `server/src/controllers/authController.ts`

```typescript
import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { comparePassword, hashPassword } from '../utils/password';
import { generateToken } from '../utils/jwt';

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    
    // 1. Find user
    const user = await prisma.user.findUnique({
      where: { email }
    });
    
    if (!user) {
      // Log failed attempt
      await prisma.loginHistory.create({
        data: {
          email,
          success: false,
          ipAddress: req.ip,
          failureReason: 'User not found'
        }
      });
      
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password' 
      });
    }
    
    // 2. Check if account is locked
    if (user.lockedUntil && new Date(user.lockedUntil) > new Date()) {
      return res.status(403).json({ 
        success: false, 
        message: 'Account is temporarily locked. Please try again later.' 
      });
    }
    
    // 3. Check if account is active
    if (!user.isActive) {
      return res.status(403).json({ 
        success: false, 
        message: 'Account has been deactivated. Contact administrator.' 
      });
    }
    
    // 4. Verify password
    const passwordValid = await comparePassword(password, user.password);
    
    if (!passwordValid) {
      // Increment failed attempts
      const failedAttempts = user.failedLoginAttempts + 1;
      const maxAttempts = parseInt(process.env.MAX_LOGIN_ATTEMPTS || '5');
      
      let lockedUntil = null;
      if (failedAttempts >= maxAttempts) {
        // Lock account for 15 minutes
        lockedUntil = new Date(Date.now() + 15 * 60 * 1000);
      }
      
      await prisma.user.update({
        where: { id: user.id },
        data: {
          failedLoginAttempts: failedAttempts,
          lockedUntil
        }
      });
      
      // Log failed attempt
      await prisma.loginHistory.create({
        data: {
          userId: user.id,
          email,
          success: false,
          ipAddress: req.ip,
          failureReason: 'Invalid password'
        }
      });
      
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password',
        attemptsRemaining: maxAttempts - failedAttempts
      });
    }
    
    // 5. Success! Reset failed attempts and update last login
    await prisma.user.update({
      where: { id: user.id },
      data: {
        failedLoginAttempts: 0,
        lockedUntil: null,
        lastLogin: new Date()
      }
    });
    
    // Log successful login
    await prisma.loginHistory.create({
      data: {
        userId: user.id,
        email,
        success: true,
        ipAddress: req.ip
      }
    });
    
    // 6. Generate token
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role
    });
    
    // 7. Send response (don't send password!)
    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        mustChangePassword: user.mustChangePassword
      }
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error during login' 
    });
  }
};

export const changePassword = async (req: Request & { user?: any }, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user?.userId;
    
    // 1. Get user
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }
    
    // 2. Verify current password
    const passwordValid = await comparePassword(currentPassword, user.password);
    
    if (!passwordValid) {
      return res.status(401).json({ 
        success: false, 
        message: 'Current password is incorrect' 
      });
    }
    
    // 3. Hash new password
    const hashedPassword = await hashPassword(newPassword);
    
    // 4. Update password
    await prisma.user.update({
      where: { id: userId },
      data: {
        password: hashedPassword,
        mustChangePassword: false
      }
    });
    
    res.json({ 
      success: true, 
      message: 'Password changed successfully' 
    });
    
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};
};
```

### Step 3.7: Auth Routes

Create file: `server/src/routes/authRoutes.ts`

```typescript
import express from 'express';
import { login, changePassword } from '../controllers/authController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Public routes
router.post('/login', login);

// Protected routes
router.post('/change-password', authenticateToken, changePassword);

export default router;
```

### Step 3.8: Main Server File

Create file: `server/src/server.ts`

```typescript
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import prisma from './config/prisma';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors({ 
  origin: process.env.CLIENT_URL,
  credentials: true 
}));

// Rate limiting for login endpoint
const loginLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 5, // 5 requests per minute
  message: 'Too many login attempts, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/auth/login', loginLimiter);

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: 'connected'
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

// Error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({ 
    success: false, 
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong!' 
  });
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV}`);
  console.log(`🔗 API: http://localhost:${PORT}/api`);
});
```
```

---

## Phase 4: Frontend Implementation (Day 8-12)

### Step 4.1: Auth Context

Create file: `client/src/contexts/AuthContext.tsx`

```typescript
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface User {
  id: number;
  email: string;
  fullName: string;
  role: 'owner' | 'admin' | 'staff';
  mustChangePassword: boolean;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Check for existing token on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('authToken');
    const storedUser = localStorage.getItem('user');
    
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post('http://localhost:3000/api/auth/login', {
        email,
        password
      });

      const { token, user } = response.data;

      // Store in state and localStorage
      setToken(token);
      setUser(user);
      localStorage.setItem('authToken', token);
      localStorage.setItem('user', JSON.stringify(user));

      // Redirect based on role
      if (user.mustChangePassword) {
        navigate('/change-password');
      } else {
        navigate(`/${user.role}-dashboard`);
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated: !!token,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

### Step 4.2: Protected Route Component

Create file: `client/src/components/auth/ProtectedRoute.tsx`

```typescript
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  allowedRoles 
}) => {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};
```

### Step 4.3: Update Main App

Update file: `client/src/App.tsx`

```typescript
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import AuthenticationPage from './login/authentication-page';

// Import your dashboards
import OwnerDashboard from './pages/OwnerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import StaffDashboard from './pages/StaffDashboard';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<AuthenticationPage />} />
          
          <Route
            path="/owner-dashboard"
            element={
              <ProtectedRoute allowedRoles={['owner']}>
                <OwnerDashboard />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/staff-dashboard"
            element={
              <ProtectedRoute allowedRoles={['staff']}>
                <StaffDashboard />
              </ProtectedRoute>
            }
          />
          
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
```

### Step 4.4: Update Authentication Page

Update your existing `authentication-page.tsx` to use the AuthContext:

```typescript
// Add to imports
import { useAuth } from '../../contexts/AuthContext';

// Inside component
const { login } = useAuth();
const [isLoading, setIsLoading] = useState(false);
const [errorMessage, setErrorMessage] = useState('');

// Update handleSubmit
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  if (validateForm()) {
    setIsLoading(true);
    setErrorMessage('');
    
    try {
      await login(formData.email, formData.password);
      // Redirect handled by AuthContext
    } catch (error: any) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }
};
```

---

## Phase 5: Testing & Debugging (Day 13-14)

### Testing Checklist:

1. **Test Login Flow**
   - [ ] Login with correct credentials
   - [ ] Login with wrong password
   - [ ] Login with non-existent email
   - [ ] Check account locking after 5 failures

2. **Test Role-Based Access**
   - [ ] Owner can access all pages
   - [ ] Admin redirected from owner pages
   - [ ] Staff redirected from admin pages

3. **Test Session Management**
   - [ ] Token expires after 2 hours
   - [ ] Logout works correctly
   - [ ] Refresh page maintains session

4. **Test Security**
   - [ ] Passwords are hashed in database
   - [ ] Cannot access API without token
   - [ ] Cannot fake a token

---

## Common Issues & Solutions

### Issue 1: CORS Error
```
Solution: Make sure CLIENT_URL in .env matches your React dev server
```

### Issue 2: Database Locked Error
```sql
Solution: Close all database connections
db.close();
```

### Issue 3: Token Expired Immediately
```
Solution: Check JWT_EXPIRATION format in .env (should be '2h' not '2')
```

### Issue 4: Password Hashing Takes Too Long
```
Solution: Reduce BCRYPT_ROUNDS from 12 to 10 for development
```

---

## Next: Security Best Practices
See `06-Security-Best-Practices.md` for how to keep everything secure! 🔒

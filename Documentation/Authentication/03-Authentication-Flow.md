# Authentication Flow Explained
**How Login Actually Works - Step by Step**

---

## The Big Picture (Simple Version)

```
You → Enter email & password → System checks → Correct? → You're in! 🎉
                                              ↓
                                           Wrong? → Try again ❌
```

---

## Detailed Authentication Flow

### Step 1: User Opens the App
```
┌─────────────────────────────┐
│  ERIDANUS MARKETING CORP    │
│                             │
│  [Email: ____________]      │
│  [Password: ________]       │
│                             │
│  [ Sign In ]                │
└─────────────────────────────┘
```

**What happens:**
- User sees a login page
- Types their email and password
- Clicks "Sign In"

---

### Step 2: Frontend Validation (First Check)
```javascript
// Your React code checks FIRST (before sending to server)

✅ Is email field empty? 
   → If yes: Show "Email is required"
   
✅ Is email format valid? (has @ and .)
   → If no: Show "Invalid email"
   
✅ Is it a temporary email?
   → If yes: Show "Use a valid email"
   
✅ Is password field empty?
   → If yes: Show "Password is required"
   
✅ Is password at least 6 characters?
   → If no: Show "Password too short"
```

**Why check here first?**  
Saves time! No need to ask the server if email is obviously wrong.

---

### Step 3: Send to Server (Backend)
```
Frontend (React)  →→→  Backend (Server)
                   
{ email: "admin@eridanus.com",
  password: "secure123" }
```

**What's sent:**
- Email address
- Password (will be encrypted in real app)

**What's NOT sent:**
- Your role (server will figure that out)
- Session info (server creates this)

---

### Step 4: Server Checks Database
```sql
Server asks database:
"Hey, do we have a user with email 'admin@eridanus.com'?"

Database searches:
┌────┬──────────────────────┬──────────┬─────────────┬────────┐
│ id │ email                │ password │ full_name   │ role   │
├────┼──────────────────────┼──────────┼─────────────┼────────┤
│ 1  │ owner@eridanus.com   │ hash1... │ Maria       │ owner  │
│ 2  │ admin@eridanus.com   │ hash2... │ Juan        │ admin  │ ← Found!
│ 3  │ staff@eridanus.com   │ hash3... │ Pedro       │ staff  │
└────┴──────────────────────┴──────────┴─────────────┴────────┘

✅ User exists!
```

---

### Step 5: Password Verification

**IMPORTANT:** Passwords are NEVER stored as plain text!

```
User types: "secure123"
                ↓
System converts to: "$2a$10$Xf3kp..." (hashed)
                ↓
Compare with database: "$2a$10$Xf3kp..." (stored hash)
                ↓
Match? ✅ Password correct!
```

**What is hashing?**
- One-way encryption
- "secure123" always becomes the same hash
- Cannot reverse the hash back to "secure123"
- Even admins can't see your real password

---

### Step 6: Create Session Token

If password matches:

```
Server generates a TOKEN (like a digital key):

{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": 2,
  "email": "admin@eridanus.com",
  "role": "admin",
  "full_name": "Juan Dela Cruz",
  "expiresIn": "2 hours"
}
```

**Think of the token as:**
- A concert wristband 🎫
- Shows you paid (authenticated)
- Valid for the whole event (session)
- Expires when concert ends (logout or timeout)

---

### Step 7: Send Response Back
```
Server →→→ Frontend (React)

Response: {
  "success": true,
  "token": "eyJhbGc...",
  "user": {
    "id": 2,
    "email": "admin@eridanus.com",
    "role": "admin",
    "full_name": "Juan Dela Cruz"
  }
}
```

---

### Step 8: Store Token (Frontend)
```javascript
// React saves the token
localStorage.setItem('authToken', token);
localStorage.setItem('userRole', 'admin');

// Now every request includes this token
Headers: {
  'Authorization': 'Bearer eyJhbGc...'
}
```

**Why store it?**
- Don't need to login again for each page
- System remembers you for 2 hours (or whatever time you set)
- When you refresh page, still logged in

---

### Step 9: Redirect Based on Role
```javascript
if (role === 'owner') {
  → Send to: Owner Dashboard (full access)
  → Shows: All data, all controls
}

else if (role === 'admin') {
  → Send to: Admin Dashboard (limited)
  → Shows: Operational controls, no financials
}

else if (role === 'staff') {
  → Send to: Staff Dashboard (basic)
  → Shows: Daily tasks only
}
```

---

## Complete Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│ USER ACTION                                                 │
└───────────────┬─────────────────────────────────────────────┘
                ↓
        [Enter Email & Password]
                ↓
┌───────────────────────────────────────────────────────────┐
│ FRONTEND VALIDATION                                       │
├───────────────────────────────────────────────────────────┤
│ • Check email format                                      │
│ • Check password length                                   │
│ • Block temporary emails                                  │
└───────────────┬───────────────────────────────────────────┘
                ↓
         ❌ Invalid? → Show Error
                ↓
         ✅ Valid? → Continue
                ↓
┌───────────────────────────────────────────────────────────┐
│ SEND TO SERVER                                            │
│ POST /api/auth/login                                      │
│ Body: { email, password }                                 │
└───────────────┬───────────────────────────────────────────┘
                ↓
┌───────────────────────────────────────────────────────────┐
│ SERVER PROCESSING                                         │
├───────────────────────────────────────────────────────────┤
│ 1. Query database for user                                │
│ 2. Check if user exists                                   │
│ 3. Verify password hash                                   │
│ 4. Check if account is active                             │
└───────────────┬───────────────────────────────────────────┘
                ↓
         ❌ Failed? → Return 401 Error
                ↓
         ✅ Success? → Continue
                ↓
┌───────────────────────────────────────────────────────────┐
│ CREATE SESSION                                            │
├───────────────────────────────────────────────────────────┤
│ • Generate JWT token                                      │
│ • Include: userId, email, role                            │
│ • Set expiration (2 hours)                                │
│ • Update last_login in database                           │
└───────────────┬───────────────────────────────────────────┘
                ↓
┌───────────────────────────────────────────────────────────┐
│ RETURN TO FRONTEND                                        │
│ Response: { success, token, user }                        │
└───────────────┬───────────────────────────────────────────┘
                ↓
┌───────────────────────────────────────────────────────────┐
│ FRONTEND STORES DATA                                      │
├───────────────────────────────────────────────────────────┤
│ • Save token in localStorage                              │
│ • Save user info in state                                 │
│ • Set authentication status: true                         │
└───────────────┬───────────────────────────────────────────┘
                ↓
┌───────────────────────────────────────────────────────────┐
│ REDIRECT TO DASHBOARD                                     │
├───────────────────────────────────────────────────────────┤
│ Owner  → /owner-dashboard                                 │
│ Admin  → /admin-dashboard                                 │
│ Staff  → /staff-dashboard                                 │
└───────────────────────────────────────────────────────────┘
```

---

## What Happens After Login?

### Every Time User Opens a Page:
```javascript
// 1. Check if token exists
const token = localStorage.getItem('authToken');

// 2. If no token → Redirect to login
if (!token) {
  redirect('/login');
}

// 3. If token exists → Verify it's still valid
fetch('/api/auth/verify', {
  headers: { 'Authorization': `Bearer ${token}` }
});

// 4. If token expired → Redirect to login
// 5. If token valid → Show page content
```

---

## Logout Flow

```
User clicks "Logout"
        ↓
Frontend:
  • Delete token from localStorage
  • Clear user data from state
  • Set authenticated: false
        ↓
Server:
  • Mark session as ended (optional)
  • Add token to blacklist (advanced)
        ↓
Redirect to Login Page
```

---

## Security Measures in This Flow

| Step | Security Feature | Why It Matters |
|------|-----------------|----------------|
| Frontend | Email validation | Prevents bad input |
| Frontend | Block temp emails | Ensures real users |
| Transit | HTTPS encryption | Password can't be stolen in transit |
| Server | Password hashing | Even if database leaks, passwords safe |
| Server | Account active check | Can disable compromised accounts |
| Token | Expiration time | Stolen tokens become useless after 2 hours |
| Token | JWT signing | Can't fake a token without secret key |
| Every request | Token verification | Each action requires valid authentication |

---

## Common Scenarios

### Scenario 1: Wrong Password
```
User: admin@eridanus.com / wrongpassword
        ↓
Frontend: ✅ Format looks good
        ↓
Server: ✅ User exists
        ↓
Server: ❌ Password doesn't match
        ↓
Response: "Invalid email or password"
        ↓
User: Tries again
```

### Scenario 2: Account Deactivated
```
Admin deactivates Staff account
        ↓
Staff tries to login
        ↓
Server: ✅ Email exists
        ↓
Server: ✅ Password correct
        ↓
Server: ❌ Account is_active = false
        ↓
Response: "Account has been deactivated. Contact administrator."
```

### Scenario 3: Token Expired
```
User logged in 3 hours ago (token expires in 2 hours)
        ↓
User clicks "View Inventory"
        ↓
Frontend sends token with request
        ↓
Server checks token expiration
        ↓
Server: ❌ Token expired
        ↓
Response: 401 Unauthorized
        ↓
Frontend: Redirect to login
        ↓
Message: "Session expired. Please login again."
```

---

## Implementation Preview (Code Concept)

### Frontend (React):
```typescript
const handleLogin = async () => {
  // Step 1: Validate
  if (!email || !password) return;
  
  // Step 2: Send to server
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  
  // Step 3: Handle response
  const data = await response.json();
  
  // Step 4: Store token
  localStorage.setItem('token', data.token);
  
  // Step 5: Redirect based on role
  if (data.user.role === 'owner') navigate('/owner-dashboard');
};
```

### Backend (Server):
```javascript
app.post('/api/auth/login', async (req, res) => {
  // Step 1: Find user
  const user = await db.findUserByEmail(req.body.email);
  
  // Step 2: Verify password
  const valid = await bcrypt.compare(req.body.password, user.password);
  
  // Step 3: Generate token
  const token = jwt.sign(
    { userId: user.id, role: user.role },
    SECRET_KEY,
    { expiresIn: '2h' }
  );
  
  // Step 4: Send response
  res.json({ success: true, token, user });
});
```

---

## Next Steps

Now you understand HOW login works!  
Next, see `04-Requirements.md` to learn WHAT you need to build it! 🛠️

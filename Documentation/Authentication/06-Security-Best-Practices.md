# Security Best Practices
**Keeping Your Authentication System Safe**

---

## 🔐 Password Security

### ✅ DO's

#### 1. Always Hash Passwords
```javascript
// ✅ GOOD
const hashedPassword = await bcrypt.hash(password, 12);
db.run('INSERT INTO users (password) VALUES (?)', hashedPassword);

// ❌ BAD - Never store plain text passwords!
db.run('INSERT INTO users (password) VALUES (?)', password);
```

#### 2. Use Strong Hashing Algorithms
- **Use:** bcrypt, argon2, scrypt
- **Don't use:** MD5, SHA1, basic SHA256 (too fast, vulnerable to brute force)

#### 3. Enforce Password Requirements
```javascript
const passwordRequirements = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
  requireSpecialChar: true
};

// Example validation
const validatePassword = (password) => {
  if (password.length < 8) return false;
  if (!/[A-Z]/.test(password)) return false;
  if (!/[a-z]/.test(password)) return false;
  if (!/[0-9]/.test(password)) return false;
  if (!/[!@#$%^&*]/.test(password)) return false;
  return true;
};
```

#### 4. Implement Account Lockout
```javascript
// Lock account after 5 failed attempts
const MAX_ATTEMPTS = 5;
const LOCK_DURATION = 15 * 60 * 1000; // 15 minutes

if (failedAttempts >= MAX_ATTEMPTS) {
  const lockUntil = new Date(Date.now() + LOCK_DURATION);
  // Lock the account
}
```

---

## 🎫 Token Security

### JWT Best Practices

#### 1. Keep Tokens Short-Lived
```javascript
// ✅ GOOD - Short expiration
const token = jwt.sign(payload, secret, { expiresIn: '2h' });

// ❌ BAD - Never expires
const token = jwt.sign(payload, secret);
```

#### 2. Use Strong Secret Keys
```bash
# ✅ GOOD - Random, long, complex
JWT_SECRET=8f7a9b2c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1

# ❌ BAD - Weak, guessable
JWT_SECRET=secret123
JWT_SECRET=myappname
```

**Generate strong secret:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

#### 3. Never Store Sensitive Data in Tokens
```javascript
// ✅ GOOD - Only necessary data
const payload = {
  userId: user.id,
  email: user.email,
  role: user.role
};

// ❌ BAD - Contains sensitive data
const payload = {
  userId: user.id,
  email: user.email,
  password: user.password,        // NEVER!
  creditCard: user.creditCard,    // NEVER!
  socialSecurity: user.ssn        // NEVER!
};
```

#### 4. Validate Tokens on Every Request
```javascript
// Middleware to check every protected route
const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};
```

---

## 🌐 HTTP Security

### 1. Always Use HTTPS in Production
```javascript
// ❌ BAD - HTTP (not secure)
http://yourapp.com/api/auth/login

// ✅ GOOD - HTTPS (encrypted)
https://yourapp.com/api/auth/login
```

**Why?** HTTP sends data in plain text. Anyone can intercept passwords!

### 2. Set Secure HTTP Headers
```javascript
const helmet = require('helmet');
app.use(helmet());

// This adds security headers like:
// - X-Content-Type-Options: nosniff
// - X-Frame-Options: DENY
// - Strict-Transport-Security: max-age=31536000
```

### 3. Configure CORS Properly
```javascript
// ❌ BAD - Allow everyone
app.use(cors({ origin: '*' }));

// ✅ GOOD - Only your frontend
app.use(cors({ 
  origin: 'https://yourapp.com',
  credentials: true 
}));
```

### 4. Implement Rate Limiting
```javascript
const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,    // 1 minute
  max: 5,                      // 5 requests
  message: 'Too many login attempts'
});

app.post('/api/auth/login', loginLimiter, loginController);
```

---

## 🗄️ Database Security

### 1. Prevent SQL Injection

```javascript
// ❌ BAD - Vulnerable to SQL injection
const query = `SELECT * FROM users WHERE email = '${email}'`;
db.run(query);

// ✅ GOOD - Use parameterized queries
const query = 'SELECT * FROM users WHERE email = ?';
db.prepare(query).get(email);
```

**Example attack:**
```javascript
// User enters: ' OR '1'='1
// Bad query becomes: SELECT * FROM users WHERE email = '' OR '1'='1'
// This returns ALL users!
```

### 2. Limit Query Results
```javascript
// ✅ GOOD - Prevent data leaks
const users = db.prepare('SELECT id, email, role FROM users LIMIT 100').all();

// ❌ BAD - Could return millions of rows
const users = db.prepare('SELECT * FROM users').all();
```

### 3. Never Log Sensitive Data
```javascript
// ❌ BAD
console.log('User logged in:', user.email, user.password);

// ✅ GOOD
console.log('User logged in:', user.email);
```

---

## 🎯 Input Validation

### 1. Validate All User Input

```javascript
const { body, validationResult } = require('express-validator');

const validateLogin = [
  body('email')
    .trim()
    .isEmail()
    .normalizeEmail()
    .withMessage('Invalid email'),
  
  body('password')
    .trim()
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

app.post('/api/auth/login', validateLogin, loginController);
```

### 2. Sanitize Input
```javascript
// Remove dangerous characters
const sanitizeInput = (input) => {
  return input
    .trim()
    .replace(/[<>]/g, '')        // Remove HTML tags
    .replace(/"/g, '&quot;')     // Escape quotes
    .substring(0, 255);          // Limit length
};
```

### 3. Whitelist, Don't Blacklist
```javascript
// ✅ GOOD - Only allow specific roles
const validRoles = ['owner', 'admin', 'staff'];
if (!validRoles.includes(role)) {
  throw new Error('Invalid role');
}

// ❌ BAD - Try to block bad values (endless possibilities)
if (role === 'hacker' || role === 'root' || role === 'superuser') {
  throw new Error('Invalid role');
}
```

---

## 🕵️ Prevent Common Attacks

### 1. Cross-Site Scripting (XSS)

**Attack:**
```javascript
// User enters: <script>alert('Hacked!')</script>
// If not escaped, runs in other users' browsers
```

**Prevention:**
```javascript
// Frontend - React automatically escapes by default
<div>{userInput}</div>  // Safe

// But BE CAREFUL with dangerouslySetInnerHTML!
<div dangerouslySetInnerHTML={{__html: userInput}} />  // UNSAFE!

// Backend - Sanitize before storing
const sanitized = escapeHtml(userInput);
```

### 2. Cross-Site Request Forgery (CSRF)

**Attack:** Trick user into making unwanted request

**Prevention:**
```javascript
// Use SameSite cookies
res.cookie('token', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'strict'
});

// Or use CSRF tokens
const csrf = require('csurf');
app.use(csrf());
```

### 3. Timing Attacks

**Attack:** Measure response time to guess passwords

```javascript
// ❌ BAD - Early return reveals info
if (user.email !== email) return false;      // Fast return
if (user.password !== password) return false; // Slow return (different timing)

// ✅ GOOD - Consistent timing
const userExists = (user.email === email);
const passwordValid = await bcrypt.compare(password, user.password);
return userExists && passwordValid;  // Always same time
```

### 4. User Enumeration

**Attack:** Discover which emails exist

```javascript
// ❌ BAD - Different messages
if (!user) return 'Email not found';
if (!valid) return 'Password incorrect';

// ✅ GOOD - Same message
return 'Invalid email or password';  // Doesn't reveal which is wrong
```

---

## 🔍 Logging & Monitoring

### What to Log:

```javascript
// ✅ DO LOG:
- Login attempts (success and failure)
- IP addresses
- User agents
- Timestamp
- User ID (after authentication)
- Actions performed
- Errors and exceptions

// ❌ DON'T LOG:
- Passwords (even hashed ones)
- Tokens
- Personal information (unless necessary)
- Credit card numbers
- Social security numbers
```

### Example Logging:
```javascript
const logLoginAttempt = (email, success, ip, reason = null) => {
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    event: 'login_attempt',
    email: email,
    success: success,
    ip: ip,
    reason: reason
  }));
  
  // Also save to database
  db.run(
    'INSERT INTO login_history (email, success, ip_address, failure_reason) VALUES (?, ?, ?, ?)',
    [email, success, ip, reason]
  );
};
```

---

## 📋 Security Checklist

### Before Deployment:

- [ ] All passwords are hashed with bcrypt (12+ rounds)
- [ ] JWT tokens expire (2 hours maximum)
- [ ] JWT secret is random and 32+ characters
- [ ] HTTPS is enabled (not HTTP)
- [ ] CORS is restricted to your domain only
- [ ] Rate limiting is active on login endpoint
- [ ] Account lockout after 5 failed attempts
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS prevention (sanitize input)
- [ ] CSRF protection enabled
- [ ] Security headers set (helmet.js)
- [ ] Sensitive data not in logs
- [ ] Environment variables not in Git
- [ ] Database credentials secured
- [ ] Error messages don't reveal system info
- [ ] Input validation on all endpoints
- [ ] Role checks on every protected route
- [ ] Session management working correctly
- [ ] Logout clears all session data
- [ ] Password requirements enforced
- [ ] Email validation blocks disposable emails

---

## 🚨 What to Do If Compromised

### If you suspect a security breach:

1. **Immediately:**
   - Change JWT secret (invalidates all tokens)
   - Force all users to logout
   - Lock all admin accounts
   - Check logs for suspicious activity

2. **Investigate:**
   - Review login history
   - Check for unauthorized account creations
   - Look for unusual data access patterns
   - Examine server logs

3. **Respond:**
   - Notify affected users
   - Require password resets
   - Document the incident
   - Fix the vulnerability
   - Deploy the fix

4. **Prevent:**
   - Review all security practices
   - Update dependencies
   - Add more logging
   - Implement additional monitoring

---

## 📚 Security Resources

### Learning:
- OWASP Top 10 (most critical web application security risks)
- CWE Top 25 (most dangerous software weaknesses)

### Tools:
- **npm audit** - Check for vulnerable dependencies
- **Snyk** - Security scanning
- **SonarQube** - Code quality and security
- **OWASP ZAP** - Penetration testing

### Regular Tasks:
```bash
# Check for vulnerable packages
npm audit

# Update dependencies
npm update

# Check for outdated packages
npm outdated
```

---

## 🎓 Remember:

> **Security is NOT a one-time task!**
> 
> It's an ongoing process:
> - Keep dependencies updated
> - Monitor logs regularly
> - Review security practices quarterly
> - Stay informed about new vulnerabilities
> - Test your security measures

---

## 🎉 Congratulations!

You now have comprehensive documentation for building a secure authentication system for your capstone project!

**Files Created:**
1. ✅ Overview - Understanding authentication
2. ✅ User Roles Schema - Who can do what
3. ✅ Authentication Flow - How login works
4. ✅ Requirements - What to build
5. ✅ Implementation Guide - How to build it
6. ✅ Security Best Practices - How to keep it safe

**Good luck with your capstone!** 🚀

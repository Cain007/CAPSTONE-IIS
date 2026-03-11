# Database Management Guide
**Working with PostgreSQL and Prisma**

> **For:** Managing your database, understanding migrations, backups

---

## 🗄️ Your Database: `iis-db`

**Connection Details:**
- **Database Name:** `iis-db`
- **Server:** capstone-database (in pgAdmin4)
- **Host:** localhost
- **Port:** 5432
- **Username:** postgres
- **Password:** trigun23

---

## 📊 Tables Explained (Simple Language)

### **1. users table** (The Main One)
**What it stores:** All user accounts in your system

**Columns explained:**
- `id` - Unique number for each user (1, 2, 3...)
- `email` - Login email (must be unique)
- `password` - Encrypted password (not readable even by you!)
- `full_name` - Person's full name
- `role` - `owner`, `admin`, or `staff` (permission level)
- `is_active` - Can they login? (true/false)
- `must_change_password` - Force them to change password? (true/false)
- `failed_login_attempts` - How many times they entered wrong password
- `locked_until` - When account unlocks (if locked)
- `created_at` - When account was created
- `updated_at` - Last time account was edited
- `last_login` - When they last logged in

**Think of it like:** A filing cabinet with everyone's employee records

---

### **2. login_history table** (Security Log)
**What it stores:** Every login attempt (like a security camera log)

**Columns explained:**
- `id` - Unique record number
- `user_id` - Which user tried to login
- `email` - Email they used
- `success` - Did login work? (true/false)
- `ip_address` - Where they logged in from
- `user_agent` - What browser/device they used
- `failure_reason` - Why did login fail? (wrong password, account locked, etc.)
- `created_at` - When this happened

**Think of it like:** Security footage that records all door access attempts

**Why it's important:** 
- Track suspicious login attempts
- Proof of who logged in when
- Debug login issues
- Compliance/audit requirements

---

### **3. password_reset_tokens table** (Password Recovery)
**What it stores:** Temporary tokens for "Forgot Password" feature

**Columns explained:**
- `id` - Unique token number
- `user_id` - Which user requested reset
- `token` - Random secret code (sent via email)
- `expires_at` - When token stops working (usually 1 hour)
- `used` - Was it already used? (prevent reuse)
- `created_at` - When token was created

**Think of it like:** Temporary visitor passes that expire after a few hours

**How it works:**
1. User clicks "Forgot Password"
2. System creates token and emails them a link
3. Link contains token: `yoursite.com/reset?token=abc123`
4. User clicks link within 1 hour
5. Token is marked as `used` so it can't be reused

---

## 🔄 Understanding Migrations

### **What is a migration?**
A migration is like a **recipe card** that tells the database how to change its structure.

**Example:**
```
Migration: "20260311124614_init"

Recipe:
1. Create a table called "users"
2. Add columns: id, email, password, etc.
3. Set email as unique
4. Create indexes for faster searches
```

### **Why migrations?**
- Track history of database changes
- Apply changes consistently across environments
- Roll back changes if something breaks
- Share structure with team members

### **Where are they stored?**
```
B:\OAppAlt\student-faculty-app\server\prisma\migrations\
└── 20260311124614_init/
    └── migration.sql  ← The actual SQL commands
```

---

## 📝 How to Make Database Changes

### **Step-by-Step Example: Adding a Phone Number Field**

**Step 1: Edit Schema File**

Open `prisma/schema.prisma` and add new field:

```prisma
model User {
  id          Int     @id @default(autoincrement())
  email       String  @unique
  password    String
  fullName    String  @map("full_name")
  phoneNumber String? @map("phone_number")  // ← ADD THIS LINE
  // ... rest of fields
}
```

**Step 2: Create Migration**

```powershell
cd B:\OAppAlt\student-faculty-app\server
npx prisma migrate dev --name add_phone_number
```

**What happens:**
1. Prisma reads your schema
2. Compares it to current database
3. Generates SQL to add `phone_number` column
4. Applies SQL to your database
5. Updates Prisma Client

**Step 3: Use New Field in Code**

```typescript
// Now you can use phoneNumber in your code!
const user = await prisma.user.create({
  data: {
    email: 'test@example.com',
    password: 'hashed...',
    fullName: 'John Doe',
    phoneNumber: '+1-555-1234'  // ← New field works!
  }
});
```

---

## 💾 Backup and Restore

### **Why Backup?**
- Protect against data loss
- Before major changes
- Before deployment
- Regular schedule (weekly/monthly)

---

### **Method 1: Using pgAdmin4 (Easiest)**

**Backup:**
1. Open pgAdmin4
2. Right-click `iis-db` database
3. Select **"Backup..."**
4. **Format:** Custom or Tar
5. **Filename:** `C:\Backups\iis-db-2026-03-11.backup`
6. Click **"Backup"** button
7. Wait for "Backup completed successfully" message

**Restore:**
1. Open pgAdmin4
2. Right-click `iis-db` database
3. Select **"Restore..."**
4. Choose your backup file
5. Click **"Restore"** button

---

### **Method 2: Command Line (Professional)**

**Backup:**
```powershell
# Navigate to PostgreSQL bin folder
cd "C:\Program Files\PostgreSQL\15\bin"

# Create backup
pg_dump -U postgres -d iis-db -F c -b -v -f "C:\Backups\iis-db-backup.dump"

# Password prompt will appear - enter: trigun23
```

**Restore:**
```powershell
# Drop and recreate database first
psql -U postgres -c "DROP DATABASE iis_db;"
psql -U postgres -c "CREATE DATABASE iis_db;"

# Restore from backup
pg_restore -U postgres -d iis-db -v "C:\Backups\iis-db-backup.dump"
```

---

## 🔍 Viewing and Editing Data

### **Method 1: Prisma Studio (Recommended)**

```powershell
cd B:\OAppAlt\student-faculty-app\server
npx prisma studio
```

**Opens browser at:** http://localhost:5555

**What you can do:**
- ✅ View all tables
- ✅ Search and filter records
- ✅ Edit data (click on cell)
- ✅ Add new records (+ button)
- ✅ Delete records (trash icon)

**Perfect for:** Quick edits, testing data, viewing records

**Screenshot guide:**
1. Click table name on left (e.g., "User")
2. See all records in grid
3. Click any cell to edit
4. Press Enter to save
5. Click "+" to add new record

---

### **Method 2: pgAdmin4 (Full Power)**

1. Open pgAdmin4
2. Navigate: **capstone-database → Databases → iis-db → Schemas → public → Tables**
3. Right-click `users` table
4. Select **"View/Edit Data"** → **"All Rows"**

**What you can do:**
- View data
- Run custom SQL queries
- Create complex filters
- Export to CSV/Excel
- Manage indexes and constraints

**Perfect for:** Complex queries, database administration

---

### **Method 3: SQL Queries (Advanced)**

Open pgAdmin4 Query Tool and run SQL:

```sql
-- View all users
SELECT * FROM users;

-- View only active users
SELECT * FROM users WHERE is_active = true;

-- View failed login attempts today
SELECT * FROM login_history 
WHERE success = false 
AND created_at >= CURRENT_DATE;

-- Count users by role
SELECT role, COUNT(*) 
FROM users 
GROUP BY role;
```

---

## 🧹 Database Cleanup

### **Clean Old Login History (Optional)**

Login history grows over time. Clean old records:

```sql
-- Delete login history older than 6 months
DELETE FROM login_history 
WHERE created_at < NOW() - INTERVAL '6 months';
```

**Or using Prisma Studio:**
1. Open login_history table
2. Filter by created_at (pick old records)
3. Select records and click delete

---

### **Clean Expired Reset Tokens**

```sql
-- Delete expired and used password reset tokens
DELETE FROM password_reset_tokens 
WHERE expires_at < NOW() OR used = true;
```

---

## ⚠️ Dangerous Operations

### **Reset All Data (Nuclear Option)**

**⚠️ WARNING: This deletes EVERYTHING in the database!**

```powershell
npx prisma migrate reset
```

**What it does:**
1. Drops all tables
2. Creates fresh tables from scratch
3. Runs seed to create owner account

**Use only when:**
- Testing locally
- Starting fresh
- Database is corrupted

**NEVER use in production!**

---

### **Drop Single Table (Very Dangerous)**

```sql
-- ⚠️ Deletes table and ALL data
DROP TABLE login_history;
```

**Better alternative:** Use migrations to modify tables

---

## 📈 Database Performance Tips

### **1. Check Database Size**

```sql
-- Size of entire database
SELECT pg_size_pretty(pg_database_size('iis-db'));

-- Size of each table
SELECT 
  table_name,
  pg_size_pretty(pg_total_relation_size(quote_ident(table_name)))
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY pg_total_relation_size(quote_ident(table_name)) DESC;
```

### **2. Create Indexes (if queries are slow)**

Already created by Prisma, but you can add custom ones:

```sql
-- Speed up searches by email
CREATE INDEX idx_users_email ON users(email);

-- Speed up login history queries
CREATE INDEX idx_login_history_created_at ON login_history(created_at);
```

### **3. Vacuum Database (cleanup unused space)**

```sql
VACUUM ANALYZE;
```

Run this monthly to keep database healthy.

---

## 🔒 Security Best Practices

### **DO:**
✅ Backup before major changes  
✅ Use Prisma Studio for safe edits  
✅ Review login_history regularly  
✅ Keep PostgreSQL updated  
✅ Use strong database password  

### **DON'T:**
❌ Never share database password  
❌ Never expose database port to internet  
❌ Never run DELETE without WHERE clause  
❌ Never skip backups  
❌ Never store plain text passwords  

---

## 📚 Learning Resources

**Prisma:**
- Schema Reference: https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference
- Migrations Guide: https://www.prisma.io/docs/concepts/components/prisma-migrate

**PostgreSQL:**
- Official Tutorial: https://www.postgresql.org/docs/current/tutorial.html
- SQL Basics: https://www.postgresqltutorial.com

**pgAdmin:**
- Documentation: https://www.pgadmin.org/docs/

---

**Remember:** Your database is the heart of your application. Treat it with care, back it up regularly, and always test changes locally first! 💝

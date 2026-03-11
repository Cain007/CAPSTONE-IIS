# Authentication System Overview
**Project:** Intelligent Inventory and Sales Forecasting System  
**Company:** Eridanus Marketing Corporation  
**System Type:** Centralized User Authentication

---

## What is Authentication? (Simple Terms)

**Authentication** = Proving you are who you say you are.  
Think of it like showing your ID card at the entrance of a building.

**Example:**
- You type your email and password
- The system checks if they match what's saved
- If correct → You get in ✅
- If wrong → Access denied ❌

---

## Your System Needs

### 1. **Three User Types (Roles)**
```
┌─────────────────────────────────────┐
│     ERIDANUS MARKETING CORP         │
├─────────────────────────────────────┤
│                                     │
│  👑 OWNER    (Full Control)         │
│     └─ Sees everything              │
│     └─ Can delete/modify anything   │
│                                     │
│  👨‍💼 ADMIN    (Management)            │
│     └─ Manage staff                 │
│     └─ View reports                 │
│     └─ Cannot delete company data   │
│                                     │
│  👤 STAFF    (Limited Access)       │
│     └─ Daily tasks only             │
│     └─ Cannot see financial data    │
│     └─ Cannot modify settings       │
│                                     │
└─────────────────────────────────────┘
```

### 2. **One Central Account System**
- All users log in through the SAME login page
- System automatically knows what role you have
- Shows you ONLY what you're allowed to see

---

## Why This Matters for Your Capstone

### Business Logic:
```
Owner wants to:
  ✓ Track all sales
  ✓ Manage inventory
  ✓ See forecasts
  ✓ Control who has access
  
Admin needs to:
  ✓ Help manage operations
  ✓ Generate reports
  ✗ Cannot mess with sensitive data
  
Staff should:
  ✓ Record daily sales
  ✓ Check inventory levels
  ✗ Cannot see profit margins
  ✗ Cannot delete records
```

---

## Key Terms (Simplified)

| Term | What It Means | Example |
|------|---------------|---------|
| **Authentication** | Proving who you are | Login with email & password |
| **Authorization** | What you're allowed to do | Staff can't delete products |
| **Session** | Your "logged in" time | Stays logged in for 2 hours |
| **Token** | Your digital permission slip | System gives you a secret code after login |
| **Role** | Your job type in the system | Owner, Admin, or Staff |
| **Centralized** | One system for everyone | Not separate logins for each role |

---

## Next Steps

📄 Read these files in order:
1. ✅ **01-Overview.md** (You are here)
2. **02-User-Roles-Schema.md** - Detailed role permissions
3. **03-Authentication-Flow.md** - How login actually works
4. **04-Requirements.md** - What you need to build
5. **05-Implementation-Guide.md** - Step-by-step building
6. **06-Security-Best-Practices.md** - Keeping it safe

---

**Remember:** Authentication is like the front door of your system. Get it right, and everything else becomes easier to secure! 🔐

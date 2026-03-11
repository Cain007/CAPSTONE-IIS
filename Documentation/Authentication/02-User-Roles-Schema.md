# User Roles & Permissions Schema
**Eridanus Marketing Corporation - Access Control**

---

## Role Hierarchy (Who's Above Who)

```
        OWNER (Top Boss)
          |
          ├─── Can create/delete Admins
          |
        ADMIN (Manager)
          |
          ├─── Can create/delete Staff
          |
        STAFF (Employee)
          |
          └─── No management permissions
```

---

## Detailed Role Permissions

### 👑 OWNER (System Administrator)
**Who:** Company owner or CEO  
**Access Level:** UNLIMITED

#### ✅ Can Do (Full Access):
- **User Management**
  - Create, edit, delete Admin accounts
  - Create, edit, delete Staff accounts
  - Reset any user's password
  
- **Inventory Management**
  - Add/remove products
  - Adjust stock levels
  - Delete inventory records
  - Set pricing
  
- **Sales Management**
  - View all sales data
  - Edit or void transactions
  - Generate sales reports
  - Access customer data
  
- **Forecasting**
  - View all forecasts
  - Adjust forecasting parameters
  - Export forecast data
  
- **Financial Access**
  - View profit margins
  - See cost prices
  - Access financial reports
  - View revenue analytics
  
- **System Settings**
  - Change system configurations
  - Backup data
  - Access logs
  - Modify security settings

#### ❌ Cannot Do:
- Nothing - Owner has full access

---

### 👨‍💼 ADMIN (Operations Manager)
**Who:** Store manager, department head  
**Access Level:** MODERATE

#### ✅ Can Do:
- **User Management** (Limited)
  - Create Staff accounts
  - Edit Staff account details
  - Deactivate (not delete) Staff accounts
  - Reset Staff passwords
  
- **Inventory Management**
  - Add new products
  - Update stock quantities
  - View inventory levels
  - Generate inventory reports
  
- **Sales Management**
  - View all sales transactions
  - Process returns (with approval workflow)
  - Generate sales reports
  - View customer information
  
- **Forecasting**
  - View forecasts
  - Generate forecast reports
  - Cannot modify forecast algorithms
  
- **Reports & Analytics**
  - Generate operational reports
  - View trends and patterns
  - Export non-financial data

#### ❌ Cannot Do:
- Delete any records permanently
- View cost prices or profit margins
- Access financial calculations
- Create/delete Admin or Owner accounts
- Change system settings
- Access system logs
- Modify forecasting algorithms
- Approve major transactions above threshold

---

### 👤 STAFF (Regular Employee)
**Who:** Sales clerk, warehouse worker  
**Access Level:** LIMITED

#### ✅ Can Do:
- **Daily Operations Only**
  - Record sales transactions
  - Update product availability
  - Search inventory
  - View product information (name, selling price only)
  
- **Basic Tasks**
  - Process customer orders
  - Check stock levels
  - View their own transaction history
  - Update their profile (name, contact)

#### ❌ Cannot Do:
- View other staff's activities
- Access any financial data
- See profit margins or cost prices
- Generate reports
- Add or delete products
- Modify inventory levels (only update through transactions)
- Access forecasting system
- View analytics or trends
- Create any type of user account
- Access system settings
- Export data

---

## Permission Matrix (Quick Reference)

| Feature | Owner | Admin | Staff |
|---------|-------|-------|-------|
| **View Dashboard** | ✅ Full | ✅ Limited | ✅ Basic |
| **Add Products** | ✅ | ✅ | ❌ |
| **Delete Products** | ✅ | ❌ | ❌ |
| **Record Sales** | ✅ | ✅ | ✅ |
| **Void Transactions** | ✅ | ✅ Approval | ❌ |
| **View Cost Price** | ✅ | ❌ | ❌ |
| **View Selling Price** | ✅ | ✅ | ✅ |
| **View Profit Margin** | ✅ | ❌ | ❌ |
| **Generate Reports** | ✅ All | ✅ Operational | ❌ |
| **View Forecasts** | ✅ | ✅ | ❌ |
| **Edit Forecasts** | ✅ | ❌ | ❌ |
| **Create Users** | ✅ All Roles | ✅ Staff Only | ❌ |
| **Delete Users** | ✅ | ❌ | ❌ |
| **System Settings** | ✅ | ❌ | ❌ |
| **View Logs** | ✅ | ❌ | ❌ |
| **Export Data** | ✅ | ✅ Limited | ❌ |
| **Backup System** | ✅ | ❌ | ❌ |

---

## Database Schema (Simple Version)

```sql
-- Users Table Structure
Table: users
┌──────────────┬─────────────┬──────────────────────────┐
│ Field        │ Type        │ Description              │
├──────────────┼─────────────┼──────────────────────────┤
│ id           │ INTEGER     │ Unique user ID           │
│ email        │ TEXT        │ Login email              │
│ password     │ TEXT        │ Encrypted password       │
│ full_name    │ TEXT        │ User's full name         │
│ role         │ TEXT        │ 'owner', 'admin', 'staff'│
│ is_active    │ BOOLEAN     │ Account active?          │
│ created_at   │ DATETIME    │ When account was made    │
│ created_by   │ INTEGER     │ Who created this account │
│ last_login   │ DATETIME    │ Last login time          │
└──────────────┴─────────────┴──────────────────────────┘

Example Data:
┌────┬─────────────────────┬──────────┬─────────────────┬────────┬───────────┐
│ id │ email               │ password │ full_name       │ role   │ is_active │
├────┼─────────────────────┼──────────┼─────────────────┼────────┼───────────┤
│ 1  │ owner@eridanus.com  │ ******** │ Maria Santos    │ owner  │ true      │
│ 2  │ admin@eridanus.com  │ ******** │ Juan Dela Cruz  │ admin  │ true      │
│ 3  │ staff1@eridanus.com │ ******** │ Pedro Reyes     │ staff  │ true      │
└────┴─────────────────────┴──────────┴─────────────────┴────────┴───────────┘
```

---

## Real-World Example

### Scenario: Stock Update

**Staff wants to update stock:**
```
1. Staff logs in ✅
2. Views product "Laptop HP" ✅
3. Sees: Name, Selling Price ✅
4. Does NOT see: Cost Price, Profit ❌
5. Records a sale of 2 units ✅
6. System auto-updates inventory ✅
7. Tries to manually adjust stock ❌ DENIED
```

**Admin wants to add product:**
```
1. Admin logs in ✅
2. Goes to Inventory Management ✅
3. Adds new product "Mouse Logitech" ✅
4. Sets selling price ✅
5. Tries to set cost price... 🤔
   → Decision: Should admins see cost? 
   → For your capstone: NO (owner only)
6. Can generate inventory report ✅
```

**Owner reviews finances:**
```
1. Owner logs in ✅
2. Views full dashboard ✅
3. Sees all financial data ✅
4. Checks profit margins ✅
5. Views sales forecast ✅
6. Makes strategic decisions ✅
```

---

## How to Decide Permissions (Your Process)

When adding a new feature, ask:
1. **Does the Owner need it?** → YES (always)
2. **Does Admin need it for operations?** → Maybe
3. **Does Staff need it for daily tasks?** → Rarely
4. **Is it financial data?** → Owner ONLY
5. **Can it damage the business?** → Owner ONLY

---

## Next: Authentication Flow
See `03-Authentication-Flow.md` to understand HOW users actually log in! 🚀

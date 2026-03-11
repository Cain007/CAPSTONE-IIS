# Eridanus Authentication Server

Backend API server for the Eridanus Marketing Corporation Inventory and Sales Forecasting System.

## Technology Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT + bcrypt

## Setup Instructions

### 1. Install Dependencies

```bash
cd server
npm install
```

Required dependencies:
```bash
npm install express @prisma/client bcryptjs jsonwebtoken cors dotenv express-rate-limit helmet express-validator
npm install -D typescript tsx nodemon prisma @types/express @types/node @types/bcryptjs @types/jsonwebtoken @types/cors
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update:

```env
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/eridanus_db"
JWT_SECRET=your-generated-secret
```

Generate a secure JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 3. Initialize Prisma

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations (creates database tables)
npx prisma migrate dev --name init

# Seed database with owner account
npm run seed
```

### 4. Start Development Server

```bash
npm run dev
```

Server will start on: http://localhost:3000

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run seed` - Seed database with initial data
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)
- `npm run prisma:reset` - Reset database (careful!)

## API Endpoints

### Health Check
```
GET /health
```
Returns server and database status.

### Test Database Connection
```
GET /api/test-db
```
Returns all users in database (for testing).

## Default Credentials

After seeding, use these credentials to test login:

```
Email: owner@eridanus.com
Password: Admin@123
```

**⚠️ Remember to change the password after first login!**

## Folder Structure

```
server/
├── src/
│   ├── config/         # Configuration files
│   │   └── prisma.ts   # Prisma client instance
│   ├── controllers/    # Route controllers (coming soon)
│   ├── middleware/     # Express middleware (coming soon)
│   ├── routes/         # API routes (coming soon)
│   ├── utils/          # Utility functions (coming soon)
│   └── server.ts       # Main server file
├── prisma/
│   ├── schema.prisma   # Database schema
│   ├── seed.ts         # Database seeder
│   └── migrations/     # Migration history
├── .env                # Environment variables (not in git)
├── .env.example        # Environment template
├── tsconfig.json       # TypeScript configuration
└── package.json        # Dependencies
```

## Troubleshooting

### Cannot connect to PostgreSQL
1. Ensure PostgreSQL is running (check Task Manager or services)
2. Verify DATABASE_URL in `.env` matches your PostgreSQL setup
3. Check if database `eridanus_db` exists in pgAdmin4

### Migration fails
1. Make sure PostgreSQL is accessible
2. Check if database exists
3. Verify credentials in DATABASE_URL

### Port already in use
Change PORT in `.env` to a different number (e.g., 3001)

## Next Steps

1. ✅ Database connected and tables created
2. ✅ Owner account seeded
3. 🔄 Create authentication endpoints (/api/auth/login, /api/auth/register)
4. 🔄 Implement JWT middleware
5. 🔄 Add role-based access control
6. 🔄 Connect frontend to backend

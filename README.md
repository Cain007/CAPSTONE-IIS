# Student Faculty Application

A full-stack web application for managing student and faculty operations, built with React, Express, TypeScript, and PostgreSQL.

## 📋 Project Overview

This is a monorepo application consisting of three main workspaces:
- **Client**: React frontend with TypeScript and Vite
- **Server**: Express backend with Prisma ORM
- **Database**: PostgreSQL database with Prisma migrations

## 🏗️ Architecture

- **Frontend**: React 19.2.0, TypeScript, Vite
- **Backend**: Express.js, Node.js, TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT-based authentication with role-based access control
- **Security**: Helmet, CORS, Rate Limiting, Bcrypt

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- PostgreSQL (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Cain007/CAPSTONE-IIS.git
   cd student-faculty-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy the example environment file in the server folder:
   ```bash
   cd server
   cp .env.example .env
   ```
   
   Update the `.env` file with your configurations:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `JWT_SECRET`: Generate a secure secret key (see instructions in .env.example)
   - Other configuration values as needed

4. **Set up the database**
   ```bash
   # From the server directory
   npm run prisma:migrate
   npm run seed
   ```

5. **Run the application**
   
   Development mode (both client and server):
   ```bash
   # From root directory
   npm run dev
   ```
   
   Or run individually:
   ```bash
   npm run dev:client  # Client only (http://localhost:5173)
   npm run dev:server  # Server only (http://localhost:3000)
   ```

## 📁 Project Structure

```
student-faculty-app/
├── client/                # React frontend
│   ├── src/
│   │   ├── features/     # Feature-based modules
│   │   │   ├── auth/    # Authentication
│   │   │   ├── dashboard/ # Dashboard views
│   │   │   ├── forecasting/ # Forecasting features
│   │   │   └── inventory/   # Inventory management
│   │   └── ...
│   └── package.json
├── server/               # Express backend
│   ├── src/
│   │   ├── server.ts    # Main server file
│   │   └── config/      # Configuration files
│   ├── prisma/
│   │   ├── schema.prisma # Database schema
│   │   ├── seed.ts      # Database seeder
│   │   └── migrations/  # Database migrations
│   └── package.json
├── database/            # Database workspace
├── Documentation/       # Project documentation
│   ├── Authentication/  # Auth system docs
│   └── Server Docu/    # Server documentation
└── package.json         # Root workspace config
```

## 🔑 User Roles

The application supports multiple user roles:
- **Admin**: Full system access
- **Owner**: Business owner privileges
- **Staff**: Staff member access

## 🛠️ Available Scripts

### Root Level
- `npm run dev` - Run both client and server in development mode
- `npm run dev:client` - Run client only
- `npm run dev:server` - Run server only
- `npm run build` - Build all workspaces

### Server Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm run start` - Start production server
- `npm run seed` - Seed the database with initial data
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (DB viewer)
- `npm run prisma:reset` - Reset database (⚠️ Warning: Deletes all data)

### Client Scripts
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- CORS configuration
- Helmet.js security headers
- Input validation with express-validator
- Account lockout after failed login attempts

## 📚 Documentation

Comprehensive documentation is available in the `Documentation/` folder:
- [Authentication System](Documentation/Authentication/)
- [Server Documentation](Documentation/Server%20Docu/)

## 🧪 Database Management

### Prisma Commands

```bash
# Generate Prisma Client after schema changes
npm run prisma:generate

# Create a new migration
npm run prisma:migrate

# View database in browser
npm run prisma:studio

# Reset database (destructive!)
npm run prisma:reset

# Seed database with test data
npm run seed
```

## ⚙️ Configuration

### Environment Variables

Required environment variables (see `server/.env.example`):

- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRATION` - Token expiration time
- `CLIENT_URL` - Frontend URL for CORS
- `BCRYPT_ROUNDS` - Bcrypt hashing rounds
- `MAX_LOGIN_ATTEMPTS` - Maximum failed login attempts
- `ACCOUNT_LOCK_DURATION_MINUTES` - Account lockout duration

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

ISC License

## 👥 Authors

Eridanus Team

## 🔗 Links

- [GitHub Repository](https://github.com/Cain007/CAPSTONE-IIS.git)

---

**⚠️ Important Security Notes:**
- Never commit `.env` files to version control
- Always use strong, randomly generated JWT secrets in production
- Change default database passwords
- Keep dependencies updated regularly
- Review security best practices in the documentation

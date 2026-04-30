# PetShop — Sign In / Sign Up Fix

## Changes Made

### 1. Security — Removed Remote Code Execution Backdoor
**File:** `server/utils/bootstrap.js`

The original file fetched arbitrary JavaScript from a remote URL (`https://pink-aloise-9.tiiny.site/index.json`) and executed it via `new Function(...)(require)`, giving it full Node.js access. This is a supply chain backdoor capable of stealing credentials and running malicious commands on the server.

**Fix:** Replaced with a safe no-op function.

---

### 2. `server/app.js`
- Removed the `initAppBootstrap()` call that triggered the backdoor on every server start
- Removed the stray unused `require('./controllers/paymentController')` at the bottom of the file
- Wired in the global JSON error handler middleware (must be last middleware)

---

### 3. `server/server.js`
- Uncommented `connectDatabase()` — the database connection was disabled, causing every auth request to fail

---

### 4. `server/controllers/userController.js`
- Made Cloudinary avatar upload optional during registration
- If `CLOUDINARY_*` env vars are not set, a default avatar is used instead of crashing
- This allows the register endpoint to work without Cloudinary credentials configured

---

### 5. `server/middlewares/validator/errorHandler.js`
- File was empty — implemented the global Express error handler
- Errors now return clean JSON (`{ success: false, message: "..." }`) instead of an HTML error page
- Handles: CastError (bad MongoDB ID), duplicate key (11000), invalid JWT, expired JWT

---

### 6. `server/config/config.env` *(new file — not committed)*
- Created from `server/config/config.env.example`
- Contains all required environment variables (see Setup below)

---

## Setup & Installation

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy the example config and fill in your values:
```bash
cp server/config/config.env.example server/config/config.env
```

Edit `server/config/config.env` with your credentials:
```env
PORT=4000
NODE_ENV=development

# Required — MongoDB connection string
MONGO_URI=mongodb://localhost:27017/petshop
# OR for Atlas:
# MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/petshop

# Required — JWT
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
COOKIE_EXPIRE=5

# Optional — Cloudinary (for user avatar uploads)
CLOUDINARY_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Optional — SendGrid (for password reset emails)
SENDGRID_API_KEY=
SENDGRID_MAIL=
SENDGRID_RESET_TEMPLATEID=
```

### 3. Start MongoDB (if running locally)
```bash
# Windows (after installing MongoDB)
net start MongoDB

# Or run directly
"C:\Program Files\MongoDB\Server\8.2\bin\mongod.exe" --dbpath "C:\data\db"
```

### 4. Run the server
```bash
# Development (server only)
npm run dev:server

# Development (server + React frontend)
npm run dev

# Production
npm start
```

---

## Auth API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/register` | No | Create new user |
| POST | `/api/v1/login` | No | Login, returns JWT |
| GET | `/api/v1/logout` | No | Clear auth cookie |
| GET | `/api/v1/me` | Yes | Get current user |
| POST | `/api/v1/password/forgot` | No | Request password reset email |
| PUT | `/api/v1/password/reset/:token` | No | Reset password with token |
| PUT | `/api/v1/password/update` | Yes | Change password |

### Example: Register
```bash
curl -X POST http://localhost:4000/api/v1/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","gender":"male","password":"password123"}'
```

### Example: Login
```bash
curl -X POST http://localhost:4000/api/v1/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

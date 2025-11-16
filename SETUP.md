# Quick Setup Guide

## Prerequisites

1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** - Install locally or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier)

## Step-by-Step Setup

### 1. Install MongoDB (if using locally)

**Windows:**
- Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
- Install and start MongoDB service

**macOS:**
```bash
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongod
```

**Or use MongoDB Atlas (Cloud - Recommended for beginners):**
- Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get connection string

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```bash
# Copy the example file
cp env.example .env
```

Edit `.env` and set:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sweet-shop
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sweet-shop
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

Start the backend:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

(Optional) Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm start
```

The frontend will open in your browser at `http://localhost:3000`

### 4. Test the Application

1. Open `http://localhost:3000`
2. Register a new account
3. Login with your credentials
4. Browse sweets (if any exist)
5. Try purchasing a sweet

### 5. Create an Admin User

To create an admin user, you can use MongoDB Compass, MongoDB shell, or a script:

**Using MongoDB Shell:**
```javascript
use sweet-shop
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

**Or register a user first, then update the role in MongoDB**

### 6. Run Tests

**Backend Tests:**
```bash
cd backend
npm test
```

**Backend Tests with Coverage:**
```bash
cd backend
npm run test:coverage
```

**Frontend Tests:**
```bash
cd frontend
npm test
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod` or check MongoDB service
- Verify connection string in `.env`
- For MongoDB Atlas, whitelist your IP address

### Port Already in Use
- Change `PORT` in backend `.env`
- Update `REACT_APP_API_URL` in frontend `.env`

### CORS Errors
- Ensure backend is running before frontend
- Check `REACT_APP_API_URL` matches backend URL

### Authentication Errors
- Clear browser localStorage
- Check `JWT_SECRET` is set in backend `.env`
- Verify token hasn't expired

## Next Steps

- Add some sweets using the admin panel
- Try searching and filtering sweets
- Test purchase and restock functionality
- Review the codebase to understand the implementation


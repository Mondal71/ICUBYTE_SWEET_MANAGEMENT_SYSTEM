# Sweet Shop Management System

A full-stack web application for managing a sweet shop inventory, built using the MERN stack (MongoDB, Express, React, Node.js). This project demonstrates Test-Driven Development (TDD), RESTful API design, and modern frontend development practices.

## 🎯 Features

### Backend (RESTful API)

- **User Authentication**: JWT-based authentication with registration and login
- **Role-based Access Control**: Admin and regular user roles
- **Sweet Management**: CRUD operations for managing sweets inventory
- **Search & Filter**: Search sweets by name, category, or price range
- **Inventory Management**: Purchase and restock functionality with quantity tracking
- **Protected Routes**: Authentication middleware for secure endpoints
- **Admin-only Operations**: Delete, update, add, and restock restricted to admins

### Frontend (React SPA)

- **Modern UI**: Responsive design with gradient themes
- **User Authentication**: Login and registration forms
- **Dashboard**: View all available sweets in a card-based layout
- **Search & Filter**: Real-time filtering by name, category, and price range
- **Purchase Functionality**: One-click purchase with automatic stock updates
- **Admin Panel**: Full CRUD interface for admins to manage inventory
- **Visual Feedback**: Stock status indicators and disabled states for out-of-stock items

## 🛠️ Technology Stack

### Backend

- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **Jest** & **Supertest** for testing
- **Express Validator** for input validation

### Frontend

- **React 18** with React Router
- **Axios** for API calls
- **Context API** for state management
- **CSS3** for styling

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd SSMS
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sweet-shop
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

**Important**: Change `JWT_SECRET` to a strong random string for production use.

Start MongoDB (if running locally):

```bash
# On macOS/Linux
mongod

# On Windows
# Start MongoDB service from Services or run:
net start MongoDB
```

Start the backend server:

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The backend API will be running on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the `frontend` directory (optional, defaults to `http://localhost:5000/api`):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the React development server:

```bash
npm start
```

The frontend application will open in your browser at `http://localhost:3000`

### 4. Running Tests

**Backend Tests:**

```bash
cd backend
npm test
```

To run tests with coverage:

```bash
npm run test:coverage
```

**Frontend Tests:**

```bash
cd frontend
npm test
```

## 📚 API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Sweets (Protected - Requires Authentication)

- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/:id` - Get a single sweet by ID
- `GET /api/sweets/search` - Search sweets (query params: `name`, `category`, `minPrice`, `maxPrice`)
- `POST /api/sweets` - Add a new sweet (Admin only)
- `PUT /api/sweets/:id` - Update a sweet (Admin only)
- `DELETE /api/sweets/:id` - Delete a sweet (Admin only)

### Inventory (Protected - Requires Authentication)

- `POST /api/sweets/:id/purchase` - Purchase a sweet (decreases quantity)
- `POST /api/sweets/:id/restock` - Restock a sweet (increases quantity, Admin only)

## 🔐 User Roles

### Regular User

- View all sweets
- Search and filter sweets
- Purchase sweets

### Admin User

- All regular user permissions
- Add new sweets
- Update existing sweets
- Delete sweets
- Restock inventory

**Note**: For development convenience, the very first user who registers will be
automatically assigned the `admin` role. After the first user, registrations will
create regular `user` accounts by default. To promote other users to admin, edit
the `role` field in the `users` collection using MongoDB Compass or `mongosh`.

## 📖 Usage

### 1. Register/Login

- Navigate to the application
- Click "Register" to create a new account
- Or click "Login" if you already have an account

### 2. Browse Sweets

- After logging in, you'll see the dashboard with all available sweets
- Use the search bar to filter by name, category, or price range

### 3. Purchase Sweets

- Click the "Purchase" button on any sweet card
- The quantity will automatically decrease

### 4. Admin Functions

- Admin users will see additional buttons (Edit, Delete, Restock)
- Click "Add New Sweet" to add a new item
- Click "Edit" to modify a sweet's details
- Click "Restock" to add more items to inventory
- Click "Delete" to remove a sweet from the inventory

## 🧪 Testing

The project follows Test-Driven Development (TDD) principles. Tests are written before implementation for the backend API.

### Backend Test Coverage

- Authentication endpoints (register, login)
- Sweet CRUD operations
- Search and filter functionality
- Purchase and restock operations
- Authorization middleware
- Input validation

### Running Tests

```bash
cd backend
npm test
```

## 📁 Project Structure

```
SSMS/
├── backend/
│   ├── __tests__/
│   │   ├── routes/
│   │   │   ├── auth.test.js
│   │   │   └── sweets.test.js
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Sweet.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── sweets.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   └── server.js
│   ├── .env.example
│   ├── jest.config.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Navbar.css
│   │   │   ├── PrivateRoute.js
│   │   │   ├── SweetCard.js
│   │   │   ├── SweetCard.css
│   │   │   ├── SweetForm.js
│   │   │   ├── SweetForm.css
│   │   │   ├── SearchBar.js
│   │   │   └── SearchBar.css
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Auth.css
│   │   │   └── Dashboard.css
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── .gitignore
└── README.md
```

## 🔧 Configuration

### Environment Variables

**Backend (.env)**

- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token signing
- `JWT_EXPIRES_IN`: Token expiration time (default: 7d)
- `NODE_ENV`: Environment mode (development/production)

**Frontend (.env)**

- `REACT_APP_API_URL`: Backend API URL (default: http://localhost:5000/api)

## 📝 Sweet Data Model

Each sweet has the following properties:

- `_id`: Unique MongoDB ID
- `name`: Sweet name (unique, required)
- `category`: One of: chocolate, candy, cake, cookie, ice-cream, other (required)
- `price`: Price in dollars (required, must be >= 0)
- `quantity`: Stock quantity (required, must be >= 0)
- `description`: Optional description
- `createdAt`: Timestamp
- `updatedAt`: Timestamp

## 🐛 Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB is running: `mongod` or check MongoDB service
- Verify the `MONGODB_URI` in `.env` is correct
- For MongoDB Atlas, ensure your IP is whitelisted

### CORS Errors

- Verify the backend is running on the correct port
- Check `REACT_APP_API_URL` matches the backend URL
- Ensure CORS middleware is enabled in the backend

### Authentication Issues

- Clear browser localStorage and login again
- Check JWT_SECRET is set in backend `.env`
- Verify token expiration settings

## 🚢 Deployment

### Backend Deployment

1. Set environment variables on your hosting platform
2. Ensure MongoDB is accessible (MongoDB Atlas recommended)
3. Deploy to platforms like Heroku, Railway, or AWS

### Frontend Deployment

1. Build the production bundle: `npm run build`
2. Deploy the `build` folder to Vercel, Netlify, or similar platforms
3. Set `REACT_APP_API_URL` to your production API URL

## 📸 Screenshots

_(Add screenshots of your application here)_

## 🤝 Contributing

This is a kata project. Feel free to fork and experiment with improvements!

## 📄 License

This project is open source and available under the MIT License.

---

## My AI Usage

### AI Tools Used

This project was developed with the assistance of **Cursor AI** (an AI-powered code editor). The following AI capabilities were leveraged throughout the development process:

### How AI Was Used

1. **Project Structure & Boilerplate Generation**

   - Used AI to generate initial project structure for both backend and frontend
   - Created boilerplate code for Express routes, React components, and configuration files
   - Generated `.gitignore` files with appropriate patterns

2. **API Endpoint Design & Implementation**

   - Discussed RESTful API endpoint structures with AI
   - Generated route handlers with proper middleware integration
   - Created authentication middleware and role-based access control logic

3. **Database Models & Schemas**

   - Used AI to design MongoDB schemas with proper validation
   - Generated Mongoose models with pre-save hooks for password hashing
   - Discussed schema relationships and indexing strategies

4. **Test-Driven Development**

   - AI helped write comprehensive test suites before implementation
   - Generated test cases for authentication, CRUD operations, and edge cases
   - Created test setup configurations for Jest and Supertest

5. **Frontend Component Development**

   - Generated React components following best practices
   - Created reusable UI components (SweetCard, SweetForm, SearchBar)
   - Implemented Context API for state management with AI assistance

6. **Styling & UI/UX**

   - Discussed responsive design patterns with AI
   - Generated CSS with modern styling approaches (gradients, transitions)
   - Implemented mobile-responsive layouts

7. **Error Handling & Validation**

   - AI helped implement comprehensive error handling
   - Generated validation logic using express-validator
   - Created user-friendly error messages

8. **Code Review & Refactoring**

   - Used AI to review code for potential bugs and improvements
   - Refactored code to follow SOLID principles
   - Optimized database queries and API responses

9. **Documentation**
   - AI assisted in writing comprehensive README documentation
   - Generated API endpoint documentation
   - Created clear setup instructions

### Reflection on AI Impact

**Positive Impacts:**

- **Speed**: Significantly accelerated development by generating boilerplate and common patterns
- **Learning**: AI explanations helped understand best practices and modern React/Node.js patterns
- **Quality**: AI suggestions helped maintain consistent code style and catch potential issues early
- **Testing**: AI-assisted in creating comprehensive test coverage, ensuring reliability

**Challenges & Considerations:**

- **Review Required**: AI-generated code always needed careful review and adaptation to project-specific requirements
- **Understanding**: Had to understand what AI generated to maintain and debug the codebase
- **Best Practices**: Verified AI suggestions against official documentation and best practices
- **Customization**: Modified AI-generated code to match project requirements and personal coding style

**Key Takeaway:**
AI served as a powerful pair programming partner, allowing focus on higher-level architecture and business logic while AI handled repetitive patterns and boilerplate. The key was maintaining an active role in the development process—understanding, reviewing, and adapting AI suggestions rather than blindly accepting them. This approach resulted in a well-structured, tested, and maintainable codebase that demonstrates both technical competency and effective use of modern development tools.

**AI Co-authorship:**
For commits where AI was significantly used, the following co-author trailer has been added:

```
Co-authored-by: Cursor AI <cursor@cursor.sh>
```

This project represents a collaborative effort between human developer expertise and AI assistance, demonstrating the modern software development workflow where AI tools augment rather than replace developer skills.

---

## 📞 Contact

For questions or feedback, please open an issue in the repository.

# Sweet Shop Management System - Project Structure

## Location

All files are located directly inside: `D:\MyProject\SSMS`

## Directory Structure

```
SSMS/
├── backend/                    # Backend API (Node.js/Express/MongoDB)
│   ├── __tests__/             # Test files
│   │   └── routes/
│   │       ├── auth.test.js
│   │       └── sweets.test.js
│   ├── src/
│   │   ├── models/            # MongoDB Models
│   │   │   ├── User.js
│   │   │   └── Sweet.js
│   │   ├── routes/            # API Routes
│   │   │   ├── auth.js
│   │   │   └── sweets.js
│   │   ├── middleware/        # Middleware
│   │   │   └── auth.js
│   │   └── server.js          # Main server file
│   ├── env.example            # Environment variables template
│   ├── jest.config.js         # Jest test configuration
│   ├── package.json           # Backend dependencies
│   └── README.md
│
├── frontend/                   # Frontend Application (React)
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/        # React Components
│   │   │   ├── Navbar.js/css
│   │   │   ├── PrivateRoute.js
│   │   │   ├── SweetCard.js/css
│   │   │   ├── SweetForm.js/css
│   │   │   └── SearchBar.js/css
│   │   ├── pages/             # Page Components
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   └── Auth.css
│   │   ├── context/           # React Context
│   │   │   └── AuthContext.js
│   │   ├── services/          # API Services
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json           # Frontend dependencies
│   └── README.md
│
├── .gitignore                 # Git ignore file
├── README.md                  # Main project documentation
├── SETUP.md                   # Setup instructions
└── PROJECT_STRUCTURE.md       # This file

```

## All Files Created Directly Inside SSMS Folder

✅ **Backend**: All backend files are in `SSMS/backend/`
✅ **Frontend**: All frontend files are in `SSMS/frontend/`
✅ **Documentation**: All docs are in `SSMS/` root
✅ **Configuration**: `.gitignore` is in `SSMS/` root

## Everything is Inside: D:\MyProject\SSMS

No files are outside this directory. Everything needed for the Sweet Shop Management System is contained within the `SSMS` folder.

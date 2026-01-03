# Learning Management System (LMS)

A full-stack Learning Management System built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring role-based access control, course management, and progress tracking.

## Features

### 🔐 Authentication & Authorization

- JWT-based authentication
- Role-based access control (Admin, Instructor, Student)
- Secure password hashing with bcrypt

### 👥 User Roles

**Admin**

- Manage all users
- Create, update, and delete courses
- View platform statistics
- Assign instructors to courses

**Instructor**

- Create and manage courses
- Upload course thumbnails and lesson videos
- View enrolled students
- Track student progress and analytics

**Student**

- Browse and search courses
- Enroll in courses
- View lessons and videos
- Track personal progress

### 📚 Course Management

- Create courses with title, description, and thumbnail
- Search and filter functionality
- Course enrollment system

### 📖 Lesson Management

- Create lessons with title, content, and video
- Ordered lessons within courses
- Access control (enrolled students only)

### 📊 Progress Tracking

- Track lesson completion
- Calculate course completion percentage
- View progress analytics (for instructors/admin)
- Last accessed timestamp

### 🎨 Modern UI

- Built with Tailwind CSS and DaisyUI
- Responsive design (mobile + desktop)
- Loading states and error handling
- Toast notifications

## Tech Stack

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
  -- **Multer** - File upload handling

### Frontend

- **Vite** - Build tool
- **React** - UI library
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **DaisyUI** - UI components
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account
- MongoDB Atlas account

### Backend Setup

1. Navigate to the backend directory:
   \`\`\`bash
   cd backend
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Configure environment variables:

   - Copy \`.env.example\` to \`.env\`
   - Update the following variables:
     - \`MONGODB_URI\` - Your MongoDB connection string
     - \`JWT_SECRET\` - A secure random string
   - (No external media provider required by default)

4. Seed the database (optional):
   \`\`\`bash
   npm run seed
   \`\`\`

This creates demo accounts:

- Admin: admin@lms.com / admin123
- Instructor: instructor@lms.com / instructor123
- Student: student@lms.com / student123

5. Start the server:
   \`\`\`bash
   npm run dev
   \`\`\`

The backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
   \`\`\`bash
   cd frontend
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

The frontend will run on http://localhost:5173

## API Endpoints

### Authentication

- \`POST /api/auth/register\` - Register a new user
- \`POST /api/auth/login\` - Login
- \`GET /api/auth/me\` - Get current user

### Users (Admin only)

- \`GET /api/users\` - Get all users (paginated)
- \`GET /api/users/:id\` - Get user by ID
- \`PUT /api/users/:id\` - Update user
- \`DELETE /api/users/:id\` - Delete user

### Courses

- \`GET /api/courses\` - Get all courses (paginated, searchable)
- \`GET /api/courses/:id\` - Get course by ID
- \`POST /api/courses\` - Create course (Admin/Instructor)
- \`PUT /api/courses/:id\` - Update course (Admin/Instructor)
- \`DELETE /api/courses/:id\` - Delete course (Admin)
- \`GET /api/courses/instructor/my\` - Get instructor's courses

### Lessons

- \`POST /api/courses/:courseId/lessons\` - Create lesson (Admin/Instructor)
- \`GET /api/courses/:courseId/lessons\` - Get course lessons (Enrolled)
- \`GET /api/lessons/:id\` - Get lesson by ID
- \`PUT /api/lessons/:id\` - Update lesson (Admin/Instructor)
- \`DELETE /api/lessons/:id\` - Delete lesson (Admin/Instructor)

### Enrollments

- \`POST /api/enrollments\` - Enroll in course (Student)
- \`GET /api/enrollments/my\` - Get my enrollments
- \`GET /api/enrollments/check/:courseId\` - Check enrollment status
- \`GET /api/enrollments/courses/:courseId\` - Get course enrollments (Instructor/Admin)
- \`DELETE /api/enrollments/:id\` - Unenroll (Admin/Student)

### Progress

- \`POST /api/progress/complete\` - Mark lesson as complete
- \`POST /api/progress/access\` - Update last accessed
- \`GET /api/progress/course/:courseId\` - Get course progress
- \`GET /api/progress/analytics/:courseId\` - Get course analytics (Instructor/Admin)

## Project Structure

\`\`\`
lms/
├── backend/
│ ├── src/
│ │ ├── config/ # Database and environment config
│ │ ├── models/ # Mongoose models
│ │ ├── controllers/ # Route controllers
│ │ ├── routes/ # API routes
│ │ ├── middlewares/ # Auth, error handling, uploads
│ │ ├── utils/ # Helper functions
│ │ └── server.js # Entry point
│ ├── .env # Environment variables
│ └── package.json
│
└── frontend/
├── src/
│ ├── api/ # API client functions
│ ├── components/ # Reusable components
│ ├── context/ # React context (Auth)
│ ├── pages/ # Page components
│ │ ├── admin/ # Admin pages
│ │ ├── instructor/ # Instructor pages
│ │ └── student/ # Student pages
│ ├── App.jsx # Main app component
│ ├── main.jsx # Entry point
│ └── index.css # Global styles
├── index.html
└── package.json
\`\`\`

## License

MIT

## Author

Built with ❤️ for learning and education

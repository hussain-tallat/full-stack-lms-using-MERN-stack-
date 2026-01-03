import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import LessonView from './pages/student/LessonView';

// Instructor Pages
import InstructorDashboard from './pages/instructor/InstructorDashboard';
import LessonManager from './pages/instructor/LessonManager';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import LessonManagement from './pages/admin/LessonManagement';

function AppRoutes() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />

        {/* Auth Routes */}
        <Route
          path="/login"
          element={user ? <Navigate to={`/${user.role}`} replace /> : <Login />}
        />
        <Route
          path="/register"
          element={user ? <Navigate to={`/${user.role}`} replace /> : <Register />}
        />

        {/* Student Routes */}
        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/lesson/:id"
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <LessonView />
            </ProtectedRoute>
          }
        />

        {/* Instructor Routes */}
        <Route
          path="/instructor"
          element={
            <ProtectedRoute allowedRoles={['instructor']}>
              <InstructorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructor/courses/:courseId/lessons"
          element={
            <ProtectedRoute allowedRoles={['instructor']}>
              <LessonManager />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/courses/:courseId/lessons"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <LessonManagement />
            </ProtectedRoute>
          }
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: '#fff',
              fontWeight: '500',
              borderRadius: '12px',
              padding: '16px',
              boxShadow: '0 10px 40px rgba(102, 126, 234, 0.3)',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#4ade80',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </AuthProvider>
    </Router>
  );
}

export default App;

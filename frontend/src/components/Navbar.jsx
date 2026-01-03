import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAdmin, isInstructor, isStudent } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-gray-900">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white shadow">📘</div>
              <span className="hidden sm:inline">LearnHub</span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium">Home</Link>
              <Link to="/courses" className="text-gray-700 hover:text-indigo-600 font-medium">Courses</Link>
              {isAdmin && <Link to="/admin" className="text-gray-700 hover:text-indigo-600 font-medium">Admin</Link>}
              {isInstructor && <Link to="/instructor" className="text-gray-700 hover:text-indigo-600 font-medium">Instructor</Link>}
              {isStudent && <Link to="/student" className="text-gray-700 hover:text-indigo-600 font-medium">Dashboard</Link>}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col text-right mr-2">
                  <span className="text-sm font-semibold text-gray-900">{user.name}</span>
                  <span className="text-xs text-gray-500 capitalize">{user.role}</span>
                </div>
                <button onClick={logout} className="btn btn-ghost btn-sm text-red-600">Logout</button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/login" className="btn btn-primary btn-sm">Login</Link>
                <Link to="/register" className="btn btn-outline btn-sm">Sign Up</Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
              onClick={() => setOpen((s) => !s)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="px-4 pt-4 pb-6 space-y-3">
            <Link to="/" onClick={() => setOpen(false)} className="block text-gray-700 font-medium">Home</Link>
            <Link to="/courses" onClick={() => setOpen(false)} className="block text-gray-700 font-medium">Courses</Link>
            {isAdmin && <Link to="/admin" onClick={() => setOpen(false)} className="block text-gray-700 font-medium">Admin</Link>}
            {isInstructor && <Link to="/instructor" onClick={() => setOpen(false)} className="block text-gray-700 font-medium">Instructor</Link>}
            {isStudent && <Link to="/student" onClick={() => setOpen(false)} className="block text-gray-700 font-medium">Dashboard</Link>}
            <div className="pt-3 border-t">
              {user ? (
                <div className="space-y-2">
                  <div className="text-sm font-semibold">{user.name}</div>
                  <div className="text-xs text-gray-500 capitalize">{user.role}</div>
                  <button onClick={() => { logout(); setOpen(false); }} className="w-full btn btn-ghost text-red-600">Logout</button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link to="/login" onClick={() => setOpen(false)} className="block btn btn-outline w-full">Sign In</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="block btn btn-primary w-full">Get Started</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

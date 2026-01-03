import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api/auth.api';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Load user on mount if token exists
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const response = await authAPI.getMe();
          // authAPI returns response.data from axios, which may be:
          // { success, message, data: user }  -> response.data.data is the user
          // or other shapes in some environments. Normalize safely.
          const me = response?.data || response?.user || response || null;
          setUser(me);
        } catch (error) {
          console.error('Error loading user:', error);
          localStorage.removeItem('token');
          setToken(null);
        }
      }
      setLoading(false);
    };

    loadUser();
  }, [token]);

  const login = async (credentials) => {
    try {
        const response = await authAPI.login(credentials);
        // Debug: log auth response shape to console for troubleshooting
        // eslint-disable-next-line no-console
        console.debug('auth.login response:', response);
        // backend returns { success, message, data: { user, token } }
        // Support multiple shapes safely
        let user = null;
        let token = null;

        const body = response?.data || response;
        if (body?.data && body.data?.user && body.data?.token) {
          user = body.data.user;
          token = body.data.token;
        } else if (body?.user && body?.token) {
          user = body.user;
          token = body.token;
        }

        if (!user || !token) {
          throw new Error('Invalid authentication response from server');
        }

        localStorage.setItem('token', token);
        setToken(token);
        setUser(user);

      toast.success('Login successful!');
      return { success: true, user };
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const register = async (userData) => {
    try {
        const response = await authAPI.register(userData);
        let user = null;
        let token = null;

        const body = response?.data || response;
        if (body?.data && body.data?.user && body.data?.token) {
          user = body.data.user;
          token = body.data.token;
        } else if (body?.user && body?.token) {
          user = body.user;
          token = body.token;
        }

        if (!user || !token) {
          throw new Error('Invalid registration response from server');
        }

        localStorage.setItem('token', token);
        setToken(token);
        setUser(user);

      toast.success('Registration successful!');
      return { success: true, user };
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    toast.success('Logged out successfully');
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isInstructor: user?.role === 'instructor',
    isStudent: user?.role === 'student',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import MainLayout from './components/MainLayout';
import Navbar from './components/Navbar'; // Import Navbar directly for Auth pages if needed, or use MainLayout logic

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import HowItWorks from './pages/HowItWorks';
import Contact from './pages/Contact';

// Auth Pages
import Login from './pages/Login';
import Register from './pages/Register';
import LoginSuccess from './pages/LoginSuccess';

// Protected Pages
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import ComplaintSubmission from './pages/ComplaintSubmission';
import DepartmentDashboard from './pages/DepartmentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import WorkerDashboard from './pages/WorkerDashboard';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Wrapper to apply MainLayout to specific routes
const LayoutWrapper = ({ children }) => {
  return <MainLayout>{children}</MainLayout>;
}

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public Routes with MainLayout */}
      <Route path="/" element={<LayoutWrapper><Home /></LayoutWrapper>} />
      <Route path="/about" element={<LayoutWrapper><About /></LayoutWrapper>} />
      <Route path="/how-it-works" element={<LayoutWrapper><HowItWorks /></LayoutWrapper>} />
      <Route path="/contact" element={<LayoutWrapper><Contact /></LayoutWrapper>} />

      {/* Auth Routes - No Navbar */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route
        path="/login-success"
        element={
          <ProtectedRoute>
            <LoginSuccess />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Role-Based Dashboards */}
      <Route
        path="/department-dashboard"
        element={
          <ProtectedRoute>
            <DepartmentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/worker-dashboard"
        element={
          <ProtectedRoute>
            <WorkerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/complaint/new"
        element={
          <ProtectedRoute>
            <ComplaintSubmission />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;

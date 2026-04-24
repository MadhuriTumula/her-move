import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppLayout } from './components/AppLayout';

// Pages
import Home from './pages/Home';
import Auth from './pages/Auth';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import Mentorship from './pages/Mentorship';
import CareerCenter from './pages/CareerCenter';
import CoffeeCorner from './pages/CoffeeCorner';
import GameZone from './pages/GameZone';
import ChapterPage from './pages/Chapter';
import Profile from './pages/Profile';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { currentUser, loading, userData } = useAuth();
  
  if (loading) return <div className="h-screen w-screen flex items-center justify-center font-serif italic text-brand-primary">Loading Her Move...</div>;
  if (!currentUser) return <Navigate to="/auth" />;
  
  // If user is a visitor (not onboarded), force onboarding unless they are on the onboarding page
  if (userData?.role === 'visitor' && window.location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" />;
  }

  return <>{children}</>;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />

      {/* Protected Routes */}
      <Route path="/onboarding" element={
        <ProtectedRoute>
          <Onboarding />
        </ProtectedRoute>
      } />
      
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <AppLayout><Dashboard /></AppLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/chapter" element={
        <ProtectedRoute>
          <AppLayout><ChapterPage /></AppLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/events" element={
        <ProtectedRoute>
          <AppLayout><Events /></AppLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/mentorship" element={
        <ProtectedRoute>
          <AppLayout><Mentorship /></AppLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/career" element={
        <ProtectedRoute>
          <AppLayout><CareerCenter /></AppLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/coffee" element={
        <ProtectedRoute>
          <AppLayout><CoffeeCorner /></AppLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/game" element={
        <ProtectedRoute>
          <AppLayout><GameZone /></AppLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/profile" element={
        <ProtectedRoute>
          <AppLayout><Profile /></AppLayout>
        </ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

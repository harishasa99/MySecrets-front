import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import VerifyEmail from './components/VerifyEmail';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import { useAuth } from './contexts/AuthContext';
import './App.css';

function AppContent() {
  const { user, loading } = useAuth();
  const [view, setView] = useState('login');

  if (loading) {
    return <div className="loading">Učitavanje...</div>;
  }

  const path = window.location.pathname;
  const search = window.location.search;

  if (path === '/verify-email' || search.includes('token=')) {
    return <VerifyEmail />;
  }

  if (path === '/reset-password' || (search.includes('token=') && path !== '/verify-email')) {
    return <ResetPassword />;
  }

  if (user) {
    return <Dashboard />;
  }

  if (view === 'register') {
    return <Register onSwitchToLogin={() => setView('login')} />;
  }

  if (view === 'forgot-password') {
    return <ForgotPassword onBack={() => setView('login')} />;
  }

  return (
    <Login
      onSwitchToRegister={() => setView('register')}
      onSwitchToForgotPassword={() => setView('forgot-password')}
    />
  );
}

function App() {
  return (
    <AuthProvider>
      <div className="container">
        <AppContent />
      </div>
    </AuthProvider>
  );
}

export default App;

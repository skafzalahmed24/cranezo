import React, { useState, useEffect } from 'react';
import AuthLayout from './layouts/AuthLayout';
import { LoginPage, ForgotPasswordPage } from './pages';
import SiteRouter, { SITE_PATHS } from './site/SiteRouter';
import DashboardLayout from './components/dashboard/DashboardLayout';
import { AUTH_EXPIRED_EVENT } from './utils/api';
import OwnerPortal from './owner/OwnerPortal';
import { navigateTo, usePath } from './utils/router';

// where to go after signing in: the page that was asked for before the login screen came up
const RETURN_KEY = 'cranezo_return';
const rememberPage = () => {
  const { pathname, search } = window.location;
  if (pathname.startsWith('/admin') && !['/admin/login', '/admin/forgot-password'].includes(pathname)) sessionStorage.setItem(RETURN_KEY, pathname + search);
};

function SignInFirst() {
  useEffect(() => {
    rememberPage();
    navigateTo('/admin/login', { replace: true });
  }, []);
  return null;
}

function App() {
  const currentPath = usePath();

  const [userSession, setUserSession] = useState(() => {
    try {
      const saved = localStorage.getItem('cranezo_admin');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const navigate = (path) => {
    navigateTo(path);
    window.scrollTo(0, 0);
  };

  const handleLoginSuccess = (userData) => {
    setUserSession(userData);
    const back = sessionStorage.getItem(RETURN_KEY);
    sessionStorage.removeItem(RETURN_KEY);
    navigate(back || '/admin/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('cranezo_token');
    localStorage.removeItem('cranezo_admin');
    setUserSession(null);
    sessionStorage.removeItem(RETURN_KEY);
    navigate('/admin/login');
  };

  // The API answered 401 (token expired or invalid): drop the session and show the login page
  useEffect(() => {
    const onAuthExpired = () => {
      rememberPage();
      setUserSession(null);
      navigateTo('/admin/login', { replace: true });
    };
    window.addEventListener(AUTH_EXPIRED_EVENT, onAuthExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, onAuthExpired);
  }, []);

  // Route 1: the public website: Home, About, Contact, Privacy and Terms
  const sitePath = currentPath.length > 1 ? currentPath.replace(/\/+$/, '') : currentPath;
  if (SITE_PATHS.includes(sitePath)) {
    return <SiteRouter path={sitePath} onNavigate={navigate} />;
  }

  // the owner's website: owners and their employees (sub-admins)
  if (currentPath === '/owner' || currentPath.startsWith('/owner/')) {
    return <OwnerPortal onNavigate={navigate} />;
  }

  // everything below is the admin panel
  document.title = 'Cranezo | Admin Portal';

  // Route 2: the admin panel. Every page has its own address: /admin/<page> (and /admin/<list>/<id>)
  const isAdminPage = (currentPath === '/admin' || currentPath.startsWith('/admin/'))
    && !['/admin/login', '/admin/forgot-password'].includes(sitePath);
  if (isAdminPage) {
    // If not logged in, show the login page and come back here afterwards
    if (!localStorage.getItem('cranezo_token')) return <SignInFirst />;

    return (
      <DashboardLayout
        userSession={
          userSession || {
            name: 'Admin',
            role: 'Super Admin',
            email: 'superadmin@cranezo.com',
          }
        }
        onLogout={handleLogout}
      />
    );
  }

  // Route 3: Forgot Password at "/admin/forgot-password"
  if (currentPath === '/admin/forgot-password') {
    return (
      <AuthLayout onLogoClick={() => navigate('/')}>
        <ForgotPasswordPage
          onNavigateToLogin={() => navigate('/admin/login')}
        />
      </AuthLayout>
    );
  }

  // Route 4: Admin Login at "/admin/login" (default for all /admin routes)
  return (
    <AuthLayout onLogoClick={() => navigate('/')}>
      <LoginPage
        onNavigateToForgotPassword={() => navigate('/admin/forgot-password')}
        onLoginSuccess={handleLoginSuccess}
      />
    </AuthLayout>
  );
}

export default App;

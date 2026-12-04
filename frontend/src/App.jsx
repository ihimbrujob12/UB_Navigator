import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Application Pages
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { Establishments } from './pages/Establishments';
import { Departments } from './pages/Departments';
import { Programmes } from './pages/Programmes';
import { GuideDetail } from './pages/GuideDetail';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { MyGuides } from './pages/MyGuides';
import { AdminPanel } from './pages/AdminPanel';

/**
 * Automatically scrolls the viewport to the top whenever the route changes.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

/**
 * Full-screen loading spinner shown while Firebase Auth restores the user's session.
 */
const AuthLoader = () => (
  <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-slate-50">
    <div className="w-10 h-10 border-4 border-ub-blue-600 border-t-transparent rounded-full animate-spin" />
    <p className="text-xs font-semibold text-slate-500">Checking authentication session...</p>
  </div>
);

/**
 * ProtectedRoute:
 * Blocks unauthenticated visitors from viewing the Home page or any internal page.
 * Unauthenticated users are redirected immediately to /login (preserving their target URL).
 */
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <AuthLoader />;

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

/**
 * GuestOnlyRoute:
 * Used on /login and /register so already-authenticated users go straight to the Home page (/).
 */
const GuestOnlyRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <AuthLoader />;

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

/**
 * AdminRoute:
 * Restricts the /admin control panel to users whose Firestore role is ADMIN or SUPER_ADMIN.
 */
const AdminRoute = ({ children }) => {
  const { user, isAdmin, loading } = useAuth();

  if (loading) return <AuthLoader />;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

/**
 * Main layout shell:
 * Hides Navbar and Footer on Login/Register screens when not signed in,
 * so the authentication screen is the very first thing displayed to new visitors.
 */
const AppLayout = () => {
  const { user } = useAuth();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Only render site navigation bar after the user has signed in */}
      {user && <Navbar />}

      <main className="flex-1">
        <Routes>
          {/* Authentication Routes (Entry point for unauthenticated visitors) */}
          <Route
            path="/login"
            element={
              <GuestOnlyRoute>
                <Login />
              </GuestOnlyRoute>
            }
          />
          <Route
            path="/register"
            element={
              <GuestOnlyRoute>
                <Register />
              </GuestOnlyRoute>
            }
          />

          {/* Protected Application Routes — require Sign In / Sign Up first */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/explore"
            element={
              <ProtectedRoute>
                <Explore />
              </ProtectedRoute>
            }
          />
          <Route
            path="/establishments"
            element={
              <ProtectedRoute>
                <Establishments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/departments"
            element={
              <ProtectedRoute>
                <Departments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/programmes"
            element={
              <ProtectedRoute>
                <Programmes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/guides/:slug"
            element={
              <ProtectedRoute>
                <GuideDetail />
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
          <Route
            path="/my-guides"
            element={
              <ProtectedRoute>
                <MyGuides />
              </ProtectedRoute>
            }
          />

          {/* Admin-Only Management Panel */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminPanel />
              </AdminRoute>
            }
          />

          {/* Unknown paths redirect to Home (which redirects to /login if not signed in) */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Only render site footer after the user has signed in */}
      {user && <Footer />}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppLayout />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

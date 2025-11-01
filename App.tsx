
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
// FIX: The `useAuth` hook is defined in `hooks/useAuth.tsx` and should be imported from there.
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import PredictionPage from './pages/PredictionPage';
import ResultsPage from './pages/ResultsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import Navbar from './components/Navbar';
import { Role } from './types';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Main />
      </HashRouter>
    </AuthProvider>
  );
};

const Main: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-academic-gray-light font-sans">
      {user && <Navbar />}
      <main className="p-4 md:p-8">
        <Routes>
          <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/" />} />
          <Route path="/signup" element={!user ? <SignupPage /> : <Navigate to="/" />} />
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                {user?.role === Role.Admin ? <Navigate to="/admin" /> : <DashboardPage />}
              </ProtectedRoute>
            } 
          />
          <Route path="/predict" element={<ProtectedRoute><PredictionPage /></ProtectedRoute>} />
          <Route path="/results" element={<ProtectedRoute><ResultsPage /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminRoute><AdminDashboardPage /></AdminRoute>} />
          <Route path="*" element={<Navigate to={user ? '/' : '/login'} />} />
        </Routes>
      </main>
    </div>
  );
}

interface ProtectedRouteProps {
  children: React.ReactElement;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
      return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }
  return user ? children : <Navigate to="/login" />;
};

const AdminRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) {
        return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }
    return user && user.role === Role.Admin ? children : <Navigate to="/" />;
};


export default App;

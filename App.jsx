import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { ClientPortalLayout } from './components/ClientPortalLayout';
import { Dashboard } from './pages/client-portal/Dashboard';
import { ProjectDetails } from './pages/client-portal/ProjectDetails';
import { InvoiceDetails } from './pages/client-portal/InvoiceDetails';

import { mockUser } from './data/mockData';

const Login = () => {
  const { login } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="glass-card text-center max-w-sm w-full">
        <h2 className="mb-4">Company Login</h2>
        <p className="text-muted mb-6">Sign in to access your client portal.</p>
        <button 
          className="btn btn-primary w-full"
          onClick={() => {
            login(mockUser);
            window.location.href = '/client-portal/dashboard';
          }}
        >
          Sign In as {mockUser.name} (Client)
        </button>
      </div>
    </div>
  );
};

const Unauthorized = () => (
  <div className="flex flex-col items-center justify-center min-h-screen">
    <div className="glass-card text-center">
      <h2 className="text-danger mb-4">Access Denied</h2>
      <p className="text-muted mb-6">You do not have permission to view this page.</p>
      <a href="/login" className="btn btn-primary">Return to Login</a>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/client-portal/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          
          {/* Protected Client Portal Routes */}
          <Route element={<ProtectedRoute requiredRole="CLIENT" />}>
            <Route path="/client-portal" element={<ClientPortalLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="projects/:id" element={<ProjectDetails />} />
              <Route path="invoices/:id" element={<InvoiceDetails />} />
            </Route>
          </Route>
          
          <Route path="*" element={<Navigate to="/client-portal/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
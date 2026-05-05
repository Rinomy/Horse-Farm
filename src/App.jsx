import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Rentals from './pages/Rentals';
import Inventory from './pages/Inventory';
import Login from './pages/Login';
import Horses from './pages/Horses';
import Clients from './pages/Clients';
import { StableProvider } from './context/StableContext';
import { AuthProvider, useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  
  return children;
};

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <StableProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            {/* Farmer (Admin) & General Routes */}
            <Route path="/" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
            <Route path="/rentals" element={<ProtectedRoute><Layout><Rentals /></Layout></ProtectedRoute>} />
            
            {/* Roles: Farmer, Worker */}
            <Route path="/inventory" element={<ProtectedRoute allowedRoles={['Farmer', 'Worker']}><Layout><Inventory /></Layout></ProtectedRoute>} />
            <Route path="/horses" element={<ProtectedRoute allowedRoles={['Farmer', 'Worker']}><Layout><Horses /></Layout></ProtectedRoute>} />
            
            {/* Roles: Farmer only */}
            <Route path="/clients" element={<ProtectedRoute allowedRoles={['Farmer']}><Layout><Clients /></Layout></ProtectedRoute>} />
          </Routes>
        </Router>
      </StableProvider>
    </AuthProvider>
  );
};

export default App;

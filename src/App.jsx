import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/admin/ProtectedRoute';

// Páginas públicas
import HomePage from './pages/HomePage';
import PropertyDetailPage from './pages/PropertyDetailPage';

// Páginas admin
import LoginPage from './pages/admin/LoginPage';
import RegisterPage from './pages/admin/RegisterPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import PropertyForm from './pages/admin/PropertyForm';
import ContactsList from './pages/admin/ContactsList';
import { Toaster } from '@/components/ui/toaster';
import InactiveProperties from './pages/admin/InactiveProperties';


function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* ============================================ */}
          {/* RUTAS PÚBLICAS - SIN AUTENTICACIÓN */}
          {/* ============================================ */}
          <Route path="/" element={<HomePage />} />
          <Route path="/propiedad/:id" element={<PropertyDetailPage />} />

          {/* ============================================ */}
          {/* RUTAS DE AUTENTICACIÓN */}
          {/* ============================================ */}
          <Route path="/admin/login" element={<LoginPage />} />

          {/* ============================================ */}
          {/* RUTAS PROTEGIDAS - SOLO ADMIN */}
          {/* ============================================ */}
          <Route
            path="/admin/register"
            element={
              <ProtectedRoute>
                <RegisterPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/properties/new"
            element={
              <ProtectedRoute>
                <PropertyForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/properties/edit/:id"
            element={
              <ProtectedRoute>
                <PropertyForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/contacts"
            element={
              <ProtectedRoute>
                <ContactsList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/properties/inactive"
            element={
              <ProtectedRoute>
                <InactiveProperties />
              </ProtectedRoute>
            }
          />
        </Routes>
        <Toaster />
      </Router>
    </AuthProvider>
  );
}

export default App;

import React from 'react';
import { Helmet } from 'react-helmet';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from '@/pages/HomePage';
import PropertyDetailPage from '@/pages/PropertyDetailPage';
import { Toaster } from '@/components/ui/toaster';
import WhatsAppButton from '@/components/WhatsAppButton';

function App() {
  return (
    <Router>
      <Helmet>
        <title>Gaston Verde - Negocios Inmobiliarios - Inmobiliaria en Concordia, Entre Ríos</title>
        <meta name="description" content="Encuentra tu propiedad ideal en Concordia, Entre Ríos. Casas, departamentos, terrenos y galpones en venta y alquiler." />
      </Helmet>
      <div className="min-h-screen bg-neutral-200">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/propiedad/:id" element={<PropertyDetailPage />} />
        </Routes>
        <WhatsAppButton />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;

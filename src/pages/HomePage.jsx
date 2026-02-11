
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import PropertySearch from '@/components/PropertySearch';
import Footer from '@/components/Footer';
import AdvisorySection from '@/components/AdvisorySection';
import WhatsAppButton from '../components/WhatsAppButton';


function HomePage() {
  const [searchFilters, setSearchFilters] = useState({
    transactionType: 'all',
    propertyType: 'all'
  });

  return (
    <>
      <Helmet>
        <title>Gaston Verde - Negocios Inmobiliarios - Inmobiliaria en Concordia, Entre Ríos</title>
        <meta name="description" content="Encuentra tu propiedad ideal en Concordia, Entre Ríos. Casas, departamentos, terrenos y galpones en venta y alquiler." />
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <HeroSection onSearchChange={setSearchFilters} />
        <AboutSection />
        <PropertySearch filters={searchFilters} />
        <AdvisorySection />
        <WhatsAppButton />

        <Footer />
      </div>
    </>
  );
}

export default HomePage;

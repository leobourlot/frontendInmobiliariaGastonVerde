
import React from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ImagenFondo from '/gastonVerde6.svg'

function HeroSection({ onSearchChange }) {
  const scrollToProperties = () => {
    const element = document.getElementById('properties-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    // <section className="relative text-white py-20 overflow-hidden pb-48 bg-gradient-to-br from-gray-100 via-gray-400 to-green-900
    <section className="relative text-white py-20 overflow-hidden pb-48 bg-green-800
    ">

      <img
        src={ImagenFondo}
        alt=""
        className="absolute inset-0 w-full h-full object-fill opacity-100 py-4"
      />

      <div className="container mx-auto px-4 relative z-10 text-gray-900">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Encuentra tu hogar ideal en Concordia
          </h2>
          <p className="text-xl md:text-2xl mb-8 ">
            La mejor selección de propiedades en Entre Ríos.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          > */}

        </motion.div>
        {/* </motion.div> */}
      </div>
      

      {/* <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F9FAFB" />
        </svg>
      </div> */}
    </section>
  );
}

export default HeroSection;

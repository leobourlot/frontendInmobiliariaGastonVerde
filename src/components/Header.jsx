
import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Phone, Mail } from 'lucide-react';
import logo from '/logo.svg'

function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-3"
          >
            <div className="p-2 rounded-lg">
              <img src={logo} className="h-16 w-16 text-white border-none" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gaston Verde - Negocios Inmobiliarios</h1>
              <p className="text-sm text-gray-600">Concordia, Entre Ríos</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden md:flex items-center space-x-6"
          >
            <div className="flex items-center space-x-2 text-gray-700">
              <Phone className="h-5 w-5 text-green-700" />
              <span className="font-medium">+54 9 3454 98-5888</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-700">
              <Mail className="h-5 w-5 text-green-700" />
              <span className="font-medium">info@gastonverde.com</span>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}

export default Header;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Phone, Mail, LogIn, LayoutDashboard, Menu, X, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '../context/AuthContext';
import logo from '/logo.svg';

function Header() {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowMenu(false);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="p-2 rounded-lg">
              <img src={logo} className="h-16 w-16 text-white border-none" alt="Logo" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gastón Verde - Negocios Inmobiliarios</h1>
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
              <span className="font-medium text-nowrap">+54 9 3454 98-5888</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-700">
              <Mail className="h-5 w-5 text-green-700" />
              <span className="font-medium text-nowrap">gastonverdeinmobiliaria@gmail.com</span>
            </div>

            {isAuthenticated ? (
              <div className="relative">
                <Button
                  onClick={() => setShowMenu(!showMenu)}
                  className="bg-green-700 hover:bg-green-800 text-white"
                >
                  <User className="mr-2 h-4 w-4" />
                  {user?.fullName || user?.username}
                </Button>

                <AnimatePresence>
                  {showMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-50"
                    >
                      <button
                        onClick={() => {
                          navigate('/admin');
                          setShowMenu(false);
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2"
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        <span>Panel Admin</span>
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2 text-red-600"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Cerrar Sesión</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Button
                onClick={() => navigate('/admin/login')}
                variant="outline"
                className="border-green-700 text-green-700 hover:bg-green-50"
              >
                <LogIn className="mr-2 h-4 w-4" />
                Iniciar Sesión
              </Button>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="md:hidden"
          >
            {isAuthenticated ? (
              <Button
                onClick={() => navigate('/admin')}
                size="sm"
                className="bg-green-700 hover:bg-green-800 text-white"
              >
                <Menu className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={() => navigate('/admin/login')}
                size="sm"
                variant="outline"
                className="border-green-700 text-green-700"
              >
                <LogIn className="h-4 w-4" />
              </Button>
            )}
          </motion.div>
        </div>
      </div>
    </header>
  );
}

export default Header;
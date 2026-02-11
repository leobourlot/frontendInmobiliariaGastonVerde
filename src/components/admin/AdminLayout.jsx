import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, Home, PlusCircle, Menu, X, UserPlus, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '../../context/AuthContext';
import logo from '/logo.svg';

function AdminLayout({ children }) {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    const menuItems = [
        { path: '/admin', icon: Home, label: 'Dashboard' },
        { path: '/admin/properties/new', icon: PlusCircle, label: 'Nueva Propiedad' },
        { path: '/admin/properties/inactive', icon: EyeOff, label: 'Propiedades Inactivas' },
        { path: '/admin/register', icon: UserPlus, label: 'Registrar Usuario' },
    ];

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <header className="bg-white shadow-md sticky top-0 z-40">
                <div className="px-4 py-3 md:py-4">
                    <div className="flex items-center justify-between">
                        {/* Logo y título */}
                        <div className="flex items-center space-x-2 md:space-x-3">
                            {/* Botón menú móvil */}
                            <button
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
                            >
                                {sidebarOpen ? (
                                    <X className="h-6 w-6 text-gray-700" />
                                ) : (
                                    <Menu className="h-6 w-6 text-gray-700" />
                                )}
                            </button>

                            <img src={logo} className="h-10 w-10 md:h-12 md:w-12" alt="Logo" />
                            <div className="hidden sm:block">
                                <h1 className="text-base md:text-xl font-bold text-gray-900">
                                    Panel de Administración
                                </h1>
                                <p className="text-xs md:text-sm text-gray-600">Gastón Verde Inmobiliaria</p>
                            </div>
                        </div>

                        {/* Usuario y logout */}
                        <div className="flex items-center space-x-2 md:space-x-4">
                            <span className="hidden md:inline-block text-sm md:text-base text-gray-700">
                                Hola, {user?.fullName || user?.username || 'Usuario'}
                            </span>
                            <Button
                                onClick={handleLogout}
                                variant="outline"
                                size="sm"
                                className="text-red-600 hover:bg-red-50 text-xs md:text-sm"
                            >
                                <LogOut className="h-4 w-4 md:mr-2" />
                                <span className="hidden md:inline">Cerrar Sesión</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex relative">
                {/* Overlay para móvil */}
                {sidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}

                {/* Sidebar */}
                <aside
                    className={`
            fixed lg:sticky top-[57px] md:top-[65px] left-0 z-40
            w-64 bg-white shadow-md h-[calc(100vh-57px)] md:h-[calc(100vh-65px)]
            transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            lg:translate-x-0
          `}
                >
                    <nav className="p-4 space-y-2">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;

                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setSidebarOpen(false)}
                                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                        ? 'bg-green-700 text-white'
                                        : 'text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    <Icon className="h-5 w-5" />
                                    <span className="font-medium">{item.label}</span>
                                </Link>
                            );
                        })}

                        <div className="pt-2 border-t border-gray-200">
                            <Link
                                to="/"
                                onClick={() => setSidebarOpen(false)}
                                className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                            >
                                <Home className="h-5 w-5" />
                                <span className="font-medium">Ver Sitio Web</span>
                            </Link>
                        </div>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-4 md:p-6 lg:p-8 w-full lg:w-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
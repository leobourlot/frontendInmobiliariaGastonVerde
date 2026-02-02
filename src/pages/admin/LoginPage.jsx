import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, User, Lock, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import logo from '/logo.svg';

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const result = await login(username, password);

        if (result.success) {
            toast({
                title: "¡Bienvenido!",
                description: "Inicio de sesión exitoso",
            });
            navigate('/admin');
        } else {
            toast({
                title: "Error",
                description: result.error,
                variant: "destructive",
            });
        }

        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-300 to-green-800 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md"
            >
                <div className="text-center mb-8">
                    <img src={logo} className="h-20 w-20 mx-auto mb-4" alt="Logo" />
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Iniciar Sesión
                    </h1>
                    <p className="text-gray-600">Panel de Administración</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Usuario
                        </label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none transition-colors"
                                placeholder="Ingresa tu usuario"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Contraseña
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none transition-colors"
                                placeholder="Ingresa tu contraseña"
                                required
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-green-700 hover:bg-green-800 text-white py-3 text-lg font-semibold transition-all"
                    >
                        {isLoading ? 'Ingresando...' : (
                            <>
                                <LogIn className="mr-2 h-5 w-5" />
                                Iniciar Sesión
                            </>
                        )}
                    </Button>
                </form>

                {/* Botón para volver al inicio - Dentro de la tarjeta */}
                <div className="mt-6 text-center border-t pt-4">
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/')}
                        className="text-gray-800 hover:text-gray-900 hover:bg-gray-100"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Volver al sitio web
                    </Button>
                </div>
            </motion.div>
        </div>
    );
}

export default LoginPage;
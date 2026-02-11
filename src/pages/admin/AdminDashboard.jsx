import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, TrendingUp, Eye, Edit, Trash2, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import { propertyAPI } from '../../services/api';

function AdminDashboard() {
    const [properties, setProperties] = useState([]);
    const [stats, setStats] = useState({
        totalProperties: 0,
        activeProperties: 0,
        inactiveProperties: 0,
    });
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();
    const { toast } = useToast();

    // Obtener la URL base quitando /api para las imágenes
    const apiUrl = import.meta.env.VITE_API_URL;
    const baseImageUrl = apiUrl.replace('/api', '');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const propertiesData = await propertyAPI.getAll();
            setProperties(propertiesData);

            setStats({
                totalProperties: propertiesData.length,
                activeProperties: propertiesData.filter(p => p.isActive).length,
                inactiveProperties: propertiesData.filter(p => !p.isActive).length,
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudieron cargar los datos",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('¿Estás seguro de eliminar esta propiedad?')) return;

        try {
            await propertyAPI.delete(id);
            toast({
                title: "¡Eliminada!",
                description: "Propiedad eliminada exitosamente",
            });
            loadData();
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudo eliminar la propiedad",
                variant: "destructive",
            });
        }
    };

    const statCards = [
        {
            icon: Home,
            label: 'Total Propiedades',
            value: stats.totalProperties,
            color: 'blue',
        },
        {
            icon: TrendingUp,
            label: 'Propiedades Activas',
            value: stats.activeProperties,
            color: 'green',
        },
        {
            icon: EyeOff,
            label: 'Propiedades Inactivas',
            value: stats.inactiveProperties,
            color: 'gray',
            clickable: true,
            path: '/admin/properties/inactive'
        },
    ];

    if (isLoading) {
        return (
            <AdminLayout>
                <div className="text-center py-12">
                    <p className="text-gray-600">Cargando...</p>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <div className="space-y-6 md:space-y-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Dashboard</h1>
                        <p className="text-sm md:text-base text-gray-600 mt-1">
                            Gestiona tus propiedades
                        </p>
                    </div>
                    <Button
                        onClick={() => navigate('/admin/properties/new')}
                        className="bg-green-700 hover:bg-green-800 w-full sm:w-auto"
                    >
                        <span className="text-sm md:text-base text-white">Nueva Propiedad</span>
                    </Button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {statCards.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                onClick={() => stat.clickable && navigate(stat.path)}
                                className={`bg-white rounded-xl shadow-lg p-4 md:p-6 ${stat.clickable ? 'cursor-pointer hover:shadow-xl transition-shadow' : ''
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs md:text-sm text-gray-600 mb-1">{stat.label}</p>
                                        <p className="text-xl md:text-2xl font-bold text-gray-900">{stat.value}</p>
                                        {stat.clickable && stat.value > 0 && (
                                            <p className="text-xs text-green-600 mt-1">Ver detalles →</p>
                                        )}
                                    </div>
                                    <div className={`p-2 md:p-3 bg-${stat.color}-100 rounded-lg`}>
                                        <Icon className={`h-5 w-5 md:h-6 md:w-6 text-${stat.color}-600`} />
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Properties Table/Cards */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="px-4 md:px-6 py-3 md:py-4 border-b border-gray-200">
                        <h2 className="text-lg md:text-xl font-bold text-gray-900">Propiedades Recientes</h2>
                    </div>

                    {/* Vista de tabla para desktop */}
                    <div className="hidden md:block overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Propiedad
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Tipo
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Precio
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Estado
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Acciones
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {properties.slice(0, 10).map((property) => (
                                    <tr key={property.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                {property.media?.[0] && (
                                                    <img
                                                        src={`${baseImageUrl}${property.media[0].url}`}
                                                        alt={property.title}
                                                        className="h-12 w-12 rounded object-cover mr-3"
                                                    />
                                                )}
                                                <div>
                                                    <p className="font-medium text-gray-900">{property.title}</p>
                                                    <p className="text-sm text-gray-600">{property.location}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{property.type}</td>
                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                            {property.salePrice ? `USD ${parseFloat(property.salePrice).toLocaleString()}` :
                                                property.rentPrice ? `$ ${parseFloat(property.rentPrice).toLocaleString()}` : '-'}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${property.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                                }`}>
                                                {property.isActive ? 'Activa' : 'Inactiva'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex space-x-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => navigate(`/propiedad/${property.id}`)}
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => navigate(`/admin/properties/edit/${property.id}`)}
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="text-red-600 hover:bg-red-50"
                                                    onClick={() => handleDelete(property.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Vista de cards para móvil */}
                    <div className="md:hidden divide-y divide-gray-200">
                        {properties.slice(0, 10).map((property) => (
                            <div key={property.id} className="p-4 hover:bg-gray-50">
                                <div className="flex gap-3">
                                    {property.media?.[0] && (
                                        <img
                                            src={`${baseImageUrl}${property.media[0].url}`}
                                            alt={property.title}
                                            className="h-20 w-20 rounded object-cover flex-shrink-0"
                                        />
                                    )}
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-medium text-gray-900 truncate">{property.title}</h3>
                                        <p className="text-sm text-gray-600 truncate">{property.location}</p>
                                        <p className="text-sm text-gray-600">{property.type}</p>
                                        <p className="text-sm font-medium text-green-700 mt-1">
                                            {property.salePrice ? `USD ${parseFloat(property.salePrice).toLocaleString()}` :
                                                property.rentPrice ? `$ ${parseFloat(property.rentPrice).toLocaleString()}` : '-'}
                                        </p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${property.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                                }`}>
                                                {property.isActive ? 'Activa' : 'Inactiva'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2 mt-3">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="flex-1"
                                        onClick={() => navigate(`/propiedad/${property.id}`)}
                                    >
                                        <Eye className="h-4 w-4 mr-1" />
                                        <span className="text-xs">Ver</span>
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="flex-1"
                                        onClick={() => navigate(`/admin/properties/edit/${property.id}`)}
                                    >
                                        <Edit className="h-4 w-4 mr-1" />
                                        <span className="text-xs">Editar</span>
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="flex-1 text-red-600 hover:bg-red-50"
                                        onClick={() => handleDelete(property.id)}
                                    >
                                        <Trash2 className="h-4 w-4 mr-1" />
                                        <span className="text-xs">Eliminar</span>
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

export default AdminDashboard;
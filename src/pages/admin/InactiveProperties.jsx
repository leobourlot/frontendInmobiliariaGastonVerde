import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Edit, RotateCcw, Trash2, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import { propertyAPI } from '../../services/api';

function InactiveProperties() {
    const [properties, setProperties] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();
    const { toast } = useToast();

    useEffect(() => {
        loadInactiveProperties();
    }, []);

    const loadInactiveProperties = async () => {
        setIsLoading(true);
        try {
            const allProperties = await propertyAPI.getAllInactives();
            console.log('Todas las propiedades inactivas:', allProperties);

            // Filtrar por isActive (del backend) que puede venir como 0 o false
            const inactive = allProperties.filter(p => {
                // Verificar tanto isActive como isActiva por si acaso
                const active = p.isActive !== undefined ? p.isActive : p.isActiva;
                return !active || active === 0 || active === false;
            });

            console.log('Propiedades inactivas filtradas:', inactive);
            setProperties(inactive);
        } catch (error) {
            console.error('Error al cargar propiedades:', error);
            toast({
                title: "Error",
                description: "No se pudieron cargar las propiedades inactivas",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('¿Estás seguro de eliminar esta propiedad? Esta acción no se puede deshacer.')) return;

        try {
            await propertyAPI.delete(id);
            toast({
                title: "¡Eliminada!",
                description: "Propiedad eliminada exitosamente",
            });
            loadInactiveProperties();
        } catch (error) {
            console.error('Error al eliminar:', error);
            toast({
                title: "Error",
                description: "No se pudo eliminar la propiedad",
                variant: "destructive",
            });
        }
    };

    const getImageUrl = (url) => {
        if (!url) return null;
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
        const baseUrl = apiUrl.replace('/api', '');
        return `${baseUrl}${url}`;
    };

    if (isLoading) {
        return (
            <AdminLayout>
                <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Propiedades Inactivas</h1>
                    <p className="text-gray-600 mt-1">
                        {properties.length} {properties.length === 1 ? 'propiedad inactiva' : 'propiedades inactivas'}
                    </p>
                </div>                

                {properties.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                        <p className="text-xl text-gray-600">No hay propiedades inactivas</p>
                        <p className="text-gray-500 mt-2">Todas las propiedades están activas</p>
                    </div>
                ) : (
                    <>
                        {/* Vista Desktop - Tabla */}
                        <div className="hidden md:block bg-white rounded-xl shadow-lg overflow-hidden">
                            <div className="overflow-x-auto">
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
                                                Desactivada
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                                Acciones
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {properties.map((property) => (
                                            <tr key={property.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center">
                                                        {property.media?.[0] && (
                                                            <img
                                                                src={getImageUrl(property.media[0].url)}
                                                                alt={property.title}
                                                                className="h-12 w-12 rounded object-cover mr-3"
                                                                onError={(e) => {
                                                                    e.target.style.display = 'none';
                                                                }}
                                                            />
                                                        )}
                                                        <div>
                                                            <p className="font-medium text-gray-900">{property.title}</p>
                                                            <p className="text-sm text-gray-600 flex items-center">
                                                                <MapPin className="h-3 w-3 mr-1" />
                                                                {property.location}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{property.type}</td>
                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                    {property.salePrice ? `USD ${parseFloat(property.salePrice).toLocaleString()}` :
                                                        property.rentPrice ? `$ ${parseFloat(property.rentPrice).toLocaleString()}` : '-'}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500">
                                                    {property.updatedAt ? new Date(property.updatedAt).toLocaleDateString('es-AR') : '-'}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex space-x-2">

                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() => navigate(`/propiedad/${property.id}`)}
                                                            title="Ver propiedad"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() => navigate(`/admin/properties/edit/${property.id}`)}
                                                            title="Editar propiedad"
                                                        >
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            className="text-red-600 hover:bg-red-50"
                                                            onClick={() => handleDelete(property.id)}
                                                            title="Eliminar propiedad"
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
                        </div>

                        {/* Vista Mobile - Cards */}
                        <div className="md:hidden space-y-4">
                            {properties.map((property) => (
                                <motion.div
                                    key={property.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white rounded-xl shadow-lg p-4"
                                >
                                    <div className="flex gap-3 mb-3">
                                        {property.media?.[0] && (
                                            <img
                                                src={getImageUrl(property.media[0].url)}
                                                alt={property.title}
                                                className="h-20 w-20 rounded object-cover flex-shrink-0"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                }}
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
                                        </div>
                                    </div>
                                    <div className="flex gap-2 flex-wrap">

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
                                            className="text-red-600"
                                            onClick={() => handleDelete(property.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </AdminLayout>
    );
}

export default InactiveProperties;
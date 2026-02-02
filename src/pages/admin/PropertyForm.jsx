import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Save, Upload, X, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import { propertyAPI } from '../../services/api';

function PropertyForm() {
    const { id } = useParams();
    const isEditMode = !!id;
    const navigate = useNavigate();
    const { toast } = useToast();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        transactionType: [],
        type: 'Casa',
        salePrice: '',
        rentPrice: '',
        location: '',
        bedrooms: '',
        bathrooms: '',
        area: '',
        isActive: true,        
    });

    const [files, setFiles] = useState([]);
    const [existingMedia, setExistingMedia] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (isEditMode) {
            loadProperty();
        }
    }, [id]);

    const loadProperty = async () => {
        setIsLoading(true);
        try {
            const property = await propertyAPI.getOne(id);
            setFormData({
                title: property.title,
                description: property.description,
                transactionType: property.transactionType || [],
                type: property.type,
                salePrice: property.salePrice || '',
                rentPrice: property.rentPrice || '',
                location: property.location,
                bedrooms: property.bedrooms,
                bathrooms: property.bathrooms,
                area: property.area,
                isActive: property.isActive,                
            });
            setExistingMedia(property.media || []);
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudo cargar la propiedad",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value,
        });
    };

    const handleTransactionTypeChange = (type) => {
        setFormData(prev => ({
            ...prev,
            transactionType: prev.transactionType.includes(type)
                ? prev.transactionType.filter(t => t !== type)
                : [...prev.transactionType, type]
        }));
    };

    const handleFileChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        setFiles([...files, ...selectedFiles]);
    };

    const removeFile = (index) => {
        setFiles(files.filter((_, i) => i !== index));
    };

    const removeExistingMedia = async (mediaId) => {
        if (!confirm('¿Eliminar esta imagen?')) return;

        try {
            await propertyAPI.deleteMedia(mediaId);
            setExistingMedia(existingMedia.filter(m => m.id !== mediaId));
            toast({ title: "Imagen eliminada" });
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudo eliminar la imagen",
                variant: "destructive",
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);

        try {
            // Validaciones
            if (formData.transactionType.length === 0) {
                toast({
                    title: "Error",
                    description: "Selecciona al menos un tipo de operación",
                    variant: "destructive",
                });
                setIsSaving(false);
                return;
            }

            if (formData.transactionType.includes('sale') && !formData.salePrice) {
                toast({
                    title: "Error",
                    description: "Ingresa el precio de venta",
                    variant: "destructive",
                });
                setIsSaving(false);
                return;
            }

            if (formData.transactionType.includes('rent') && !formData.rentPrice) {
                toast({
                    title: "Error",
                    description: "Ingresa el precio de alquiler",
                    variant: "destructive",
                });
                setIsSaving(false);
                return;
            }

            // Preparar datos
            const propertyData = {
                ...formData,
                salePrice: formData.salePrice ? parseFloat(formData.salePrice) : null,
                rentPrice: formData.rentPrice ? parseFloat(formData.rentPrice) : null,
                bedrooms: parseInt(formData.bedrooms) || 0,
                bathrooms: parseInt(formData.bathrooms) || 0,
                area: parseFloat(formData.area),
            };

            let propertyId;

            // PASO 1: Crear o actualizar propiedad
            if (isEditMode) {
                await propertyAPI.update(id, propertyData);
                propertyId = id;
                toast({
                    title: "¡Actualizada!",
                    description: "Propiedad actualizada exitosamente"
                });
            } else {
                const newProperty = await propertyAPI.create(propertyData);
                propertyId = newProperty.id;
                toast({
                    title: "¡Creada!",
                    description: "Propiedad creada exitosamente"
                });
            }

            // PASO 2: Subir imágenes SI HAY NUEVAS
            if (files.length > 0) {
                try {
                    await propertyAPI.uploadMedia(propertyId, files);
                    // toast({
                    //     title: "¡Imágenes subidas!",
                    //     description: `${files.length} imagen(es) subida(s) exitosamente`
                    // });
                } catch (uploadError) {
                    console.error('Error subiendo imágenes:', uploadError);
                    toast({
                        title: "Advertencia",
                        description: "La propiedad se guardó pero hubo un error al subir algunas imágenes",
                        variant: "destructive",
                    });
                }
            }

            // PASO 3: Redirigir al dashboard
            setTimeout(() => {
                navigate('/admin');
            }, 1500);

        } catch (error) {
            console.error('Error completo:', error);
            toast({
                title: "Error",
                description: error.message || "No se pudo guardar la propiedad",
                variant: "destructive",
            });
        } finally {
            setIsSaving(false);
        }
    };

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
            <div className="max-w-4xl mx-auto">
                <Button
                    variant="ghost"
                    onClick={() => navigate('/admin')}
                    className="mb-6"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver
                </Button>
                
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-xl shadow-lg p-8"
                >
                    <h1 className="text-3xl font-bold text-gray-900 mb-6">
                        {isEditMode ? 'Editar Propiedad' : 'Nueva Propiedad'}
                    </h1>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Título */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Título *
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none"
                                required
                            />
                        </div>

                        {/* Descripción */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Descripción *
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                rows="4"
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none resize-none"
                                required
                            />
                        </div>

                        {/* Tipo de Operación - Checkboxes */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Tipo de Operación *
                            </label>
                            <div className="flex flex-wrap gap-4">
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.transactionType.includes('sale')}
                                        onChange={() => handleTransactionTypeChange('sale')}
                                        className="w-5 h-5 text-green-700 rounded"
                                    />
                                    <span className="font-medium">Venta</span>
                                </label>
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.transactionType.includes('rent')}
                                        onChange={() => handleTransactionTypeChange('rent')}
                                        className="w-5 h-5 text-green-700 rounded"
                                    />
                                    <span className="font-medium">Alquiler</span>
                                </label>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Tipo de Propiedad */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Tipo de Propiedad *
                                </label>
                                <select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none"
                                >
                                    <option value="Casa">Casa</option>
                                    <option value="Departamento">Departamento</option>
                                    <option value="Terreno">Terreno</option>
                                    <option value="Galpón">Galpón</option>
                                    <option value="Local">Local</option>
                                    <option value="Oficina">Oficina</option>
                                </select>
                            </div>

                            {/* Ubicación */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Ubicación *
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none"
                                    required
                                />
                            </div>

                            {/* Precio de Venta */}
                            {formData.transactionType.includes('sale') && (
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Precio de Venta (USD) *
                                    </label>
                                    <input
                                        type="number"
                                        name="salePrice"
                                        value={formData.salePrice}
                                        onChange={handleInputChange}
                                        step="0.01"
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none"
                                        placeholder="150000"
                                    />
                                </div>
                            )}

                            {/* Precio de Alquiler */}
                            {formData.transactionType.includes('rent') && (
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Precio de Alquiler ($/mes) *
                                    </label>
                                    <input
                                        type="number"
                                        name="rentPrice"
                                        value={formData.rentPrice}
                                        onChange={handleInputChange}
                                        step="0.01"
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none"
                                        placeholder="45000"
                                    />
                                </div>
                            )}

                            {/* Dormitorios */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Dormitorios
                                </label>
                                <input
                                    type="number"
                                    name="bedrooms"
                                    value={formData.bedrooms}
                                    onChange={handleInputChange}
                                    min="0"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none"
                                />
                            </div>

                            {/* Baños */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Baños
                                </label>
                                <input
                                    type="number"
                                    name="bathrooms"
                                    value={formData.bathrooms}
                                    onChange={handleInputChange}
                                    min="0"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none"
                                />
                            </div>

                            {/* Área */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Superficie (m²) *
                                </label>
                                <input
                                    type="number"
                                    name="area"
                                    value={formData.area}
                                    onChange={handleInputChange}
                                    step="0.01"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none"
                                    required
                                />
                            </div>
                        </div>

                        {/* Características */}
                        {/* <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Características (separadas por coma)
                            </label>
                            <input
                                type="text"
                                name="features"
                                value={formData.features}
                                onChange={handleInputChange}
                                placeholder="Ej: Jardín, Cochera, Pileta"
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none"
                            />
                        </div> */}

                        {/* Checkboxes */}
                        <div className="flex space-x-6">
                            <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    name="isActive"
                                    checked={formData.isActive}
                                    onChange={handleInputChange}
                                    className="w-5 h-5 text-green-700"
                                />
                                <span className="text-gray-700 font-medium">Propiedad Activa</span>
                            </label>

                            {/* <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    name="isFeatured"
                                    checked={formData.isFeatured}
                                    onChange={handleInputChange}
                                    className="w-5 h-5 text-green-700"
                                />
                                <span className="text-gray-700 font-medium">Propiedad Destacada</span>
                            </label> */}
                        </div>

                        {/* Imágenes Existentes */}
                        {isEditMode && existingMedia.length > 0 && (
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Imágenes Actuales
                                </label>
                                <div className="grid grid-cols-4 gap-4">
                                    {existingMedia.map((media) => {
                                        const apiUrl = import.meta.env.VITE_API_URL;
                                        const baseImageUrl = apiUrl.replace('/api', '');
                                        return (
                                        <div key={media.id} className="relative group">
                                            <img
                                                src={`${baseImageUrl}${media.url}`}
                                                alt="Media"
                                                className="w-full h-24 object-cover rounded-lg"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeExistingMedia(media.id)}
                                                className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <X className="h-4 w-4" />
                                            </button>
                                        </div>
                                    );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Upload de Imágenes */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                {isEditMode ? 'Agregar más imágenes' : 'Imágenes *'}
                            </label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*,video/*"
                                    onChange={handleFileChange}
                                    className="hidden"
                                    id="file-upload"
                                />
                                <label
                                    htmlFor="file-upload"
                                    className="cursor-pointer text-green-700 hover:text-green-800 font-medium"
                                >
                                    Haz clic para seleccionar archivos
                                </label>
                                <p className="text-sm text-gray-500 mt-2">
                                    Imágenes o videos (máx. 50MB cada uno)
                                </p>
                            </div>

                            {/* Preview de archivos nuevos */}
                            {files.length > 0 && (
                                <div className="grid grid-cols-4 gap-4 mt-4">
                                    {files.map((file, index) => (
                                        <div key={index} className="relative group">
                                            <img
                                                src={URL.createObjectURL(file)}
                                                alt={`Preview ${index}`}
                                                className="w-full h-24 object-cover rounded-lg"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeFile(index)}
                                                className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <X className="h-4 w-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Botones */}
                        <div className="flex space-x-4">
                            <Button
                                type="submit"
                                disabled={isSaving}
                                className="flex-1 bg-green-700 hover:bg-green-800 text-white py-3"
                            >
                                {isSaving ? 'Guardando...' : (
                                    <>
                                        <Save className="mr-2 h-5 w-5" />
                                        {isEditMode ? 'Actualizar Propiedad' : 'Crear Propiedad'}
                                    </>
                                )}
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => navigate('/admin')}
                                className="px-8"
                            >
                                Cancelar
                            </Button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AdminLayout>
    );
}

export default PropertyForm;
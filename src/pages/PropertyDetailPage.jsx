import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MapPin, Home, Bed, Bath, Maximize, Phone, Mail, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ImageCarouselModal from '@/components/ImageCarouselModal';
import { propertyAPI } from '@/services/api';

function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [property, setProperty] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    loadProperty();
  }, [id]);

  const loadProperty = async () => {
    setIsLoading(true);
    try {
      const data = await propertyAPI.getOne(id);
      setProperty(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo cargar la propiedad",
        variant: "destructive",
      });
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  const getMediaUrl = (url) => {
    const apiUrl = import.meta.env.VITE_API_URL;
    const baseImageUrl = apiUrl.replace('/api', '');
    if (!url) return 'https://via.placeholder.com/800x600?text=Sin+Imagen';
    if (url.startsWith('http')) return url;
    return `${baseImageUrl}${url}`;
  };

  const handleContact = (method) => {
    const whatsappNumber = import.meta.env.VITE_PHONE;
    const message = `Hola, estoy interesado en la propiedad: ${property.title}`;

    if (method === 'phone') {
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
    } else if (method === 'email') {
      window.location.href = `mailto:info@gastonverde.com?subject=Consulta sobre ${property.title}&body=${message}`;
    }
  };

  const openImageModal = (index) => {
    console.log('imagesUrl es: ', imageUrls)
    setSelectedImageIndex(index);
    setIsModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Cargando propiedad...</p>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Propiedad no encontrada</h2>
          <Button onClick={() => navigate('/')}>Volver al inicio</Button>
        </div>
      </div>
    );
  }

  const images = property.media || [];
  const imageUrls = images.map(media => getMediaUrl(media.url));

  return (
    <>
      <Helmet>
        <title>{property.title} - Gastón Verde - Negocios Inmobiliarios</title>
        <meta name="description" content={property.description} />
      </Helmet>
      <div className="min-h-screen bg-neutral-200">
        <Header />

        <div className="container mx-auto px-4 py-8 max-w-7xl bg-neutral-200">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-6 hover:bg-blue-50 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a propiedades
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            {/* Property Details */}
            <div className="p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div className="flex-1">
                  <div className="flex gap-2 mb-3">
                    {property.transactionType.includes('sale') && (
                      <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-green-500">
                        En Venta
                      </span>
                    )}
                    {property.transactionType.includes('rent') && (
                      <span className="px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-700">
                        En Alquiler
                      </span>
                    )}
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="h-5 w-5 mr-2 text-green-700" />
                    <span>{property.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  {property.transactionType.includes('sale') && property.salePrice && (
                    <p className="text-3xl font-bold text-green-700">
                      USD {parseFloat(property.salePrice).toLocaleString()}
                    </p>
                  )}
                  {property.transactionType.includes('rent') && property.rentPrice && (
                    <p className="text-2xl font-bold text-green-700">
                      $ {parseFloat(property.rentPrice).toLocaleString()}
                      <span className="text-lg text-gray-600">/mes</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Image Gallery */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 p-2">
                {images.length > 0 ? (
                  <>
                    <div className="md:col-span-2 relative group">
                      <img
                        src={getMediaUrl(images[0].url)}
                        alt={property.title}
                        className="w-full h-96 object-cover rounded-lg cursor-pointer"
                        onClick={() => openImageModal(0)}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/800x600?text=Error+al+cargar';
                        }}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all rounded-lg flex items-center justify-center pointer-events-none">
                        <ZoomIn className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                    {images.slice(1, 5).map((media, index) => (
                      <div key={media.id} className="relative group">
                        <img
                          src={getMediaUrl(media.url)}
                          alt={`${property.title} - imagen ${index + 2}`}
                          className="w-full h-48 object-cover rounded-lg cursor-pointer"
                          onClick={() => openImageModal(index + 1)}
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400x300?text=Error+al+cargar';
                          }}
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all rounded-lg flex items-center justify-center pointer-events-none">
                          <ZoomIn className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    ))}
                    {images.length > 5 && (
                      <div
                        className="relative group cursor-pointer"
                        onClick={() => openImageModal(5)}
                      >
                        <img
                          src={getMediaUrl(images[5].url)}
                          alt="Ver más"
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-black/60 rounded-lg flex items-center justify-center">
                          <span className="text-white text-2xl font-bold">
                            +{images.length - 5} fotos
                          </span>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="md:col-span-2">
                    <img
                      src="https://via.placeholder.com/800x600?text=Sin+Imágenes"
                      alt="Sin imágenes"
                      className="w-full h-96 object-cover rounded-lg"
                    />
                  </div>
                )}
              </div>


              {/* Features Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-6 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Home className="h-6 w-6 text-green-700" />
                  <div>
                    <p className="text-sm text-gray-600">Tipo</p>
                    <p className="font-semibold text-gray-900">{property.type}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Bed className="h-6 w-6 text-green-700" />
                  <div>
                    <p className="text-sm text-gray-600">Dormitorios</p>
                    <p className="font-semibold text-gray-900">{property.bedrooms}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Bath className="h-6 w-6 text-green-700" />
                  <div>
                    <p className="text-sm text-gray-600">Baños</p>
                    <p className="font-semibold text-gray-900">{property.bathrooms}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Maximize className="h-6 w-6 text-green-700" />
                  <div>
                    <p className="text-sm text-gray-600">Superficie</p>
                    <p className="font-semibold text-gray-900">{property.area} m²</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Descripción</h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{property.description}</p>
              </div>

              {/* Additional Features */}
              {property.features && property.features.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Características</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2 text-gray-700">
                        <div className="w-2 h-2 bg-green-700 rounded-full"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact Section */}
              <div className="border-t pt-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contactar</h2>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={() => handleContact('phone')}
                    className="flex-1 bg-green-700 hover:bg-green-800 transition-colors"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    WhatsApp
                  </Button>
                  <Button
                    onClick={() => handleContact('email')}
                    variant="outline"
                    className="flex-1 border-green-700 text-green-700 hover:bg-green-50 transition-colors"
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Enviar Email
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <Footer />
      </div>

      {/* Image Carousel Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <ImageCarouselModal
            images={imageUrls}
            initialIndex={selectedImageIndex}
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default PropertyDetailPage;
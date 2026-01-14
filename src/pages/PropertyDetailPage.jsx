
import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Home, Bed, Bath, Maximize, Calendar, DollarSign, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { properties } from '@/data/properties';

function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const property = properties.find(p => p.id === parseInt(id));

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

  const handleContact = (method) => {
    toast({
      title: "Contacto",
      description: `🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀`,
    });
  };

  return (
    <>
      <Helmet>
        <title>{property.title} - Gaston Verde - Negocios Inmobiliarios</title>
        <meta name="description" content={property.description} />
      </Helmet>
      <div className="min-h-screen bg-gray-50">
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
            {/* Image Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 p-2">
              <div className="md:col-span-2">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              {property.images.slice(1, 5).map((image, index) => (
                <div key={index}>
                  <img
                    src={image}
                    alt={`${property.title} - imagen ${index + 2}`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              ))}
            </div>

            {/* Property Details */}
            <div className="p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div className="flex-1">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-3 ${
                    property.transactionType === 'sale' 
                      ? 'bg-blue-100 text-green-500' 
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {property.transactionType === 'sale' ? 'En Venta' : 'En Alquiler'}
                  </span>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="h-5 w-5 mr-2 text-green-700" />
                    <span>{property.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-green-700">
                    {property.transactionType === 'sale' ? 'USD ' : '$ ' }{property.price.toLocaleString()}
                    {property.transactionType === 'rent' && <span className="text-lg text-gray-600">/mes</span>}
                  </p>
                </div>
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
                <p className="text-gray-700 leading-relaxed">{property.description}</p>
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
                    Llamar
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
    </>
  );
}

export default PropertyDetailPage;

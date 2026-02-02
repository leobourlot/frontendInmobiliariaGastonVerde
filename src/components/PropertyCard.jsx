import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Bed, Bath, Maximize } from 'lucide-react';
import { Button } from '@/components/ui/button';

function PropertyCard({ property, index }) {
  const navigate = useNavigate();

  // Obtener la URL base quitando /api para las imágenes
  const apiUrl = import.meta.env.VITE_API_URL;
  const baseImageUrl = apiUrl.replace('/api', '');

  // Obtener la primera imagen de media o usar placeholder
  const getImageUrl = () => {
    if (property.media && property.media.length > 0) {
      return `${baseImageUrl}${property.media[0].url}`;
    }
    // Imagen placeholder si no hay media
    return 'https://via.placeholder.com/400x300?text=Sin+Imagen';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
      onClick={() => navigate(`/propiedad/${property.id}`)}
    >
      <div className="relative">
        <img
          src={getImageUrl()}
          alt={property.title}
          className="w-full h-64 object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x300?text=Error+al+cargar';
          }}
        />
        <div className="absolute top-4 right-4 flex gap-2">
          {property.transactionType.includes('sale') && (
            <span className="px-4 py-2 rounded-full text-sm font-semibold shadow-lg bg-green-500 text-white">
              Venta
            </span>
          )}
          {property.transactionType.includes('rent') && (
            <span className="px-4 py-2 rounded-full text-sm font-semibold shadow-lg bg-green-700 text-white">
              Alquiler
            </span>
          )}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
          {property.title}
        </h3>

        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="h-4 w-4 mr-2 text-green-700" />
          <span className="text-sm">{property.location}</span>
        </div>

        <div className="flex items-center justify-between mb-4 pb-4 border-b">
          <div className="flex items-center space-x-4 text-gray-700">
            <div className="flex items-center space-x-1">
              <Bed className="h-4 w-4 text-green-700" />
              <span className="text-sm">{property.bedrooms}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Bath className="h-4 w-4 text-green-700" />
              <span className="text-sm">{property.bathrooms}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Maximize className="h-4 w-4 text-green-700" />
              <span className="text-sm">{property.area}m²</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-2">
            {property.transactionType.includes('sale') && property.salePrice && (
              <p className="text-2xl font-bold text-green-700">
                USD {parseFloat(property.salePrice).toLocaleString()}
              </p>
            )}
            {property.transactionType.includes('rent') && property.rentPrice && (
              <p className="text-xl font-bold text-green-700">
                $ {parseFloat(property.rentPrice).toLocaleString()}
                <span className="text-sm text-gray-600"> /mes</span>
              </p>
            )}
          </div>
          <Button
            className="bg-green-700 hover:bg-green-800 text-white transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/propiedad/${property.id}`);
            }}
          >
            Ver Detalles
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export default PropertyCard;

import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Bed, Bath, Maximize } from 'lucide-react';
import { Button } from '@/components/ui/button';

function PropertyCard({ property, index }) {
  const navigate = useNavigate();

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
          src={property.images[0]}
          alt={property.title}
          className="w-full h-64 object-cover"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-4 py-2 rounded-full text-sm font-semibold shadow-lg ${
            property.transactionType === 'sale' 
              ? 'bg-green-500 text-white' 
              : 'bg-green-700 text-white'
          }`}>
            {property.transactionType === 'sale' ? 'Venta' : 'Alquiler'}
          </span>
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
          <div>
            <p className="text-2xl font-bold text-green-700">
              {property.transactionType === 'sale' ? 'USD ' : '$ ' }{property.price.toLocaleString()}
              {property.transactionType === 'rent' && <span className="text-sm text-gray-600"> /mes</span>}
            </p>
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

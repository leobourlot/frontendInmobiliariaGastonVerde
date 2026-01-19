
import React from 'react';
import { motion } from 'framer-motion';
import PropertyFilters from '@/components/PropertyFilters';
import PropertyCard from '@/components/PropertyCard';
import { properties } from '@/data/properties';
import { useState, useEffect } from 'react';
import { propertyAPI } from '@/services/api';

function PropertySearch({ filters }) {
  const [localFilters, setLocalFilters] = useState(filters);
  const [properties, setProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProperties();
  }, [localFilters]);

  const loadProperties = async () => {
    setIsLoading(true);
    try {
      const data = await propertyAPI.getAll({
        transactionType: localFilters.transactionType,
        type: localFilters.propertyType,
      });
      
      setProperties(data);
    } catch (error) {
      console.error('Error loading properties:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <section id="properties-section" className="py-16 bg-neutral-200">
        <div className="container mx-auto px-4 text-center">
          <p>Cargando propiedades...</p>
        </div>
      </section>
    );
  }

  const filteredProperties = properties.filter(property => {
    const matchesTransaction = localFilters.transactionType === 'all' ||
      property.transactionType === localFilters.transactionType;
    const matchesType = localFilters.propertyType === 'all' ||
      property.type === localFilters.propertyType;
    return matchesTransaction && matchesType;
  });

  return (
    <section id="properties-section" className="py-16 bg-neutral-200">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Propiedades Disponibles
          </h2>
          <p className="text-xl text-gray-600">
            Encuentra la propiedad perfecta para ti
          </p>
        </motion.div>

        <PropertyFilters filters={localFilters} onFilterChange={setLocalFilters} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {filteredProperties.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              No se encontraron propiedades con los filtros seleccionados
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default PropertySearch;


import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

function PropertyFilters({ filters, onFilterChange }) {
  const transactionTypes = [
    { value: 'all', label: 'Todas' },
    { value: 'sale', label: 'Venta' },
    { value: 'rent', label: 'Alquiler' }
  ];

  const propertyTypes = [
    { value: 'all', label: 'Todos' },
    { value: 'Departamento', label: 'Departamentos' },
    { value: 'Casa', label: 'Casas' },
    { value: 'Terreno', label: 'Terrenos' },
    { value: 'Galpón', label: 'Galpones' },
    { value: 'Local', label: 'Locales' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-xl shadow-lg p-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Tipo de Operación
          </label>
          <div className="flex flex-wrap gap-2">
            {transactionTypes.map(type => (
              <Button
                key={type.value}
                onClick={() => onFilterChange({ ...filters, transactionType: type.value })}
                variant={filters.transactionType === type.value ? 'default' : 'outline'}
                className={`transition-all ${
                  filters.transactionType === type.value
                    ? 'bg-green-800 hover:bg-green-700 text-white'
                    : 'hover:bg-blue-50 border-gray-300'
                }`}
              >
                {type.label}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Tipo de Propiedad
          </label>
          <div className="flex flex-wrap gap-2">
            {propertyTypes.map(type => (
              <Button
                key={type.value}
                onClick={() => onFilterChange({ ...filters, propertyType: type.value })}
                variant={filters.propertyType === type.value ? 'default' : 'outline'}
                className={`transition-all ${
                  filters.propertyType === type.value
                    ? 'bg-green-800 hover:bg-green-700 text-white'
                    : 'hover:bg-blue-50 border-gray-300'
                }`}
              >
                {type.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default PropertyFilters;

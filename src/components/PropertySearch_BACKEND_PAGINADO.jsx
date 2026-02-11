import React from 'react';
import { motion } from 'framer-motion';
import PropertyFilters from '@/components/PropertyFilters';
import PropertyCard from '@/components/PropertyCard';
import { useState, useEffect } from 'react';
import { propertyAPI } from '@/services/api';
import { Button } from '@/components/ui/button';
import { ChevronDown, Loader2 } from 'lucide-react';

function PropertySearch({ filters }) {
  const [localFilters, setLocalFilters] = useState(filters);
  const [properties, setProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  
  // Estado de paginación del backend
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 6,
    total: 0,
    totalPages: 0
  });

  // Cargar propiedades cuando cambian los filtros
  useEffect(() => {
    loadProperties(1, false); // Resetear a página 1
  }, [localFilters]);

  const loadProperties = async (page = 1, append = false) => {
    if (append) {
      setIsLoadingMore(true);
    } else {
      setIsLoading(true);
      setProperties([]); // Limpiar propiedades al resetear
    }

    try {
      // Llamar al backend con paginación
      const response = await propertyAPI.getAll({
        transactionType: localFilters.transactionType !== 'all' ? localFilters.transactionType : undefined,
        type: localFilters.propertyType !== 'all' ? localFilters.propertyType : undefined,
        page: page,
        limit: 6,
      });

      console.log('📦 Respuesta del backend:', response);

      // El backend ahora devuelve { data, total, page, limit, totalPages }
      if (append) {
        // Agregar nuevas propiedades a las existentes
        setProperties(prev => [...prev, ...response.data]);
      } else {
        // Reemplazar con nuevas propiedades
        setProperties(response.data);
      }

      // Actualizar estado de paginación
      setPagination({
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages
      });

    } catch (error) {
      console.error('❌ Error al cargar propiedades:', error);
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  };

  const handleLoadMore = () => {
    const nextPage = pagination.page + 1;
    loadProperties(nextPage, true); // true = agregar a las existentes
  };

  if (isLoading) {
    return (
      <section id="properties-section" className="py-16 bg-neutral-200">
        <div className="container mx-auto px-4 text-center py-20">
          <Loader2 className="h-12 w-12 animate-spin mx-auto text-green-700" />
          <p className="mt-4 text-gray-600">Cargando propiedades...</p>
        </div>
      </section>
    );
  }

  const hasMore = pagination.page < pagination.totalPages;
  const loadedCount = properties.length;
  const remainingCount = pagination.total - loadedCount;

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

        {/* Contador de resultados */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 text-center"
        >
          <div className="inline-block bg-white px-6 py-3 rounded-full shadow-md">
            <p className="text-gray-700">
              Mostrando{' '}
              <span className="font-bold text-green-700">{loadedCount}</span>
              {' '}de{' '}
              <span className="font-bold text-gray-900">{pagination.total}</span>
              {' '}{pagination.total === 1 ? 'propiedad' : 'propiedades'}
            </p>
          </div>
        </motion.div>

        {/* Grid de propiedades */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <PropertyCard property={property} index={0} />
            </motion.div>
          ))}
        </div>

        {/* Mensaje si no hay resultados */}
        {pagination.total === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="bg-white rounded-xl shadow-lg p-12 max-w-md mx-auto">
              <div className="text-6xl mb-4">🏠</div>
              <p className="text-xl text-gray-600 font-semibold mb-2">
                No se encontraron propiedades
              </p>
              <p className="text-gray-500">
                Intenta ajustar los filtros para ver más resultados
              </p>
            </div>
          </motion.div>
        )}

        {/* Botón "Ver más" */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center mt-12 gap-4"
          >
            <Button
              onClick={handleLoadMore}
              disabled={isLoadingMore}
              size="lg"
              className="bg-green-700 hover:bg-green-800 text-white px-8 py-6 text-lg font-semibold transition-all transform hover:scale-105 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoadingMore ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Cargando...
                </>
              ) : (
                <>
                  Ver más propiedades
                  <ChevronDown className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
            
            {!isLoadingMore && (
              <p className="text-sm text-gray-500">
                {remainingCount} {remainingCount === 1 ? 'propiedad restante' : 'propiedades restantes'}
              </p>
            )}
          </motion.div>
        )}

        {/* Mensaje cuando se muestran todas */}
        {!hasMore && pagination.total > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-12 py-6"
          >
            <div className="inline-block bg-green-50 border-2 border-green-200 px-6 py-3 rounded-full">
              <p className="text-green-700 font-semibold">
                ✓ Mostrando todas las propiedades disponibles
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default PropertySearch;

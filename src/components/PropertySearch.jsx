import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  const [visibleCount, setVisibleCount] = useState(6);

  const ITEMS_PER_PAGE = 6;

  useEffect(() => {
    loadProperties();
  }, [localFilters]);

  useEffect(() => {
    setVisibleCount(6);
  }, [localFilters]);

  const loadProperties = async () => {
    setIsLoading(true);
    try {
      const data = await propertyAPI.getAll();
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
        <div className="container mx-auto px-4 text-center py-20">
          <Loader2 className="h-12 w-12 animate-spin mx-auto text-green-700" />
          <p className="mt-4 text-gray-600">Cargando propiedades...</p>
        </div>
      </section>
    );
  }

  // FILTRADO
  const filteredProperties = properties.filter(property => {
    if (localFilters.transactionType !== 'all') {
      if (Array.isArray(property.transactionType)) {
        if (!property.transactionType.includes(localFilters.transactionType)) {
          return false;
        }
      } else if (typeof property.transactionType === 'string') {
        if (property.transactionType !== localFilters.transactionType) {
          return false;
        }
      }
    }

    if (localFilters.propertyType !== 'all') {
      if (property.type !== localFilters.propertyType) {
        return false;
      }
    }

    return true;
  });

  // Ordenar por fecha de creación (más recientes primero)
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    const dateA = new Date(a.createdAt || 0);
    const dateB = new Date(b.createdAt || 0);
    return dateB - dateA;
  });

  const visibleProperties = sortedProperties.slice(0, visibleCount);
  const hasMore = visibleCount < sortedProperties.length;
  const remainingCount = sortedProperties.length - visibleCount;

  const handleLoadMore = () => {
    setIsLoadingMore(true);

    // Simular un pequeño delay para la animación
    setTimeout(() => {
      setVisibleCount(prev => prev + ITEMS_PER_PAGE);
      setIsLoadingMore(false);

      // Scroll suave hacia las nuevas propiedades
      setTimeout(() => {
        const lastVisibleCard = document.querySelector(`#property-card-${visibleCount - 1}`);
        if (lastVisibleCard) {
          lastVisibleCard.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
          });
        }
      }, 100);
    }, 300);
  };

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
              <span className="font-bold text-green-700">{visibleProperties.length}</span>
              {' '}de{' '}
              <span className="font-bold text-gray-900">{sortedProperties.length}</span>
              {' '}propiedades
            </p>
          </div>
        </motion.div>

        {/* Grid de propiedades con AnimatePresence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          <AnimatePresence>
            {visibleProperties.map((property, index) => (
              <motion.div
                key={property.id}
                id={`property-card-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <PropertyCard property={property} index={0} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Mensaje si no hay resultados */}
        {sortedProperties.length === 0 && (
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

        {/* Botón "Ver más" con animación */}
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
                  <ChevronDown className="ml-2 h-5 w-5 animate-bounce" />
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
        {!hasMore && sortedProperties.length > 0 && (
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
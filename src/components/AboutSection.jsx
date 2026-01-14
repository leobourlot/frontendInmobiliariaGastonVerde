
import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Home, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';



function AboutSection() {
  const stats = [
    { icon: Home, value: '500+', label: 'Propiedades' },
    { icon: Users, value: '1000+', label: 'Clientes Satisfechos' },
    { icon: Award, value: '15+', label: 'Años de Experiencia' },
    { icon: TrendingUp, value: '95%', label: 'Tasa de Éxito' }
  ];

  const scrollToProperties = () => {
    const element = document.getElementById('properties-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 bg-neutral-300">
      <div className='flex justify-center mb-10'>
        <Button
          onClick={scrollToProperties}
          size="lg"
          className="bg-green-900 text-white hover:bg-green-700 transition-all transform hover:scale-105 shadow-xl text-lg px-8 py-6"
        >
          <Search className="mr-2 h-5 w-5" />
          Explorar Propiedades
        </Button>
      </div>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Sobre nosotros
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Somos una inmobiliaria líder en Concordia, Entre Ríos, con años de experiencia
            ayudando a familias y empresas a encontrar la propiedad perfecta. Nuestro compromiso es
            brindar un servicio personalizado y profesional en cada transacción.
          </p>
        </motion.div>

        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <stat.icon className="h-8 w-8 text-blue-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div> */}
      </div>
    </section>
  );
}

export default AboutSection;

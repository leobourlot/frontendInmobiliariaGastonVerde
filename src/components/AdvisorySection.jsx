import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, TrendingUp, Key, CheckCircle, ArrowRight, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { contactAPI } from '@/services/api';


function AdvisorySection() {
    const { toast } = useToast();
    const [selectedService, setSelectedService] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const services = [
        {
            id: 'venta',
            icon: Home,
            title: 'Quiero Vender',
            description: 'Tasación gratuita y estrategia de venta personalizada',
            color: 'blue',
            benefits: [
                'Tasación profesional sin costo',
                'Fotografía y video promocional',
                'Publicación en portales inmobiliarios',
                'Visitas coordinadas y seguimiento',
                'Asesoría legal completa'
            ]
        },
        {
            id: 'alquiler',
            icon: Key,
            title: 'Quiero Alquilar',
            description: 'Administración integral de tu propiedad',
            color: 'green',
            benefits: [
                'Búsqueda y selección de inquilinos',
                'Contratos y garantías',
                'Cobro de alquileres mensual',
                'Mantenimiento y reparaciones',
                'Actualización de contratos'
            ]
        },
        {
            id: 'inversion',
            icon: TrendingUp,
            title: 'Quiero Invertir',
            description: 'Asesoramiento para inversiones inmobiliarias',
            color: 'purple',
            benefits: [
                'Análisis de mercado actualizado',
                'Identificación de oportunidades',
                'Proyección de rentabilidad',
                'Financiamiento y créditos',
                'Seguimiento post-compra'
            ]
        }
    ];

    const handleSubmit = async () => {
        if (!formData.name || !formData.email || !formData.phone) {
            toast({
                title: "Campos incompletos",
                description: "Por favor completa todos los campos obligatorios",
                variant: "destructive"
            });
            return;
        }

        try {
                        
            await contactAPI.create({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                message: formData.message,
                serviceType: selectedService,
            });

            toast({
                title: "¡Solicitud enviada!",
                description: "Nos pondremos en contacto contigo en las próximas 24 horas.",
            });

            setFormData({ name: '', email: '', phone: '', message: '' });
            setSelectedService(null);
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudo enviar la solicitud. Intenta nuevamente.",
                variant: "destructive",
            });
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section className="py-20 bg-neutral-300">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Asesoramiento Personalizado
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Expertos en cada paso de tu operación inmobiliaria
                    </p>
                </motion.div>

                {/* Services Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        const isSelected = selectedService === service.id;

                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                onClick={() => setSelectedService(service.id)}
                                className={`bg-white rounded-2xl shadow-lg p-8 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${isSelected ? 'ring-4 ring-green-500 ring-opacity-50' : ''
                                    }`}
                            >
                                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center mb-6`}>
                                    <Icon className="h-8 w-8 text-white" />
                                </div>

                                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                    {service.title}
                                </h3>

                                <p className="text-gray-600 mb-6">
                                    {service.description}
                                </p>

                                <div className="space-y-3">
                                    {service.benefits.map((benefit, idx) => (
                                        <div key={idx} className="flex items-start space-x-3">
                                            <CheckCircle className="h-5 w-5 text-green-700 flex-shrink-0 mt-0.5" />
                                            <span className="text-sm text-gray-700">{benefit}</span>
                                        </div>
                                    ))}
                                </div>

                                <Button
                                    className={`w-full mt-6 ${isSelected
                                        ? 'bg-green-700 hover:bg-green-800 text-white'
                                        : 'bg-gray-800 hover:bg-gray-900 text-white'
                                        } transition-colors`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedService(service.id);
                                        document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' });
                                    }}
                                >
                                    Solicitar Asesoría
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Contact Form */}
                <motion.div
                    id="contact-form"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl mx-auto"
                >
                    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                        <h3 className="text-3xl font-bold text-gray-900 mb-2 text-center">
                            Solicita tu Asesoría
                        </h3>
                        <p className="text-gray-600 mb-8 text-center">
                            Completa el formulario y nos comunicaremos con vos en menos de 24 horas
                        </p>

                        <div className="space-y-6">
                            {selectedService && (
                                <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 mb-6">
                                    <p className="text-green-700 font-semibold text-center">
                                        Servicio seleccionado: {services.find(s => s.id === selectedService)?.title}
                                    </p>
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Nombre Completo *
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none transition-colors"
                                            placeholder="Juan Pérez"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Teléfono *
                                    </label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none transition-colors"
                                            placeholder="+54 9 3454 123-456"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Email *
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none transition-colors"
                                        placeholder="juan@email.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Mensaje (opcional)
                                </label>
                                <div className="relative">
                                    <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        rows="4"
                                        className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none transition-colors resize-none"
                                        placeholder="Contanos más sobre lo que necesitas..."
                                    />
                                </div>
                            </div>

                            <Button
                                onClick={handleSubmit}
                                className="w-full bg-green-700 hover:bg-green-800 text-white py-4 text-lg font-semibold transition-all transform hover:scale-105"
                            >
                                Enviar Solicitud
                            </Button>

                            {/* <p className="text-sm text-gray-500 text-center">
                                Al enviar este formulario aceptas nuestros términos y condiciones
                            </p> */}
                        </div>
                    </div>
                </motion.div>

                {/* Trust Indicators
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
                >
                    <div>
                        <div className="text-4xl font-bold text-green-700 mb-2">500+</div>
                        <p className="text-gray-600">Operaciones Exitosas</p>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-green-700 mb-2">15 años</div>
                        <p className="text-gray-600">En el Mercado</p>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-green-700 mb-2">98%</div>
                        <p className="text-gray-600">Clientes Satisfechos</p>
                    </div>
                </motion.div> */}
            </div>
        </section>
    );
}

export default AdvisorySection;
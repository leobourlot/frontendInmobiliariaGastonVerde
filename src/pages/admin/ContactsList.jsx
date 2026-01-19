import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Calendar, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import { contactAPI } from '../../services/api';

function ContactsList() {
    const [contacts, setContacts] = useState([]);
    const [filter, setFilter] = useState('all');
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        loadContacts();
    }, [filter]);

    const loadContacts = async () => {
        setIsLoading(true);
        try {
            const data = await contactAPI.getAll(filter === 'all' ? null : filter);
            setContacts(data);
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudieron cargar los contactos",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await contactAPI.updateStatus(id, newStatus);
            toast({ title: "Estado actualizado" });
            loadContacts();
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudo actualizar el estado",
                variant: "destructive",
            });
        }
    };

    const statusOptions = [
        { value: 'pending', label: 'Pendiente', color: 'yellow' },
        { value: 'contacted', label: 'Contactado', color: 'blue' },
        { value: 'closed', label: 'Cerrado', color: 'green' },
    ];

    const serviceTypes = {
        sell: 'Vender',
        rent: 'Alquilar',
        invest: 'Invertir',
    };

    if (isLoading) {
        return (
            <AdminLayout>
                <div className="text-center py-12">
                    <p className="text-gray-600">Cargando...</p>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Contactos</h1>
                        <p className="text-gray-600 mt-1">
                            {contacts.length} {contacts.length === 1 ? 'contacto' : 'contactos'}
                        </p>
                    </div>

                    {/* Filtros */}
                    <div className="flex space-x-2">
                        <Button
                            variant={filter === 'all' ? 'default' : 'outline'}
                            onClick={() => setFilter('all')}
                            className={filter === 'all' ? 'bg-green-700' : ''}
                        >
                            Todos
                        </Button>
                        {statusOptions.map((status) => (
                            <Button
                                key={status.value}
                                variant={filter === status.value ? 'default' : 'outline'}
                                onClick={() => setFilter(status.value)}
                                className={filter === status.value ? 'bg-green-700' : ''}
                            >
                                {status.label}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Contacts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {contacts.map((contact, index) => (
                        <motion.div
                            key={contact.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">{contact.name}</h3>
                                    {contact.serviceType && (
                                        <span className="inline-block px-2 py-1 text-xs font-semibold bg-green-100 text-green-800 rounded mt-1">
                                            {serviceTypes[contact.serviceType]}
                                        </span>
                                    )}
                                </div>
                                <select
                                    value={contact.status}
                                    onChange={(e) => handleStatusChange(contact.id, e.target.value)}
                                    className="text-xs px-2 py-1 border border-gray-300 rounded"
                                >
                                    {statusOptions.map((status) => (
                                        <option key={status.value} value={status.value}>
                                            {status.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2 mb-4">
                                <div className="flex items-center text-gray-600 text-sm">
                                    <Mail className="h-4 w-4 mr-2 text-green-700" />
                                    <a href={`mailto:${contact.email}`} className="hover:text-green-700">
                                        {contact.email}
                                    </a>
                                </div>
                                <div className="flex items-center text-gray-600 text-sm">
                                    <Phone className="h-4 w-4 mr-2 text-green-700" />
                                    <a href={`tel:${contact.phone}`} className="hover:text-green-700">
                                        {contact.phone}
                                    </a>
                                </div>
                                <div className="flex items-center text-gray-500 text-xs">
                                    <Calendar className="h-4 w-4 mr-2" />
                                    {new Date(contact.createdAt).toLocaleDateString('es-AR')}
                                </div>
                            </div>

                            {contact.message && (
                                <div className="border-t pt-3">
                                    <p className="text-sm text-gray-700 line-clamp-3">{contact.message}</p>
                                </div>
                            )}

                            {contact.propertyId && (
                                <div className="mt-3 text-sm text-gray-600">
                                    <strong>Propiedad ID:</strong> {contact.propertyId}
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {contacts.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-xl text-gray-600">No hay contactos con este filtro</p>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}

export default ContactsList;
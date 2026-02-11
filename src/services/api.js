import axios from './axios.config';

export const propertyAPI = {
    // Obtener todas las propiedades
    getAll: async (filters = {}) => {
        try {
            const response = await axios.get('/properties', { params: filters });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error al obtener propiedades');
        }
    },
    
    getAllInactives: async (filters = {}) => {
        try {
            const response = await axios.get('/properties/inactives', { params: filters });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error al obtener propiedades');
        }
    },

    // Obtener una propiedad
    getOne: async (id) => {
        try {
            const response = await axios.get(`/properties/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error al obtener propiedad');
        }
    },

    // Crear propiedad
    create: async (data) => {
        try {
            const response = await axios.post('/properties', data);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error al crear propiedad');
        }
    },

    // Actualizar propiedad
    update: async (id, data) => {
        try {
            console.log('data es: ', data)
            const response = await axios.patch(`/properties/${id}`, data);
            console.log('response es: ', response)
            return response.data;
            
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error al actualizar propiedad');
        }
    },

    // Eliminar propiedad
    delete: async (id) => {
        try {
            await axios.delete(`/properties/${id}`);
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error al eliminar propiedad');
        }
    },

    // Subir imágenes
    uploadMedia: async (propertyId, files) => {
        try {
            const formData = new FormData();
            files.forEach(file => formData.append('files', file));

            const response = await axios.post(`/properties/${propertyId}/media`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error al subir imágenes');
        }
    },

    // Eliminar media
    deleteMedia: async (mediaId) => {
        try {
            await axios.delete(`/properties/media/${mediaId}`);
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error al eliminar media');
        }
    },
};

export const contactAPI = {
    // Obtener todos los contactos
    getAll: async (status) => {
        try {
            const params = status ? { status } : {};
            const response = await axios.get('/contacts', { params });
            return response.data;
        } catch (error) {            
            throw new Error(error.response?.data?.message || 'Error al obtener contactos');
        }
    },

    // Actualizar estado de contacto
    updateStatus: async (id, status) => {
        try {
            const response = await axios.patch(`/contacts/${id}/status`, { status });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error al actualizar contacto');
        }
    },

    // Crear contacto
    create: async (data) => {
        try {
            const response = await axios.post('/contacts', data);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error al crear contacto');
        }
    },
};
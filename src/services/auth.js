import axios from './axios.config';

export const authService = {
    // Registro
    register: async (userData) => {
        try {
            const response = await axios.post('/auth/register', userData);
            if (response.data.token) {
                localStorage.setItem('adminToken', response.data.token);
                localStorage.setItem('adminUser', JSON.stringify(response.data.user));
            }
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Error al registrarse',
            };
        }
    },

    // Login
    login: async (username, password) => {
        try {
            const response = await axios.post('/auth/login', { username, password });
            if (response.data.token) {
                localStorage.setItem('adminToken', response.data.token);
                localStorage.setItem('adminUser', JSON.stringify(response.data.user));
            }
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Credenciales inválidas',
            };
        }
    },

    // Logout
    logout: () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
    },

    // Verificar si está autenticado
    isAuthenticated: () => {
        return !!localStorage.getItem('adminToken');
    },

    // Obtener usuario actual
    getUser: () => {
        const user = localStorage.getItem('adminUser');
        return user ? JSON.parse(user) : null;
    },

    // Obtener token
    getToken: () => {
        return localStorage.getItem('adminToken');
    },

    // Validar token
    validateToken: async () => {
        try {
            const response = await axios.get('/auth/validate');
            return { success: true, user: response.data };
        } catch (error) {
            authService.logout();
            return { success: false };
        }
    },
};
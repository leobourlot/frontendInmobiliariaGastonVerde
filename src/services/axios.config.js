import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor para agregar token JWT automáticamente
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('adminToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor para manejar errores 401 (CORREGIDO)
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        // Solo redirigir a login si:
        // 1. Es un error 401
        // 2. NO estamos ya en la página de login
        // 3. NO es una petición a /auth/login o /auth/register
        // 4. NO es una petición a /contacts (que puede fallar por permisos)
        if (
            error.response?.status === 401 &&
            !window.location.pathname.includes('/admin/login') &&
            !window.location.pathname.includes('/admin/register') &&
            !error.config?.url?.includes('/auth/login') &&
            !error.config?.url?.includes('/auth/register') 
            // !error.config?.url?.includes('/contacts')
        ) {
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminUser');
            window.location.href = '/admin/login';
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
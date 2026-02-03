import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/auth';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Verificar si hay token y usuario guardado al montar
        const authenticated = authService.isAuthenticated();
        const savedUser = authService.getUser();

        if (authenticated && savedUser) {
            setIsAuthenticated(true);
            setUser(savedUser);
        } else {
            setIsAuthenticated(false);
            setUser(null);
        }
        
        setIsLoading(false);
    }, []);

    const login = async (username, password) => {
        const result = await authService.login(username, password);
        if (result.success) {
            setIsAuthenticated(true);
            setUser(result.data.user);
        }
        return result;
    };

    const register = async (userData) => {
        const result = await authService.register(userData);
        if (result.success) {
            setIsAuthenticated(true);
            setUser(result.data.user);
        }
        return result;
    };

    const logout = () => {
        authService.logout();
        setIsAuthenticated(false);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, login, register, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
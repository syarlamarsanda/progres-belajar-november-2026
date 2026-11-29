import { createContext, useContext, useState } from 'react';
import { apiRequest } from './api.js';

const AuthContext = createContext(null);

function readSavedUser() {
    try {
        const saved = localStorage.getItem('fwc_user');
        return saved ? JSON.parse(saved) : null;
    } catch (error) {
        return null;
    }
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(readSavedUser);

    function saveLogin(userData) {
        setUser(userData);
        localStorage.setItem('fwc_user', JSON.stringify(userData));
    }

    function clearLogin() {
        setUser(null);
        localStorage.removeItem('fwc_user');
    }

    async function logout() {
        if (user) {
            await apiRequest('/logout', { method: 'POST', token: user.token });
        }
        clearLogin();
    }

    const value = {
        user,
        token: user ? user.token : null,
        saveLogin,
        clearLogin,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}

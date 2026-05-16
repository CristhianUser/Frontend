import React, { useState, useContext } from "react";
import { decodeToken } from "../JwtUtils/jwt";
import tokens from "../JwtUtils/tokenservice"
import { createContext } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(() => {
        const accessToken = tokens.getToken();
        return accessToken ? decodeToken(accessToken) : null;
    });

    const login = (accessToken, refreshToken) => {
        tokens.setTokens(accessToken,refreshToken);
        const userData = decodeToken(accessToken);
        setUser(userData);
    }

    const logout = () => {
        tokens.clearTokens();
        setUser(null);
    }

    const hasRole = (requiredRoles) => {
        if(!user ||  !user.TypeUser) return false;
        const userRol = user.TypeUser;
        const rolesCheck = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];
        return rolesCheck.some(requiredRoles => userRol.includes(requiredRoles));
    }

    const isAuthenticated = !!user; 

    const value = { user, isAuthenticated, login, logout, hasRole };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
    return useContext(AuthContext);
}
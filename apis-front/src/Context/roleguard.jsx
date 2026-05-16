import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../Context/authcontext";

const RoleGuard = ({requiredRoles}) => {
    const {isAuthenticated, user} = useAuth();

    const userRoles = user?.TypeUser || [];

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    const isAuthorized = !requiredRoles || requiredRoles.some(role => userRoles.includes(role));

    if (!isAuthorized) {
        console.warn("Acceso denegado. Rol no autorizado.");
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
}


export default RoleGuard;
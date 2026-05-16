import { useEffect, useState } from "react";
import React from "react";
import auth from "../../Servicios/auth/auth";
import { decodeToken } from "../../JwtUtils/jwt";
import { useNavigate } from "react-router-dom";
import tokens from "../../JwtUtils/tokenservice";
import { useAuth } from "../../Context/authcontext";


const AuthLogin = () => {
    const navigate = useNavigate();
    const [datos, setDatos] = useState({ documento: '', contraseña: '' });
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const {login} = useAuth();

    const handleChange = (e) => {
        setDatos({
            ...datos,
            [e.target.name]: e.target.value
        });
    };

    const handleSignIn = async (e) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true); // Activa el "Verificando..."

        try {
            const response = await auth.signIn(datos);
            const { accessToken, refreshToken } = response.data;
            const tokenPayload = decodeToken(accessToken);
            console.log("Payload completo:", tokenPayload);
            if (tokenPayload && tokenPayload.TypeUser) {
                const roles = tokenPayload.TypeUser;
                console.log("Roles: ", roles);
                login(accessToken,refreshToken);
                // Usamos .includes() correctamente (ojo a la ortografía)
                if (roles.includes('ADMIN') || roles.includes('ROLE_ADMIN')) {
                    navigate('/admin/perfil');
                } else if (roles.includes('USER') || roles.includes('ROLE_USER')) {
                    navigate('/user/perfil');
                } else {
                    console.warn("Rol no reconocido en la lista:", roles);
                    navigate('/home');
                }
            } else {
                setError("El token no contiene información de roles (TypeUser).");
            }
        } catch (err) {
            console.error("Error en el login:", err);
            const errorMensaje = err.response?.data?.message || "Error al conectar con el servidor";
            setError(errorMensaje);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="login-container">
            <h2>Inicio de Sesión</h2>
            <form onSubmit={handleSignIn}>
                <input
                    type="text"
                    name="documento"
                    value={datos.documento}
                    onChange={handleChange}
                    placeholder="Usuario"
                    required
                />
                <input
                    type="password"
                    name="contraseña"
                    value={datos.contraseña}
                    onChange={handleChange}
                    placeholder="Contraseña"
                    required
                />
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Verificando...' : 'Iniciar Sesión'}
                </button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
}

export default AuthLogin;
import { useState } from "react";
import auth from "../../Servicios/auth/auth";
import React from "react";

const AuthRegistro = () => {
    const [datos, setDatos] = useState({ dni: '', password: '' });
    const [mensaje, setMensaje] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setDatos({ 
            ...datos, 
            [e.target.name]: e.target.value 
        });
    };

    const handleSignUp = async (e) => {
        // Bloqueo preventivo redundante
        if (e && e.preventDefault) e.preventDefault();
        
        setMensaje(null);
        setIsLoading(true); 

        try {
            console.log("Intentando conectar a Spring Boot...");
            const response = await auth.signUpUser(datos);
            console.log("Respuesta recibida:", response.data);
            
            setMensaje("¡Usuario registrado con éxito!");
            setDatos({ dni: '', password: '' });
        } catch (error) {
            console.error("Error detectado:", error);
            const errorMsg = error.response?.data?.message || 'Error de conexión / Servidor apagado';     
            setMensaje(`Error: ${errorMsg}`);
        } finally {
            setIsLoading(false); 
        }
    };

    return (
        <div className="login-container">
            <h2>Regístrate</h2>
            {/* 💡 TRUCO: Quitamos el onSubmit de aquí para que el form sea solo un contenedor */}
            <form>
                <input 
                    type="text" 
                    name="dni" 
                    value={datos.dni} 
                    onChange={handleChange} 
                    placeholder="DNI / Usuario" 
                    autoComplete="off"
                    required 
                />
                <input 
                    type="password" 
                    name="password" 
                    value={datos.password} 
                    onChange={handleChange} 
                    placeholder="Contraseña" 
                    required 
                />
                
                {/* 💡 CAMBIO CRUCIAL: type="button" y onClick */}
                <button 
                    type="button" 
                    onClick={handleSignUp} 
                    disabled={isLoading}
                >
                    {isLoading ? 'Procesando...' : 'Registrar'}
                </button>
            </form>

            {mensaje && (
                <p style={{ 
                    color: mensaje.includes("éxito") ? 'green' : 'red',
                    fontWeight: 'bold',
                    marginTop: '15px' 
                }}>
                    {mensaje}
                </p>
            )}
        </div>
    );
};

export default AuthRegistro;
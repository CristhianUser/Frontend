import axios from 'axios';
import tokens from "./tokenservice"

const http = axios.create({
    baseURL: "http://localhost:8080/", // ⬅️ Deja solo la raíz, ya que '/api/admin/v1/' es variable.
});

http.interceptors.request.use(
    (config) => {
        const accessToken = tokens.getToken();

        // Solo adjuntamos el token si existe.
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

http.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const status = error.response ? error.response.status : null;

        // 1. Verificamos si es un error de autenticación (401 o 403)
        // Y nos aseguramos de no haber reintentado ya esta petición (_retry)
        if ((status === 401 || status === 403) && !originalRequest._retry) {
            
            // 🛑 IMPORTANTE: Si la petición que falló es el propio Refresh Token, 
            // detenemos todo para evitar bucles infinitos.
            if (originalRequest.url.includes('/api/auth/v1/refreshToken')) {
                tokens.clearTokens();
                window.location.href = '/login';
                return Promise.reject(error);
            }

            originalRequest._retry = true;

            try {
                const refreshTokenActual = tokens.getRefreshToken();
                
                // Si ni siquiera hay un refresh token guardado, mandamos al login
                if (!refreshTokenActual) {
                    throw new Error("No hay Refresh Token disponible");
                }

                // 2. Intentamos renovar el token con una instancia limpia de axios
                const response = await axios.post('http://localhost:8080/api/auth/v1/refreshToken', {
                    refreshToken: refreshTokenActual
                });

                // 3. Extraemos datos y actualizamos el storage
                const { accessToken, refreshToken } = response.data;
                tokens.setTokens(accessToken, refreshToken);

                // 4. Seteamos el nuevo token en la petición original y reintentamos
                originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                return http(originalRequest);

            } catch (err) {
                // Si algo falla en el proceso de refresh (ej. refresh token expirado)
                console.error("No se pudo refrescar el token, cerrando sesión...");
                tokens.clearTokens();
                window.location.href = '/login';
                return Promise.reject(err);
            }
        }

        // Si el error no es 401/403 o ya se reintentó, pasamos el error normal
        return Promise.reject(error);
    }
);

export default http;
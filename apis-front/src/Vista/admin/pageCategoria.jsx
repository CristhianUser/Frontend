import React, { useState } from "react";
import categoriaService from "../../Servicios/admin/categoria";
import './../../Styles/form.css'

const CategoriaCreate = () => {
    const [nombre, setNombre] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');

    // Función que se llama al cambiar el input
    const handleChange = (e) => {
        setNombre(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Limpiar mensajes y activar loading
        setMessage('');
        setIsLoading(true);

        // 2. Crear el objeto DTO que espera Spring Boot
        const categoriaData = {
            nombre: nombre,
        };

        try {
            // 3. Llamada POST al servicio
            // Asumimos que categoriaService.createCategoria hace un POST a /api/admin/v1/categorias
            const response = await categoriaService.createCategoria(categoriaData);

            // 4. Manejo de éxito
            setNombre(''); // Limpiar el formulario
            setMessage(`Categoría "${response.data.nombre}" creada con éxito!`);
            console.log('Categoría creada:', response.data);

            // Opcional: Redirigir o recargar la lista de categorías

        } catch (error) {
            // 5. Manejo de errores (ej: 409 Conflict si ya existe, o 403 Forbidden por JWT)
            const errorMessage = error.response?.data?.message || 'Error desconocido al crear la categoría.';
            setMessage(`Error: ${errorMessage}`);
            console.error("Error al crear la categoría:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="content-form">
            <div className="container-form">
                <h2>Crear Nueva Categoría</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                    <label htmlFor="nombre">Nombre de la Categoría</label>
                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            value={nombre}
                            onChange={handleChange}
                            placeholder="Ej: Electrónica, Ropa, etc."
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <button type="submit" disabled={isLoading}>
                        {isLoading ? 'Creando...' : 'Guardar Categoría'}
                    </button>
                </form>

                {message && (
                    <p style={{ color: message.startsWith('Error') ? 'red' : 'green' }}>
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
};

export default CategoriaCreate;
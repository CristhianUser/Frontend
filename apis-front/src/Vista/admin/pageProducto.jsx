import React, { useState } from "react";
import productoServicio from "../../Servicios/admin/productos";

const ProductoCreate = () => {
    const [datos, setDatos] = useState({
        nombre: '',
        idCategoria: '', 
        stock: '',
        descripcion: ''
    });

    const [fotoFile, setFotoFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDatos(prevDatos => ({ ...prevDatos, [name]: value }));
    };

    const handleFileChange = (e) => {
        setFotoFile(e.target.files[0]); 
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsLoading(true);

        if (!fotoFile) {
            setMessage('Por favor, selecciona una imagen para el producto.');
            setIsLoading(false);
            return;
        }

        // LÓGICA DE MULTIPART/FORMDATA REFORZADA
        const formData = new FormData();
        
        // 1. Preparamos el objeto de datos
        const productoData = {
            nombre: datos.nombre,
            idCategoria: parseInt(datos.idCategoria), 
            stock: parseInt(datos.stock),
            descripcion: datos.descripcion
        };

        // 2. 🛑 CAMBIO CLAVE: En lugar de enviar un String, enviamos un BLOB con el tipo application/json
        // Esto permite que @RequestPart en Java lo reconozca y no lo bloquee por seguridad.
        const productoBlob = new Blob([JSON.stringify(productoData)], {
            type: 'application/json'
        });

        // 3. Empaquetamos con los nombres exactos que espera tu @RequestPart en el controlador
        formData.append("fotoFile", fotoFile); // Coincide con @RequestPart("fotoFile")
        formData.append("producto", productoBlob); // Coincide con @RequestPart("producto")

        try {
            // Enviamos el formData completo
            const response = await productoServicio.createProducto(formData);
            
            setMessage(`Producto "${response.data.nombre}" creado con éxito!`);
            
            // Limpieza del formulario y el input file
            setDatos({ nombre: '', idCategoria: '', stock: '', descripcion: '' });
            setFotoFile(null);
            e.target.reset(); // Resetea el input file físicamente

        } catch (error) {
            console.error("Error al crear el producto:", error);
            const errorMensaje = error.response?.data?.message || "Error al conectar con el servidor.";
            
            if (error.response?.status === 403) {
                 setMessage(`Error 403: No tienes permisos de ADMIN o el formato de la petición fue rechazado.`);
            } else {
                 setMessage(`Error: ${errorMensaje}`);
            }

        } finally {
            setIsLoading(false);
        }
    }
    
    return (
        <div style={{ padding: '20px' }}>
            <h2>Crear Producto</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <input type="text" name="nombre" value={datos.nombre} onChange={handleChange} placeholder="Nombre" required />
                </div>
                <div>
                    <input type="number" name="idCategoria" value={datos.idCategoria} onChange={handleChange} placeholder="ID Categoría" required />
                </div>
                <div>
                    <input type="number" name="stock" value={datos.stock} onChange={handleChange} placeholder="Stock" required />
                </div>
                <div>
                    <textarea name="descripcion" value={datos.descripcion} onChange={handleChange} placeholder="Descripción" required />
                </div>
                <div style={{ margin: '10px 0' }}>
                    <label>Foto del Producto:</label><br/>
                    <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleFileChange} 
                        required 
                    />
                </div>

                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Guardando...' : 'Crear Producto'}
                </button>
            </form>
            {message && <p style={{ color: message.includes('éxito') ? 'green' : 'red' }}>{message}</p>}
        </div>
    );
}

export default ProductoCreate;
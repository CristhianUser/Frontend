import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CategoriaServicio from "../../Servicios/admin/categoria";
import CategoriaCreate from "./pageCategoria";

const CategoriaList = () => {
    const [categorias, setCategorias] = useState([]);
    // 1. Estado para controlar qué vista mostrar
    const [mostrandoFormulario, setMostrandoFormulario] = useState(false);

    useEffect(() => {
        cargarCategorias();
    }, []);

    const cargarCategorias = () => {
        CategoriaServicio.allCategoria()
            .then(response => {
                const data = response.data;
                if (Array.isArray(data)) {
                    setCategorias(data);
                } else if (data && Array.isArray(data.content)) {
                    setCategorias(data.content);
                } else {
                    setCategorias([]);
                }
            })
            .catch(error => {
                console.error("Error al cargar categorías:", error);
                setCategorias([]);
            });
    };

    // 2. Si el estado es true, mostramos el formulario en lugar de la lista
    if (mostrandoFormulario) {
        return (
            <CategoriaCreate 
                onCerrar={() => {
                    setMostrandoFormulario(false);
                    cargarCategorias(); // Recargamos la lista por si hubo cambios
                }} 
            />
        );
    }

    // 3. Si el estado es false, se muestra la lista normal
    return (
        <div className="container-categorias container">
            <div className="titulo-content">
                <h1 className="titulo">Lista de Categorias</h1>
                {/* 4. Cambiamos el estado al hacer clic */}
                <button 
                    className="add-btn" 
                    onClick={() => setMostrandoFormulario(true)}
                >
                    Agregar
                </button>
            </div>

            <table className="lista-categorias lista">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre de Categoría</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        Array.isArray(categorias) && categorias.length > 0 ? (
                            categorias.map(categoria => (
                                <tr key={categoria.id}>
                                    <td>{categoria.id}</td>
                                    <td>{categoria.nombre}</td>
                                    <td>
                                        <Link className="edit-btn">Editar</Link> 
                                        <Link className="delete-btn">Eliminar</Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" style={{ textAlign: 'center' }}>No hay datos disponibles</td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    );
}

export default CategoriaList;
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import productoServicio from "../../Servicios/admin/productos";

const ProductoList = () => {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        productoServicio.allProductos()
            .then(response => {
                const data = response.data;
                if (Array.isArray(data)) {
                    setProductos(data);
                } else if (data && Array.isArray(data.content)) {
                    setProductos(data.content)
                } else {
                    console.error("Los datos recibidos no son un array:", data);
                    setCategorias([]);
                }
            })
            .catch(error => {
                console.error("Error al cargar productos:", error);
                setCategorias([]);
            })
    }, []);

    return (
        <div className="container-productos container">
            
            <div className="titulo-content">
                <h1 className="titulo">Lista de Productos</h1>
                <button className="add-btn">Agregar</button>
            </div>

            {/* 💡 CORRECCIÓN 3: Estás mapeando categorías, pero el contenedor es una <table>.
                   Lo más común es que mapees filas (<tr>) o, si no usas <table>, solo divs.
                   Usaremos una tabla estándar para el ejemplo. */}

            <table className="lista-productos lista">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre de Producto</th>
                        <th>Categoria</th>
                        <th>Stock</th>
                        <th>Descripcion</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        Array.isArray(productos) && productos.length > 0 ? (
                            productos.map(producto => (
                                <tr key={producto.id}>
                                    <td>{producto.id}</td>
                                    <td>{producto.nombre}</td>
                                    <td>{producto.categoria}</td>
                                    <td>{producto.stock}</td>
                                    <td>{producto.descripcion}</td>
                                    <td>
                                        <Link className="edit-btn">Editar</Link> <Link className="delete-btn">Eliminar</Link>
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

export default ProductoList;
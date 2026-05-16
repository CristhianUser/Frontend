import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import UsuarioServicio from "../../Servicios/admin/usuarios";

const UsuarioList = () => {
    const [usuarios, setUsuarios] = useState([]);

    useEffect(() => {
        UsuarioServicio.allUsuario()
            .then(response => {
                const data = response.data;
                if (Array.isArray(data)) {
                    setUsuarios(data);
                } else if (data && Array.isArray(data.content)) {
                    // Si el backend usa paginación de Spring Data (Page<T>)
                    setUsuarios(data.content);
                } else {
                    // Si no es un array, lo reseteamos a vacío para que .map no falle
                    console.error("Los datos recibidos no son un array:", data);
                    setUsuarios([]);
                }
            })
            .catch(error => {
                console.error("Error al cargar categorías:", error);
                setUsuarios([]);
            })
    }, []);

    return (
        <div className="container-usuarios container">

            <div className="titulo-content">
                <h1 className="titulo">Lista de Usuarios</h1>
                <button className="add-btn">Agregar</button>
            </div>
            {/* 💡 CORRECCIÓN 3: Estás mapeando categorías, pero el contenedor es una <table>.
                       Lo más común es que mapees filas (<tr>) o, si no usas <table>, solo divs.
                       Usaremos una tabla estándar para el ejemplo. */}

            <table className="lista-usuarios lista">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Documento</th>
                        <th>Nombre</th>
                        <th>Apellidos</th>
                        <th>Roles</th>
                        <th>Accion</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        Array.isArray(usuarios) && usuarios.length > 0 ? (
                            usuarios.map(usuario => (
                                <tr key={usuario.id}>
                                    <td>{usuario.id}</td>
                                    <td>{usuario.numeroDoc}</td>
                                    <td>{usuario.nombres}</td>
                                    <td>{usuario.apellidoPaterno} {usuario.apellidoMaterno}</td>
                                    <td>{usuario.roles[0]} {usuario.roles[1]}</td>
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
    )
}

export default UsuarioList;
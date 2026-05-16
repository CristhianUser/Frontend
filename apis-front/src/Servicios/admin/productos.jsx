import axios from "axios";
import http from "../../JwtUtils/api";

class productoServicio {
    
    allProductos(){
        return http.get('api/admin/v1/listProductos');
    }

    findById(id){
        return http.get(`api/admin/v1/producto/${id}`);
    }

    createProducto(datos){
        return http.post('api/admin/v1/createProducto', datos);
    }

}

export default new productoServicio();
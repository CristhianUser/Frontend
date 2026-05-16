import axios from "axios";
import http from "../../JwtUtils/api";

class CategoriaServicio{

    allCategoria(){
        return http.get('api/admin/v1/listCategorias');
    }

    findById(id){
        return http.get(`api/admin/v1/categoria/${id}`)
    }

    createCategoria(datos){
        return http.post('api/admin/v1/createCategoria', datos); 
    }

}

export default new CategoriaServicio();
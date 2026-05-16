import axios from "axios";
import http from "../../JwtUtils/api";

class UsuarioServicio{

    allUsuario(){
        return http.get('api/admin/v1/listUsuarios');
    }

    findById(id){
        return http.get(`api/admin/v1/usuario/${id}`);
    }

    createUsuario(datos){
        return http.post('api/admin/v1/createUsuario',datos);
    }

}

export default new UsuarioServicio();
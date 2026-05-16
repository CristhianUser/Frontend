import axios from "axios";
const url_admin = "http://localhost:8080/api/usuario/v1"; 

class productoServicioUser{

    allProductos(){
        return axios.get(`${url_admin}/listProductos`)
    }

    findById(id){
        return axios.get(`${url_admin}/producto/${id}`);
    }
    
}
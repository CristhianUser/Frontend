import React from "react";
import axios from "axios";

const url_public = "http://localhost:8080/api/auth/v1";

class authService{

    signUpUser(datos){
        return axios.post(`${url_public}/signUp/user`,datos)
    }

    signIn(datos){
        return axios.post(`${url_public}/SignIn`, datos)
    }

    signUpAdmin(datos){
        return axios.post(`${url_public}/SignUp/admin`, datos)
    }

}

export default new authService();
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AuthLogin from './Vista/auth/login'
import AuthRegistro from './Vista/auth/registro'
import CategoriaList from './Vista/admin/pageListCategorias'
import CategoriaCreate from './Vista/admin/pageCategoria'
import ProductoCreate from './Vista/admin/pageProducto'
import RoleGuard from './Context/roleguard'
import ProductoList from './Vista/admin/pageListProductos'
import UsuarioList from './Vista/admin/pageListUsuarios'
import './Styles/lista.css'
import './Styles/global.css'


function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route exact path="/login" element={<AuthLogin />}></Route>
      <Route exact path="/registro" element={<AuthRegistro />}></Route>
      <Route exact path="/crearProducto" element={<ProductoCreate/>}></Route>
      <Route element={<RoleGuard requiredRoles={['ADMIN']} />}>
        <Route exact path="/listCategorias" element={<CategoriaList />}></Route>      
        <Route exact path="/crearCategoria" element={<CategoriaCreate />}></Route>
        <Route exact path="/listProductos" element={<ProductoList />}></Route>
        <Route exact path="/listUsuarios" element={<UsuarioList />}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App

import React, { createContext, useContext, useEffect, useState } from 'react';
import { getClienteAutenticado } from '../auth/authCliente';
import { getProveedorAutenticado } from '../auth/authProveedor';
import { getAdminAutenticado } from '../auth/authAdmin';
import { useLocation } from 'react-router-dom';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [cliente, setCliente] = useState(null);
  const [proveedor, setProveedor] = useState(null);
  const [admin, setAdmin] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    const ignorar = [
      '/login-cliente',
      '/registro-cliente',
      '/login-proveedor',
      '/registro-proveedor',
      '/login-admin',
    ];
    if (ignorar.includes(path)) return;

    //Zona para el administrador
    if (path.startsWith('/admin')) {
      getAdminAutenticado()
        .then(user => {
          setAdmin(user);
          if (user) {
            setCliente(null);
            setProveedor(null);
          }
        })
        .catch(() => setAdmin(null));

      //Zona para el proveedor
    } else if (path.startsWith('/proveedor') || path.startsWith('/proveedores')) {
      getProveedorAutenticado()
        .then(user => {
          setProveedor(user);
          if (user) {
            setCliente(null);
            setAdmin(null);
          }
        })
        .catch(() => setProveedor(null));

      // Zona para el cliente
    } else {
      getClienteAutenticado()
        .then(user => {
          setCliente(user);
          if (user) {
            setProveedor(null);
            setAdmin(null);
          }
        })
        .catch(() => setCliente(null));
    }
  }, [location.pathname]);

  return (
    <AuthContext.Provider value={{ cliente, setCliente, proveedor, setProveedor, admin, setAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

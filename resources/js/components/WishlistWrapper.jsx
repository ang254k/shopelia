import React, { useEffect, useState } from 'react';
import Wishlist from '../pages/Wishlist';
import { getClienteAutenticado } from '../auth/authCliente';
import { useNavigate } from 'react-router-dom';

export default function WishlistWrapper() {
  const [correo, setCorreo] = useState('');
  const [cargando, setCargando] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getClienteAutenticado()
      .then(usuario => {
        if (usuario) {
          setCorreo(usuario.correo);
        } else {
          navigate('/login-cliente');
        }
      })
      .catch(() => navigate('/login-cliente'))
      .finally(() => setCargando(false));
  }, [navigate]);

  if (cargando) return <p>Cargando...</p>;
  if (!correo) return null;

  return <Wishlist correo={correo} />;
}
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginCliente, getClienteAutenticado } from '../auth/authCliente';
import { useAuth } from '../context/AuthContext';
import { BotonAtrasNaranja } from '../components/BotonesNaranjas';
import axios from '../axiosConfig'

const colorNaranja = '#FA8232';
const azulito = '#56a6e4';

const styles = {
  pageBg: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #fff8f4 0%, #ffe9d2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    fontFamily: "'Roboto', Arial, sans-serif"
  },
  backBtnWrapper: {
    alignSelf: 'flex-start',
    marginLeft: '90px',
    marginBottom: '24px'
  },
  card: {
    background: '#fff',
    borderRadius: '20px',
    padding: '36px 28px 30px 28px',
    boxShadow: '0 4px 24px 0 rgba(250,130,50,0.13), 0 1.5px 4px rgba(0,0,0,0.08)',
    maxWidth: '400px',
    width: '100%',
    textAlign: 'center',
    position: 'relative'
  },
  heading: {
    fontFamily: "'Montserrat', Arial, sans-serif",
    color: colorNaranja,
    fontWeight: 700,
    fontSize: '1.6rem',
    marginBottom: '24px',
    letterSpacing: '.02em'
  },
  input: {
    width: '100%',
    padding: '13px',
    marginBottom: '13px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    fontSize: '1rem',
    outline: 'none',
    fontFamily: "'Roboto', Arial, sans-serif",
    background: '#fff8f4',
    boxSizing: 'border-box',
    transition: 'border 0.2s'
  },
  button: {
    width: '100%',
    padding: '13px',
    backgroundColor: colorNaranja,
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1.08rem',
    fontWeight: 600,
    letterSpacing: '.02em',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'background 0.18s, box-shadow 0.15s, transform 0.12s',
    boxShadow: '0 2px 10px 0 rgba(250,130,50,0.08)'
  },
  error: {
    background: '#fff5ef',
    color: '#e74c3c',
    padding: '10px',
    borderRadius: '8px',
    margin: '0 0 16px 0',
    fontSize: '1rem'
  },
  success: {
    background: '#e6f3fd',
    color: azulito,
    padding: '10px',
    borderRadius: '8px',
    margin: '0 0 16px 0',
    fontWeight: 600,
    fontSize: '1rem'
  }
};

export default function LoginCliente() {
  const [correo, setCorreo] = useState('');
  const [contrasenya, setContrasenya] = useState('');
  const [error, setError] = useState('');
  const [loginOk, setLoginOk] = useState(false);
  const { setCliente, cliente } = useAuth();
  const navigate = useNavigate();

  const sincronizarCarrito = async (correo) => {
    try {
      const carritoLocal = JSON.parse(localStorage.getItem('carrito')) || [];
      if (carritoLocal.length === 0) return;

      await axios.post('/api/carrito/sincronizar', {
        cliente_correo: correo,
        carrito: carritoLocal,
      });

      localStorage.removeItem('carrito');
    } catch (error) {
      console.error('Error sincronizando carrito:', error);
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoginOk(false);
    try {
      await loginCliente(correo, contrasenya);
      setLoginOk(true);
      setTimeout(async () => {
        const user = await getClienteAutenticado();
        if (user) {
          setCliente(user);
          await sincronizarCarrito(user.correo);
          navigate('/');
        } else {
          setError('No se pudo obtener el cliente autenticado');
          setLoginOk(false);
        }
      }, 700);
    } catch (err) {
      setError(err.mensaje || 'Error al iniciar sesión');
      setLoginOk(false);
    }
  };

  return (
    <div style={styles.pageBg}>
      <div style={styles.backBtnWrapper}>
        <BotonAtrasNaranja onClick={() => navigate(-1)} />
      </div>
      <div style={styles.card}>
        <h2 style={styles.heading}>Iniciar sesión Cliente</h2>
        {error && <div style={styles.error}>{error}</div>}
        {loginOk && <div style={styles.success}>¡Login correcto! Te estamos redirigiendo...</div>}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Correo"
            value={correo}
            onChange={e => setCorreo(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={contrasenya}
            onChange={e => setContrasenya(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
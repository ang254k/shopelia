import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProveedorAutenticado } from '../auth/authProveedor';

const colorPrimary = "#FA8232";

const styles = {
  pageBg: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #fff8f4 0%, #ffe9d2 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Roboto', Arial, sans-serif"
  },
  card: {
    background: '#fff',
    borderRadius: '20px',
    padding: '42px 36px 36px 36px',
    boxShadow: '0 4px 28px 0 rgba(250,130,50,0.13), 0 1.5px 4px rgba(0,0,0,0.07)',
    maxWidth: '370px',
    width: '100%',
    textAlign: 'center',
    position: 'relative'
  },
  iconCircle: {
    background: '#fa82321a',
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px auto'
  },
  heading: {
    fontFamily: "'Montserrat', Arial, sans-serif",
    color: colorPrimary,
    fontWeight: 700,
    fontSize: '2.1rem',
    margin: '0 0 10px 0',
    letterSpacing: '.02em'
  },
  subtitle: {
    fontSize: '1.13rem',
    color: '#444',
    marginBottom: '18px'
  },
  welcome: {
    fontSize: '.98rem',
    color: '#888',
    marginBottom: '22px'
  },
  buttonGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginTop: '16px'
  },
  button: {
    backgroundColor: colorPrimary,
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '13px 0',
    fontSize: '1.09rem',
    fontFamily: "'Roboto', Arial, sans-serif",
    fontWeight: 600,
    letterSpacing: '.02em',
    cursor: 'pointer',
    transition: 'background 0.18s, box-shadow 0.18s, transform 0.12s',
    boxShadow: '0 2px 10px 0 rgba(250,130,50,0.11)'
  },
  buttonHover: {
    backgroundColor: '#dd6c13',
    transform: 'translateY(-2px) scale(1.02)'
  }
};

export default function ZonaProveedores() {
  const navigate = useNavigate();
  const [hoveredBtn, setHoveredBtn] = useState('');

  useEffect(() => {
    getProveedorAutenticado().then(user => {
      if (user) navigate('/proveedor');
    });
  }, [navigate]);

  return (
    <div style={styles.pageBg}>
      <div style={styles.card}>
        <div style={styles.iconCircle}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4.2" fill="#FA8232" />
            <ellipse cx="12" cy="17" rx="7" ry="4.5" fill="#FA8232" opacity="0.30" />
          </svg>
        </div>
        <h1 style={styles.heading}>Zona de Proveedores</h1>
        <div style={styles.subtitle}>Bienvenido/a a tu área exclusiva</div>
        <div style={styles.welcome}>
          Regístrate o inicia sesión para gestionar tus productos y marcas.
        </div>
        <div style={styles.buttonGroup}>
          <button
            style={{
              ...styles.button,
              ...(hoveredBtn === 'login' ? styles.buttonHover : {})
            }}
            onMouseEnter={() => setHoveredBtn('login')}
            onMouseLeave={() => setHoveredBtn('')}
            onClick={() => navigate('/login-proveedor')}
          >
            Iniciar sesión
          </button>
          <button
            style={{
              ...styles.button,
              ...(hoveredBtn === 'register' ? styles.buttonHover : {})
            }}
            onMouseEnter={() => setHoveredBtn('register')}
            onMouseLeave={() => setHoveredBtn('')}
            onClick={() => navigate('/registro-proveedor')}
          >
            Registrarse
          </button>
        </div>
      </div>
    </div>
  );
}

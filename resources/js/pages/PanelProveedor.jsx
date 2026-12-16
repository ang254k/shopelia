import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { logoutProveedor } from '../auth/authProveedor';
import { BotonAtrasNaranja } from '../components/BotonesNaranjas';

const colorNaranja = '#FA8232';
const colorAzul = '#1B6392';

const styles = {
  pageBg: {
    minHeight: '100vh',
    background: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    fontFamily: "'Roboto', Arial, sans-serif"
  },
  backBtnWrapper: {
    alignSelf: 'flex-start',
    marginTop: '38px',
    marginLeft: '24px',
    marginBottom: '10px'
  },
  card: {
    background: '#fff',
    borderRadius: '22px',
    padding: '38px 36px 30px 36px',
    boxShadow: '0 4px 24px 0 rgba(27,99,146,0.13), 0 2px 10px rgba(0,0,0,0.08)',
    maxWidth: '440px',
    width: '100%',
    textAlign: 'center'
  },
  heading: {
    fontFamily: "'Montserrat', Arial, sans-serif",
    color: colorAzul,
    fontWeight: 700,
    fontSize: '1.5rem',
    marginBottom: '18px',
    letterSpacing: '.01em'
  },
  subtitle: {
    fontSize: '1.1rem',
    color: colorAzul,
    marginBottom: '18px'
  },
  actions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    alignItems: 'stretch',
    margin: '28px 0 18px 0'
  },
  buttonPrimary: {
    backgroundColor: colorNaranja,
    color: '#fff',
    border: 'none',
    borderRadius: '9px',
    padding: '16px 0',
    fontSize: '1.15rem',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'Roboto, sans-serif',
    transition: 'background 0.18s, transform 0.12s, box-shadow 0.18s',
    boxShadow: '0 2px 10px 0 rgba(250,130,50,0.09)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '11px'
  },
  buttonPrimaryHover: {
    backgroundColor: '#DD6C13',
    transform: 'translateY(-2px) scale(1.02)'
  },
  buttonAzul: {
    backgroundColor: colorAzul,
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '14px 0',
    fontSize: '1.08rem',
    fontWeight: 600,
    cursor: 'pointer',
    width: '100%',
    marginTop: '8px',
    fontFamily: 'Roboto, sans-serif',
    transition: 'background 0.15s, box-shadow 0.13s, transform 0.11s'
  },
  buttonAzulHover: {
    backgroundColor: '#144a6b',
    transform: 'translateY(-2px) scale(1.02)'
  }
};

const iconos = {
  marca: '🏷️',
  producto: '📦',
  editar: '✏️'
};

export default function PanelProveedor() {
  const { proveedor, setProveedor } = useAuth();
  const navigate = useNavigate();
  const [hoverBtn, setHoverBtn] = useState('');
  const [logoutHover, setLogoutHover] = useState(false);

  // Si no hay proveedor autenticado redirige a /404
  React.useEffect(() => {
    if (!proveedor) {
      navigate('/proveedores');
    }
  }, [proveedor, navigate]);

  const handleLogout = async () => {
    await logoutProveedor();
    setProveedor(null);
    navigate('/proveedor');
  };

  return (
    <div style={styles.pageBg}>
      <div style={styles.backBtnWrapper}>
        <BotonAtrasNaranja onClick={() => navigate(-1)} />
      </div>
      <div style={styles.card}>
        <h1 style={styles.heading}>
          ¡Bienvenid@, {proveedor?.nombre_empresa}!
        </h1>
        <div style={styles.subtitle}>¿Qué deseas hacer hoy?</div>

        <div style={styles.actions}>
          <button
            style={{
              ...styles.buttonPrimary,
              ...(hoverBtn === 'marca' ? styles.buttonPrimaryHover : {})
            }}
            onClick={() => navigate('/proveedor/gestionar-marcas')}
            onMouseEnter={() => setHoverBtn('marca')}
            onMouseLeave={() => setHoverBtn('')}
          >
            <span>{iconos.marca}</span>
            Gestionar marcas
          </button>
          <button
            style={{
              ...styles.buttonPrimary,
              ...(hoverBtn === 'subir' ? styles.buttonPrimaryHover : {})
            }}
            onClick={() => navigate('/proveedor/subir-producto')}
            onMouseEnter={() => setHoverBtn('subir')}
            onMouseLeave={() => setHoverBtn('')}
          >
            <span>{iconos.producto}</span>
            Subir producto
          </button>
          <button
            style={{
              ...styles.buttonPrimary,
              ...(hoverBtn === 'editar' ? styles.buttonPrimaryHover : {})
            }}
            onClick={() => navigate('/proveedor/editar-productos')}
            onMouseEnter={() => setHoverBtn('editar')}
            onMouseLeave={() => setHoverBtn('')}
          >
            <span>{iconos.editar}</span>
            Editar productos
          </button>
        </div>

        <button
          onClick={handleLogout}
          style={{
            ...styles.buttonAzul,
            ...(logoutHover ? styles.buttonAzulHover : {})
          }}
          onMouseEnter={() => setLogoutHover(true)}
          onMouseLeave={() => setLogoutHover(false)}
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
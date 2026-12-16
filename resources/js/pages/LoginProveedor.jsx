import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginProveedor, getProveedorAutenticado } from '../auth/authProveedor';
import { useAuth } from '../context/AuthContext';
import { BotonAtrasNaranja } from '../components/BotonesNaranjas';

const colorNaranja = '#FA8232';

const styles = {
  pageBg: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #fff8f4 0%, #ffe9d2 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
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
  }
};

export default function LoginProveedor() {
  const [correo, setCorreo] = useState('');
  const [contrasenya, setContrasenya] = useState('');
  const [error, setError] = useState('');
  const [btnHover, setBtnHover] = useState(false);
  const { setProveedor, proveedor } = useAuth();
  const navigate = useNavigate();

  // Si ya hay proveedor autenticado, redirige directamente al panel
  useEffect(() => {
    if (proveedor) {
      navigate('/proveedor');
    } else {
      getProveedorAutenticado().then(user => {
        if (user) {
          setProveedor(user);
          navigate('/proveedor');
        }
      });
    }
    // eslint-disable-next-line
  }, [proveedor, navigate]);

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      await loginProveedor(correo, contrasenya);
      setTimeout(async () => {
        const user = await getProveedorAutenticado();
        if (user) {
          setProveedor(user);
          navigate('/proveedor');
        } else {
          setError('No se pudo obtener el proveedor autenticado');
        }
      }, 300);
    } catch (err) {
      setError(err.mensaje || 'Error al iniciar sesión');
    }
  };

  return (
    <div style={styles.pageBg}>
      <div style={styles.backBtnWrapper}>
        <BotonAtrasNaranja onClick={() => navigate(-1)} />
      </div>
      <div style={styles.card}>
        <h2 style={styles.heading}>Iniciar sesión Proveedor</h2>
        {error && <div style={styles.error}>{error}</div>}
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
          <button
            type="submit"
            style={{
              ...styles.button,
              ...(btnHover ? { backgroundColor: '#DD6C13', transform: 'translateY(-2px) scale(1.02)' } : {})
            }}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { registerCliente, getClienteAutenticado } from '../auth/authCliente';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BotonAtrasNaranja } from '../components/BotonesNaranjas';

const colorNaranja = '#FA8232';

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
    marginBottom: '4px',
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
    boxShadow: '0 2px 10px 0 rgba(250,130,50,0.08)',
    opacity: 1
  },
  buttonDisabled: {
    backgroundColor: '#f3c3a2',
    cursor: 'not-allowed',
    opacity: 0.7
  },
  error: {
    background: '#fff5ef',
    color: '#e74c3c',
    padding: '10px',
    borderRadius: '8px',
    margin: '0 0 16px 0',
    fontSize: '1rem'
  },
  smallError: {
    color: '#e74c3c',
    fontSize: '0.98em',
    marginBottom: '8px',
    textAlign: 'left',
    width: '100%',
    minHeight: '16px'
  }
};

// Validaciones para registrarse
function validarCampo(name, value) {
  switch (name) {
    case 'correo':
      return /^[\w.-]+@(gmail|outlook|hotmail|yahoo|live|icloud|protonmail|aol)\.(com|es|net)$/i.test(value)
        ? ''
        : 'El correo no es válido';
    case 'nombre':
    case 'apellidos':
      return /^[A-ZÁÉÍÓÚÑÜ][a-záéíóúñü]+(?: [A-ZÁÉÍÓÚÑÜ][a-záéíóúñü]+)*$/.test(value)
        ? ''
        : 'El nombre no es válido';
    case 'pais':
      return !value || /^[A-ZÁÉÍÓÚÑÜ][a-záéíóúñü]+(?: [A-ZÁÉÍÓÚÑÜ][a-záéíóúñü]+)*$/.test(value)
        ? ''
        : 'El nombre del país no es válido';
    case 'ciudad':
      return !value || /^[A-ZÁÉÍÓÚÑÜ][a-záéíóúñü]+(?: [A-ZÁÉÍÓÚÑÜ][a-záéíóúñü]+)*$/.test(value)
        ? ''
        : 'El nombre de la ciudad no es válida';
    case 'codigo_postal':
      return value && !/^\d{5}$/.test(value) ? 'El código postal no es válido' : '';
    case 'num_portal':
      return value && !/^\d{1,4}$/.test(value) ? 'El nº de portal no es válido' : '';
    case 'contrasenya':
      return /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":_{}|<>-]).{8,}$/.test(value)
        ? ''
        : 'Mínimo 8 caracteres, 1 mayúscula y 1 especial';
    default:
      return '';
  }
}

// Para comprobar si todo está bien rellenado antes de enviar
function esFormularioValido(formData, errores) {
  const obligatorios = ['correo', 'nombre', 'apellidos', 'contrasenya'];
  for (let campo of obligatorios) {
    if (!formData[campo] || errores[campo]) return false;
  }
  // Los opcionales si están rellenos deben ser válidos
  for (let campo in formData) {
    if (formData[campo] && errores[campo]) return false;
  }
  return true;
}

export default function RegistroCliente() {
  const [formData, setFormData] = useState({
    correo: '', nombre: '', apellidos: '', contrasenya: '',
    pais: '', ciudad: '', codigo_postal: '', calle: '', num_portal: '', puerta: ''
  });
  const [errores, setErrores] = useState({});
  const [error, setError] = useState('');
  const [btnHover, setBtnHover] = useState(false);
  const { setCliente } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrores(prev => ({ ...prev, [name]: validarCampo(name, value) }));
  };

  const handleBlur = e => {
    const { name, value } = e.target;
    setErrores(prev => ({ ...prev, [name]: validarCampo(name, value) }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    // Validar todo antes de enviar por seguridad
    const nuevosErrores = {};
    Object.keys(formData).forEach(name => {
      const err = validarCampo(name, formData[name]);
      if (err) nuevosErrores[name] = err;
    });
    setErrores(nuevosErrores);
    if (Object.values(nuevosErrores).some(Boolean)) {
      setError('Corrige los campos marcados.');
      return;
    }
    try {
      await registerCliente(formData);
      setTimeout(async () => {
        const user = await getClienteAutenticado();
        if (user) {
          setCliente(user);
          navigate('/');
        } else {
          setError('No se pudo autenticar');
        }
      }, 300);
    } catch (err) {
      // Si es error 404 del backend navega a /404
      if (err?.response?.status === 404) {
        navigate('/404');
        return;
      }
      if (err.mensaje?.includes('proveedor')) {
        setError('Cierra sesión de proveedor antes de registrarte');
      } else {
        setError(err.mensaje || 'Error al registrarse');
      }
    }
  };

  return (
    <div style={styles.pageBg}>
      <div style={styles.backBtnWrapper}>
        <BotonAtrasNaranja onClick={() => navigate(-1)} />
      </div>
      <div style={styles.card}>
        <h2 style={styles.heading}>Registro Cliente</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit} autoComplete="off">
          {/* Correo */}
          <input
            name="correo"
            type="email"
            placeholder="Correo electrónico"
            value={formData.correo}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            style={styles.input}
            autoComplete="off"
          />
          <div style={styles.smallError}>{errores.correo}</div>

          {/* Nombre */}
          <input
            name="nombre"
            type="text"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            style={styles.input}
          />
          <div style={styles.smallError}>{errores.nombre}</div>

          {/* Apellidos */}
          <input
            name="apellidos"
            type="text"
            placeholder="Apellidos"
            value={formData.apellidos}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            style={styles.input}
          />
          <div style={styles.smallError}>{errores.apellidos}</div>

          {/* Contraseña */}
          <input
            name="contrasenya"
            type="password"
            placeholder="Contraseña"
            value={formData.contrasenya}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            style={styles.input}
            autoComplete="new-password"
          />
          <div style={styles.smallError}>{errores.contrasenya}</div>

          {/* País */}
          <input
            name="pais"
            type="text"
            placeholder="País"
            value={formData.pais}
            onChange={handleChange}
            onBlur={handleBlur}
            style={styles.input}
          />
          <div style={styles.smallError}>{errores.pais}</div>

          {/* Ciudad */}
          <input
            name="ciudad"
            type="text"
            placeholder="Ciudad"
            value={formData.ciudad}
            onChange={handleChange}
            onBlur={handleBlur}
            style={styles.input}
          />
          <div style={styles.smallError}>{errores.ciudad}</div>

          {/* Código postal */}
          <input
            name="codigo_postal"
            type="text"
            placeholder="Código postal"
            value={formData.codigo_postal}
            onChange={handleChange}
            onBlur={handleBlur}
            style={styles.input}
            maxLength={5}
            pattern="\d*"
          />
          <div style={styles.smallError}>{errores.codigo_postal}</div>

          {/* Calle */}
          <input
            name="calle"
            type="text"
            placeholder="Calle"
            value={formData.calle}
            onChange={handleChange}
            onBlur={handleBlur}
            style={styles.input}
          />
          <div style={styles.smallError}>{errores.calle}</div>

          {/* Número portal */}
          <input
            name="num_portal"
            type="number"
            placeholder="Número portal"
            value={formData.num_portal}
            onChange={handleChange}
            onBlur={handleBlur}
            style={styles.input}
            min={1}
          />
          <div style={styles.smallError}>{errores.num_portal}</div>

          {/* Puerta */}
          <input
            name="puerta"
            type="text"
            placeholder="Puerta"
            value={formData.puerta}
            onChange={handleChange}
            onBlur={handleBlur}
            style={styles.input}
          />
          <div style={styles.smallError}>{errores.puerta}</div>

          <button
            type="submit"
            style={{
              ...styles.button,
              ...(btnHover ? { backgroundColor: '#DD6C13', transform: 'translateY(-2px) scale(1.02)' } : {}),
              ...(!esFormularioValido(formData, errores) ? styles.buttonDisabled : {})
            }}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
            disabled={!esFormularioValido(formData, errores)}
          >
            Registrarse
          </button>
        </form>
      </div>
    </div>
  );
}
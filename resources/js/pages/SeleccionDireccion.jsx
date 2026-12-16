import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { getClienteAutenticado } from '../auth/authCliente';

const SeleccionDireccion = () => {
  const [correo, setCorreo] = useState('');
  const [conectado, setConectado] = useState(false);
  const navigate = useNavigate();

  const [direccionGuardada, setDireccionGuardada] = useState(null);
  const [tipoSeleccion, setTipoSeleccion] = useState('guardada');
  const [formulario, setFormulario] = useState({
    pais: '',
    ciudad: '',
    codigo_postal: '',
    calle: '',
    puerta: '',
    num_portal: ''
  });

  // Estados para hover botones
  const [hoverBotonAtras, setHoverBotonAtras] = useState(false);
  const [hoverBotonContinuar, setHoverBotonContinuar] = useState(false);

  useEffect(() => {
    getClienteAutenticado().then(usuario => {
      if (usuario) {
        setCorreo(usuario.correo);
        setConectado(true);

        axios.get(`/cliente/${usuario.correo}`, { withCredentials: true })
          .then(res => {
            setDireccionGuardada(res.data);
            setFormulario({
              pais: res.data.pais || '',
              ciudad: res.data.ciudad || '',
              codigo_postal: res.data.codigo_postal || '',
              calle: res.data.calle || '',
              puerta: res.data.puerta || '',
              num_portal: res.data.num_portal || ''
            });
          })
          .catch(err => console.error(err));
      } else {
        alert("No autenticado, redirigiendo a login...");
        navigate('/login');
      }
    });
  }, [navigate]);

  const handleInputChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  const actualizarDireccion = () => {
    return axios.put(`/cliente/${correo}`, formulario, { withCredentials: true })
      .then(res => {
        setDireccionGuardada(res.data);
      });
  };

  const handleSeleccion = (e) => {
    const valor = e.target.value;
    setTipoSeleccion(valor);

    if (valor === 'guardada' || valor === 'editar') {
      if (direccionGuardada) {
        setFormulario({
          pais: direccionGuardada.pais || '',
          ciudad: direccionGuardada.ciudad || '',
          codigo_postal: direccionGuardada.codigo_postal || '',
          calle: direccionGuardada.calle || '',
          puerta: direccionGuardada.puerta || '',
          num_portal: direccionGuardada.num_portal || ''
        });
      }
    } else if (valor === 'nueva') {
      setFormulario({
        pais: '',
        ciudad: '',
        codigo_postal: '',
        calle: '',
        puerta: '',
        num_portal: ''
      });
    }
  };

  const handleContinuar = async () => {
    let direccionAEnviar;

    if (tipoSeleccion === 'guardada') {
      direccionAEnviar = direccionGuardada;
    } else {
      direccionAEnviar = formulario;
      if (tipoSeleccion === 'editar') {
        try {
          await actualizarDireccion();
          direccionAEnviar = { ...formulario };
        } catch (err) {
          console.error("Error al actualizar dirección:", err);
          return alert("Error al actualizar la dirección.");
        }
      }
    }

    navigate('/verificacion', { state: { direccion: direccionAEnviar } });
  };

  if (!conectado || !correo) return <p>Cargando dirección...</p>;

  const inputStyle = {
    width: '90%',
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    fontSize: '14px'
  };

  const radioStyle = {
    display: 'block',
    margin: '10px 0'
  };

  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: '#FA8232',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: 'normal', // aquí sin negrita
    transition: 'background-color 0.3s ease',
  };

  const buttonHoverStyle = {
    backgroundColor: '#e6731a', // color un poco más oscuro para hover
  };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '20px' }}>
      <h2 style={{ marginBottom: '20px' }}>Seleccionar Dirección</h2>

      <label style={radioStyle}>
        <input
          type="radio"
          name="tipo"
          value="guardada"
          checked={tipoSeleccion === 'guardada'}
          onChange={handleSeleccion}
        />
        Usar dirección guardada
      </label>

      {tipoSeleccion === 'guardada' && direccionGuardada && (
        <div style={{ marginTop: '10px', border: '1px solid #ccc', padding: '10px', borderRadius: '6px' }}>
          <p><b>País:</b> {direccionGuardada.pais}</p>
          <p><b>Ciudad:</b> {direccionGuardada.ciudad}</p>
          <p><b>Código postal:</b> {direccionGuardada.codigo_postal}</p>
          <p><b>Calle:</b> {direccionGuardada.calle}</p>
          <p><b>Número:</b> {direccionGuardada.num_portal}</p>
          <p><b>Puerta:</b> {direccionGuardada.puerta}</p>
        </div>
      )}

      <label style={radioStyle}>
        <input
          type="radio"
          name="tipo"
          value="editar"
          checked={tipoSeleccion === 'editar'}
          onChange={handleSeleccion}
        />
        Editar dirección guardada
      </label>

      <label style={radioStyle}>
        <input
          type="radio"
          name="tipo"
          value="nueva"
          checked={tipoSeleccion === 'nueva'}
          onChange={handleSeleccion}
        />
        Enviar a otra dirección
      </label>

      {(tipoSeleccion === 'editar' || tipoSeleccion === 'nueva') && (
        <form style={{ marginTop: '20px' }} onSubmit={(e) => { e.preventDefault(); handleContinuar(); }}>
          <fieldset style={{ border: '1px solid #ddd', borderRadius: '6px', padding: '15px' }}>
            <legend style={{ padding: '0 10px', fontWeight: 'bold' }}>
              {tipoSeleccion === 'editar' ? 'Editar dirección guardada' : 'Introducir nueva dirección'}
            </legend>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div>
                <label htmlFor="pais">País</label>
                <input id="pais" name="pais" value={formulario.pais} onChange={handleInputChange} style={inputStyle} />
              </div>
              <div>
                <label htmlFor="ciudad">Ciudad</label>
                <input id="ciudad" name="ciudad" value={formulario.ciudad} onChange={handleInputChange} style={inputStyle} />
              </div>
              <div>
                <label htmlFor="codigo_postal">Código Postal</label>
                <input id="codigo_postal" name="codigo_postal" value={formulario.codigo_postal} onChange={handleInputChange} style={inputStyle} />
              </div>
              <div>
                <label htmlFor="calle">Calle</label>
                <input id="calle" name="calle" value={formulario.calle} onChange={handleInputChange} style={inputStyle} />
              </div>
              <div>
                <label htmlFor="num_portal">Número</label>
                <input id="num_portal" name="num_portal" value={formulario.num_portal} onChange={handleInputChange} style={inputStyle} />
              </div>
              <div>
                <label htmlFor="puerta">Puerta</label>
                <input id="puerta" name="puerta" value={formulario.puerta} onChange={handleInputChange} style={inputStyle} />
              </div>
            </div>
          </fieldset>
        </form>
      )}

      {/* Botones Atras y Continuar */}
      
      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{ ...buttonStyle, ...(hoverBotonAtras ? buttonHoverStyle : {}) }}
          onMouseEnter={() => setHoverBotonAtras(true)}
          onMouseLeave={() => setHoverBotonAtras(false)}
        >
          <img
            src="/imgs/boton_atras_blanco.png"
            alt="Atrás"
            style={{ width: '20px', height: '20px' }}
          />
          Atrás
        </button>

        <button
          type="button"
          onClick={handleContinuar}
          style={{ ...buttonStyle, ...(hoverBotonContinuar ? buttonHoverStyle : {}) }}
          onMouseEnter={() => setHoverBotonContinuar(true)}
          onMouseLeave={() => setHoverBotonContinuar(false)}
        >
          Continuar
          <img
            src="/imgs/flecha_adelante.png"
            alt="Flecha adelante"
            style={{ width: '16px', height: '16px' }}
          />
        </button>
      </div>
    </div>
  );
};

export default SeleccionDireccion;

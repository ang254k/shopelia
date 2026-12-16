import React, { useState, useEffect } from 'react';
import axios from '../axiosConfig';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BotonAtrasNaranja } from '../components/BotonesNaranjas';

const theme = {
  colors: {
    primary: '#FA8232',
    secondary: '#1B6392',
    error: '#e74c3c',
    success: '#E1F0FA',
    successText: '#155A8A',
  },
  fonts: {
    heading: 'Montserrat, sans-serif',
    body: 'Roboto, sans-serif',
  },
  spacing: n => `${n * 8}px`,
  input: {
    padding: '0.5rem',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontFamily: 'Roboto, sans-serif',
    background: '#fff8f4',
  },
  buttonPrimary: {
    backgroundColor: '#FA8232',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '0.8rem',
    cursor: 'pointer',
    fontFamily: 'Roboto, sans-serif',
    fontWeight: 600,
    fontSize: '1rem',
    marginTop: '8px',
    boxShadow: '0 2px 10px 0 rgba(250,130,50,0.08)',
    transition: 'background 0.18s, transform 0.12s'
  },
};

export default function SubirProducto() {
  const { proveedor } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: '', descripcion: '', precio: '', imagen: null, stock: '', id_marca: '', nombre_categoria: '', nombre_subcategoria: '', atributos: {}
  });
  const [marcas, setMarcas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [subcategorias, setSubcategorias] = useState([]);
  const [atributos, setAtributos] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!proveedor) {
      navigate('/proveedores');
      return;
    }
    axios.get('/mis-marcas')
      .then(r => setMarcas(Array.isArray(r.data) ? r.data : []))
      .catch(error => {
        if (error?.response?.status === 404) {
          navigate('/404');
        } else {
          setMarcas([]);
        }
      });
    axios.get('/categorias')
      .then(r => setCategorias(Array.isArray(r.data) ? r.data : []))
      .catch(error => {
        if (error?.response?.status === 404) {
          navigate('/404');
        } else {
          setCategorias([]);
        }
      });
  }, [proveedor, navigate]);

  useEffect(() => {
    if (!form.nombre_categoria) {
      setSubcategorias([]);
      return;
    }
    axios.get(`/subcategorias/${encodeURIComponent(form.nombre_categoria)}`)
      .then(r => setSubcategorias(Array.isArray(r.data) ? r.data : []))
      .catch(error => {
        if (error?.response?.status === 404) {
          navigate('/404');
        } else {
          setSubcategorias([]);
        }
      });
    setForm(f => ({ ...f, nombre_subcategoria: '', atributos: {} }));
  }, [form.nombre_categoria, navigate]);

  useEffect(() => {
    if (!form.nombre_subcategoria) {
      setAtributos([]);
      return;
    }
    axios.get(`/atributos/${encodeURIComponent(form.nombre_categoria)}/${encodeURIComponent(form.nombre_subcategoria)}`)
      .then(r => setAtributos(Array.isArray(r.data) ? r.data : []))
      .catch(error => {
        if (error?.response?.status === 404) {
          navigate('/404');
        } else {
          setAtributos([]);
        }
      });
    setForm(f => ({ ...f, atributos: {} }));
  }, [form.nombre_subcategoria, form.nombre_categoria, navigate]);

  const handleChange = e => {
    const { name, value, files } = e.target;
    if (name === 'imagen') {
      setForm(f => ({ ...f, imagen: files[0] }));
    } else if (name.startsWith('attr_')) {
      const id = name.split('_')[1];
      setForm(f => ({ ...f, atributos: { ...f.atributos, [id]: value } }));
    } else {
      setForm(f => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const datos = new FormData();
    ['nombre', 'descripcion', 'precio', 'stock', 'id_marca', 'nombre_categoria', 'nombre_subcategoria']
      .forEach(k => datos.append(k, form[k]));
    if (form.imagen) datos.append('imagen', form.imagen);
    Object.entries(form.atributos).forEach(([id, val]) => datos.append(`atributos[${id}]`, val));

    try {
      const res = await axios.post('/productos', datos);
      setSuccess(res.data.mensaje || '¡Producto registrado con éxito!');
      setForm({
        nombre: '', descripcion: '', precio: '', imagen: null, stock: '', id_marca: '', nombre_categoria: '', nombre_subcategoria: '', atributos: {}
      });
      setSubcategorias([]);
      setAtributos([]);
    } catch (err) {
      const msg = err.response?.data?.mensaje || err.response?.data?.message || 'Error al subir producto';
      setError(msg);
    }
  };

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: '16px',
        maxWidth: 540,
        margin: '40px auto 0 auto',
        padding: '34px 36px 32px 36px',
        fontFamily: theme.fonts.body,
        boxShadow: '0 8px 24px rgba(27,99,146,0.09)',
        position: 'relative',
      }}
    >
      <div style={{ marginBottom: '24px', alignSelf: 'flex-start' }}>
        <BotonAtrasNaranja onClick={() => navigate(-1)} />
      </div>
      <h2 style={{
        fontFamily: theme.fonts.heading,
        color: theme.colors.secondary,
        marginBottom: theme.spacing(1),
        fontWeight: 700
      }}>
        Subir producto
      </h2>

      {error && (
        <div style={{
          background: '#fff5ef',
          color: theme.colors.error,
          padding: '12px',
          borderRadius: '8px',
          margin: '0 0 18px 0',
          fontWeight: 500
        }}>
          {error}
        </div>
      )}
      {success && (
        <div style={{
          background: theme.colors.success,
          color: theme.colors.successText,
          padding: '12px',
          borderRadius: '8px',
          margin: '0 0 18px 0',
          fontWeight: 500
        }}>
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{
        display: 'grid',
        gap: theme.spacing(1)
      }}>
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required style={theme.input} />
        <textarea name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} required style={{ ...theme.input, minHeight: '70px' }} />
        <input name="precio" type="number" step="0.01" placeholder="Precio" value={form.precio} onChange={handleChange} required style={theme.input} />
        <input name="imagen" type="file" accept="image/*" onChange={handleChange} required style={theme.input} />
        <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} required style={theme.input} />

        {/* Marca */}
        <select name="id_marca" value={form.id_marca} onChange={handleChange} required style={theme.input}>
          <option value="">Elige marca</option>
          {Array.isArray(marcas) && marcas.map(m =>
            <option key={m.id_marca} value={m.id_marca}>{m.nombre}</option>
          )}
        </select>

        {/* Categoría */}
        <select name="nombre_categoria" value={form.nombre_categoria} onChange={handleChange} required style={theme.input}>
          <option value="">Elige categoría</option>
          {Array.isArray(categorias) && categorias.map(c =>
            <option key={c.nombre_categoria} value={c.nombre_categoria}>{c.nombre_categoria}</option>
          )}
        </select>

        {/* Subcategoría */}
        <select name="nombre_subcategoria" value={form.nombre_subcategoria} onChange={handleChange} required disabled={!Array.isArray(subcategorias) || !subcategorias.length} style={theme.input}>
          <option value="">Elige subcategoría</option>
          {Array.isArray(subcategorias) && subcategorias.map(sc =>
            <option key={sc} value={sc}>{sc}</option>
          )}
        </select>

        {/* Atributos dinámicos */}
        {Array.isArray(atributos) && atributos.map(a => (
          <div key={a.id} style={{ display: 'grid', gap: '4px' }}>
            <label style={{ fontFamily: theme.fonts.heading, fontSize: '1rem' }}>{a.nombre}</label>
            <input
              name={`attr_${a.id}`}
              value={form.atributos[a.id] || ''}
              onChange={handleChange}
              placeholder={`Valor de ${a.nombre}`}
              required
              style={theme.input}
            />
          </div>
        ))}

        <button type="submit" style={theme.buttonPrimary}>
          Subir
        </button>
      </form>

      {Array.isArray(categorias) && categorias.length === 0 &&
        <div style={{ color: theme.colors.error, marginTop: 14 }}>
          No hay categorías disponibles. Contacta con el administrador.
        </div>
      }
    </div>
  );
}
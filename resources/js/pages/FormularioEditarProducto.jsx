import React, { useState, useEffect } from 'react';
import axios from '../axiosConfig';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BotonAtrasNaranja } from '../components/BotonesNaranjas';

const theme = {
  colors: {
    primary: '#FA8232',
    secondary: '#1B6392',
    error: '#e74c3c',
    danger: '#E63946',
    dangerHover: '#ba1b1b',
    success: '#1bb799',
    border: '#CCC',
    bg: '#FFF'
  },
  fonts: {
    heading: 'Montserrat, sans-serif',
    body: 'Roboto, sans-serif'
  },
  spacing: n => `${n * 8}px`
};

export default function FormularioEditarProducto() {
  const { id } = useParams();
  const { proveedor } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    precio_original: '',
    stock: '',
    id_marca: '',
    nombre_categoria: '',
    nombre_subcategoria: '',
    imagen: null,
    atributos: {}
  });
  const [marcas, setMarcas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [subcats, setSubcats] = useState([]);
  const [attrs, setAttrs] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteSuccess, setDeleteSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [prodImagen, setProdImagen] = useState(null);
  const [delHover, setDelHover] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!proveedor) return navigate('/proveedores');
    Promise.all([
      axios.get('/mis-marcas'),
      axios.get('/categorias'),
      axios.get(`/producto/${id}`)
    ])
      .then(([rM, rC, rP]) => {
        setMarcas(rM.data);
        setCategorias(rC.data);
        const p = rP.data;
        setProdImagen(p.imagen);
        setForm({
          nombre: p.nombre,
          descripcion: p.descripcion,
          precio: p.precio,
          precio_original: p.precio_original || '',
          stock: p.stock,
          id_marca: p.id_marca,
          nombre_categoria: p.nombre_categoria,
          nombre_subcategoria: p.nombre_subcategoria,
          imagen: null,
          atributos: Array.isArray(p.atributos)
            ? p.atributos.reduce((o, a) => { o[a.id] = a.valor; return o; }, {})
            : {}
        });
      })
      .catch(() => setError('Error cargando datos'))
      .finally(() => setLoading(false));
  }, [id, proveedor, navigate]);

  useEffect(() => {
    if (!form.nombre_categoria) {
      setSubcats([]);
      return;
    }
    axios.get(`/subcategorias/${encodeURIComponent(form.nombre_categoria)}`)
      .then(r => setSubcats(r.data))
      .catch(() => setSubcats([]));
  }, [form.nombre_categoria]);

  useEffect(() => {
    if (form.nombre_categoria && form.nombre_subcategoria) {
      axios
        .get(`/atributos/${encodeURIComponent(form.nombre_categoria)}/${encodeURIComponent(form.nombre_subcategoria)}`)
        .then(r => setAttrs(r.data))
        .catch(() => setAttrs([]));
    } else {
      setAttrs([]);
    }
  }, [form.nombre_categoria, form.nombre_subcategoria]);

  const handleChange = e => {
    const { name, value, files } = e.target;
    if (name === 'imagen') {
      setForm(f => ({ ...f, imagen: files[0] }));
      setProdImagen(null);
    } else if (name.startsWith('attr_')) {
      const idAttr = name.split('_')[1];
      setForm(f => ({
        ...f,
        atributos: { ...f.atributos, [idAttr]: value }
      }));
    } else {
      setForm(f => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const data = new FormData();
    [
      'nombre',
      'descripcion',
      'precio',
      'precio_original',
      'stock',
      'id_marca',
      'nombre_categoria',
      'nombre_subcategoria'
    ].forEach(k => data.append(k, form[k]));
    if (form.imagen) data.append('imagen', form.imagen);
    Object.entries(form.atributos).forEach(([id, val]) => data.append(`atributos[${id}]`, val));

    try {
      await axios.post(`/producto/${id}?_method=PUT`, data);
      setSuccess('¡El producto se actualizó correctamente!');
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al actualizar');
    }
  };

  const handleDelete = async () => {
    setError('');
    try {
      await axios.delete(`/producto/${id}`);
      setDeleteSuccess('Producto eliminado correctamente');
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al eliminar');
    }
  };

  if (loading) {
    return <p style={{ textAlign: 'center', fontFamily: theme.fonts.body }}>Cargando...</p>;
  }

  return (
    <div
      style={{
        fontFamily: theme.fonts.body,
        color: theme.colors.text,
        background: theme.colors.bg,
        minHeight: '100vh'
      }}
    >
      <div
        style={{
          alignSelf: 'flex-start',
          marginLeft: '90px',
          marginBottom: theme.spacing(3)
        }}
      >
        <BotonAtrasNaranja onClick={() => navigate(-1)} />
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          background: '#fff',
          borderRadius: '20px',
          padding: theme.spacing(4),
          boxShadow: '0 4px 24px 0 rgba(250,130,50,0.09), 0 1.5px 4px rgba(0,0,0,0.07)',
          maxWidth: 480,
          width: '100%',
          margin: '0 auto'
        }}
      >
        <h2
          style={{
            fontFamily: theme.fonts.heading,
            color: theme.colors.secondary,
            marginBottom: theme.spacing(2)
          }}
        >
          Editar producto
        </h2>

        {deleteSuccess && (
          <p style={{
            color: '#178a73',
            background: '#e6f5f2',
            padding: theme.spacing(1),
            borderRadius: '8px',
            marginBottom: theme.spacing(2),
            textAlign: 'center'
          }}>
            {deleteSuccess}
            <br />
            <button
              type="button"
              style={{
                background: theme.colors.primary,
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                padding: '0.5rem 1.2rem',
                marginTop: theme.spacing(1),
                cursor: 'pointer',
                fontFamily: theme.fonts.body
              }}
              onClick={() => navigate('/proveedor/editar-productos')}
            >
              Volver a la lista
            </button>
          </p>
        )}

        {!deleteSuccess && (
          <>
            {error && (
              <p style={{
                color: theme.colors.error,
                background: '#fff5ef',
                padding: theme.spacing(1),
                borderRadius: '8px',
                marginBottom: theme.spacing(2),
                textAlign: 'center'
              }}>{error}</p>
            )}

            {success && (
              <p style={{
                color: '#178a73',
                background: '#e6f5f2',
                padding: theme.spacing(1),
                borderRadius: '8px',
                marginBottom: theme.spacing(2),
                textAlign: 'center'
              }}>{success}</p>
            )}

            {/* Campos principales */}
            {[
              { name: 'nombre', placeholder: 'Nombre', required: true },
              { name: 'descripcion', placeholder: 'Descripción', as: 'textarea', required: true },
              { name: 'precio', placeholder: 'Precio', type: 'number', step: '0.01', required: true },
              { name: 'stock', placeholder: 'Stock', type: 'number', required: true }
            ].map(fld =>
              fld.as === 'textarea' ? (
                <textarea
                  key={fld.name}
                  name={fld.name}
                  value={form[fld.name]}
                  onChange={handleChange}
                  placeholder={fld.placeholder}
                  required={fld.required}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: `1px solid ${theme.colors.border}`,
                    borderRadius: '8px',
                    fontFamily: theme.fonts.body,
                    minHeight: '4rem',
                    marginBottom: theme.spacing(1)
                  }}
                />
              ) : (
                <input
                  key={fld.name}
                  name={fld.name}
                  type={fld.type || 'text'}
                  step={fld.step}
                  value={form[fld.name]}
                  onChange={handleChange}
                  placeholder={fld.placeholder}
                  required={fld.required}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: `1px solid ${theme.colors.border}`,
                    borderRadius: '8px',
                    fontFamily: theme.fonts.body,
                    marginBottom: theme.spacing(1)
                  }}
                />
              )
            )}

            {/* Marca */}
            <select
              name="id_marca"
              value={form.id_marca}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: `1px solid ${theme.colors.border}`,
                borderRadius: '8px',
                fontFamily: theme.fonts.body,
                background: '#fff',
                marginBottom: theme.spacing(1)
              }}
            >
              <option value="">Elige marca</option>
              {marcas.map(m => (
                <option key={m.id_marca} value={m.id_marca}>
                  {m.nombre}
                </option>
              ))}
            </select>

            {/* Categoría */}
            <select
              name="nombre_categoria"
              value={form.nombre_categoria}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: `1px solid ${theme.colors.border}`,
                borderRadius: '8px',
                fontFamily: theme.fonts.body,
                background: '#fff',
                marginBottom: theme.spacing(1)
              }}
            >
              <option value="">Elige categoría</option>
              {categorias.map(c => (
                <option key={c.nombre_categoria} value={c.nombre_categoria}>
                  {c.nombre_categoria}
                </option>
              ))}
            </select>

            {/* Subcategoría */}
            <select
              name="nombre_subcategoria"
              value={form.nombre_subcategoria}
              onChange={handleChange}
              required
              disabled={!subcats.length}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: `1px solid ${theme.colors.border}`,
                borderRadius: '8px',
                fontFamily: theme.fonts.body,
                background: '#fff',
                marginBottom: theme.spacing(1)
              }}
            >
              <option value="">Elige subcategoría</option>
              {subcats.map(sc => (
                <option key={sc} value={sc}>
                  {sc}
                </option>
              ))}
            </select>

            {/* Atributos dinámicos depende de subcategoria */}
            {attrs.map(a => (
              <div key={a.id}>
                <label
                  style={{
                    display: 'block',
                    fontFamily: theme.fonts.heading,
                    marginBottom: '0.25rem'
                  }}
                >
                  {a.nombre}
                </label>
                <input
                  name={`attr_${a.id}`}
                  value={form.atributos[a.id] || ''}
                  onChange={handleChange}
                  placeholder={`Valor de ${a.nombre}`}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: `1px solid ${theme.colors.border}`,
                    borderRadius: '8px',
                    fontFamily: theme.fonts.body,
                    marginBottom: theme.spacing(1)
                  }}
                />
              </div>
            ))}

            {/* Cambiar imagen */}
            <label style={{ fontFamily: theme.fonts.heading, marginTop: theme.spacing(2), marginBottom: theme.spacing(1) }}>Cambiar imagen</label>
            <input
              type="file"
              name="imagen"
              accept="image/*"
              onChange={handleChange}
              style={{ fontFamily: theme.fonts.body, marginBottom: theme.spacing(2) }}
            />
            {prodImagen && !form.imagen && (
              <img
                src={`/${prodImagen}`}
                alt="Imagen actual"
                style={{ width: 180, margin: '1rem 0', borderRadius: '8px', display: 'block' }}
              />
            )}

            {/* Botón eliminar con doble confirmación por si acaso*/}
            {confirmDelete ? (
              <div style={{ marginTop: theme.spacing(2), textAlign: 'center' }}>
                <p style={{ color: theme.colors.danger, marginBottom: theme.spacing(1) }}>
                  ¿Seguro que quieres eliminar este producto?
                </p>
                <button
                  type="button"
                  onClick={handleDelete}
                  style={{
                    background: theme.colors.danger,
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.75rem',
                    width: '100%',
                    cursor: 'pointer',
                    fontFamily: theme.fonts.body,
                    fontSize: '1rem',
                    transition: 'background 0.15s'
                  }}
                >
                  Confirmar eliminación
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  style={{
                    marginTop: theme.spacing(1),
                    background: '#fff',
                    color: theme.colors.danger,
                    border: `1.5px solid ${theme.colors.danger}`,
                    borderRadius: '8px',
                    padding: '0.75rem',
                    width: '100%',
                    cursor: 'pointer',
                    fontFamily: theme.fonts.body,
                    fontSize: '1rem'
                  }}
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <>
                <button
                  type="submit"
                  style={{
                    marginTop: theme.spacing(2),
                    background: theme.colors.primary,
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.75rem',
                    width: '100%',
                    cursor: 'pointer',
                    fontFamily: theme.fonts.body,
                    fontSize: '1rem',
                    transition: 'background 0.15s'
                  }}
                >
                  Guardar cambios
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  style={{
                    marginTop: theme.spacing(1),
                    background: theme.colors.danger,
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.75rem',
                    width: '100%',
                    cursor: 'pointer',
                    fontFamily: theme.fonts.body,
                    fontSize: '1rem',
                    transition: 'background 0.15s'
                  }}
                  onMouseEnter={() => setDelHover(true)}
                  onMouseLeave={() => setDelHover(false)}
                >
                  Eliminar producto
                </button>
              </>
            )}
          </>
        )}
      </form>
    </div>
  );
}
import React, { useEffect, useState } from 'react';
import axios from '../axiosConfig';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BotonAtrasNaranja } from '../components/BotonesNaranjas';

const styles = {
  pageBg: {
    minHeight: '100vh',
    background: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    fontFamily: "'Roboto', Arial, sans-serif"
  },
  card: {
    background: '#fff',
    borderRadius: '18px',
    padding: '36px 36px 30px 36px',
    boxShadow: '0 4px 24px 0 rgba(27,99,146,0.13), 0 2px 10px rgba(0,0,0,0.08)',
    maxWidth: '540px',
    width: '100%',
    textAlign: 'center'
  },
  heading: {
    fontFamily: "'Montserrat', Arial, sans-serif",
    color: '#1B6392',
    fontWeight: 700,
    fontSize: '1.5rem',
    marginBottom: '18px',
    letterSpacing: '.01em'
  },
  list: { margin: '24px 0', width: '100%' },
  item: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
    background: '#f8fafc',
    borderRadius: '8px',
    padding: '12px 18px',
    marginBottom: 8
  },
  input: {
    border: '1.2px solid #e3edf7',
    borderRadius: 6,
    fontSize: 15,
    padding: '8px',
    width: 160,
    fontFamily: "'Roboto', Arial, sans-serif"
  },
  actions: { display: 'flex', gap: 9 },
  button: {
    padding: '7px 11px',
    fontWeight: 700,
    borderRadius: 6,
    border: 'none',
    cursor: 'pointer',
    fontFamily: "'Roboto', Arial, sans-serif",
    fontSize: 14
  },
  edit: { background: '#FA8232', color: '#fff' },
  save: { background: '#1bb799', color: '#fff' },
  cancel: { background: '#bbb', color: '#fff' },
  del: { background: '#e74c3c', color: '#fff' },
  add: {
    marginTop: 18,
    width: '100%',
    background: '#FA8232',
    color: '#fff',
    border: 'none',
    borderRadius: 7,
    padding: '11px 0',
    fontWeight: 700,
    fontSize: 15,
    cursor: 'pointer'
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
    background: '#e7f2fb',
    color: '#1B6392',
    padding: '10px',
    borderRadius: '8px',
    margin: '0 0 16px 0',
    fontSize: '1rem'
  }
};

export default function GestionarMarcas() {
  const [marcas, setMarcas] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [newNombre, setNewNombre] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { proveedor } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!proveedor) navigate('/proveedores');
    cargarMarcas();
  }, [proveedor]);

  const cargarMarcas = () => {
    axios.get('/mis-marcas')
      .then(r => setMarcas(r.data))
      .catch(() => setMarcas([]));
  };

  const startEdit = (marca) => {
    setEditId(marca.id_marca);
    setEditValue(marca.nombre);
    setError('');
    setSuccess('');
    setDeleteId(null);
  };
  const cancelEdit = () => {
    setEditId(null);
    setEditValue('');
  };
  const saveEdit = (id) => {
    axios.put(`/marcas/${id}`, { nombre: editValue })
      .then(() => {
        setSuccess('Marca actualizada');
        setEditId(null);
        setEditValue('');
        cargarMarcas();
      })
      .catch(err => setError(err?.response?.data?.mensaje || 'Error al actualizar'));
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setEditId(null);
    setError('');
    setSuccess('');
  };
  const cancelDelete = () => setDeleteId(null);

  const deleteMarca = (id) => {
    axios.delete(`/marcas/${id}`)
      .then(() => {
        setSuccess('Marca eliminada');
        setDeleteId(null);
        cargarMarcas();
      })
      .catch(err => setError(err?.response?.data?.mensaje || 'Error al eliminar'));
  };

  const addMarca = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    axios.post('/marcas', { nombre: newNombre })
      .then(() => {
        setSuccess('Marca registrada');
        setNewNombre('');
        cargarMarcas();
      })
      .catch(err => setError(err?.response?.data?.mensaje || 'Error al crear'));
  };

  return (
    <div style={styles.pageBg}>
      <div style={styles.card}>
        <div style={{ marginBottom: 12, textAlign: 'left' }}>
          <BotonAtrasNaranja onClick={() => navigate('/proveedor')} />
        </div>
        <h2 style={styles.heading}>Gestionar Marcas</h2>
        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}

        <div style={styles.list}>
          {marcas.length === 0 && <div>No tienes marcas registradas.</div>}
          {marcas.map(marca => (
            <div key={marca.id_marca} style={styles.item}>
              {editId === marca.id_marca ? (
                <>
                  <input
                    style={styles.input}
                    value={editValue}
                    onChange={e => setEditValue(e.target.value)}
                  />
                  <div style={styles.actions}>
                    <button style={{ ...styles.button, ...styles.save }} onClick={() => saveEdit(marca.id_marca)}>
                      Guardar
                    </button>
                    <button style={{ ...styles.button, ...styles.cancel }} onClick={cancelEdit}>
                      Cancelar
                    </button>
                  </div>
                </>
              ) : deleteId === marca.id_marca ? (
                <>
                  <span style={{ fontWeight: 600, color: '#e74c3c' }}>
                    ¿Seguro que quieres eliminar?
                  </span>
                  <div style={styles.actions}>
                    <button
                      style={{ ...styles.button, ...styles.del }}
                      onClick={() => deleteMarca(marca.id_marca)}
                    >
                      Sí, eliminar
                    </button>
                    <button
                      style={{ ...styles.button, ...styles.cancel }}
                      onClick={cancelDelete}
                    >
                      Cancelar
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <span>{marca.nombre}</span>
                  <div style={styles.actions}>
                    <button style={{ ...styles.button, ...styles.edit }} onClick={() => startEdit(marca)}>
                      Editar
                    </button>
                    <button style={{ ...styles.button, ...styles.del }} onClick={() => confirmDelete(marca.id_marca)}>
                      Eliminar
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
        <form onSubmit={addMarca} style={{ marginTop: 22 }}>
          <input
            style={styles.input}
            value={newNombre}
            onChange={e => setNewNombre(e.target.value)}
            placeholder="Nueva marca"
            required
          />
          <button style={styles.add}>Registrar nueva marca</button>
        </form>
      </div>
    </div>
  );
}
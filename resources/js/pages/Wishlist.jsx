import React, { useEffect, useState } from 'react';
import axios from '../axiosConfig';

export default function Wishlist({ correo }) {
  const [productos, setProductos] = useState([]);
  const [hoveredBtn, setHoveredBtn] = useState(null);

  // Cargar la wishlist del usuario al montar el componente o cambiar el correo
  useEffect(() => {
    axios.get(`/api/wishlist/${correo}`)
      .then(res => {
        console.log(res.data);
        setProductos(res.data);
      })
      .catch(err => console.error(err));
  }, [correo]);

  // Elimina un producto de la wishlist y actualiza el estado
  const eliminar = (id) => {
    axios.delete(`/api/wishlist/${correo}/${id}`)
      .then(() => setProductos(prev => prev.filter(p => p.id_producto !== id)))
      .catch(err => console.error(err));
  };

  // Añade el producto al carrito y lo elimina de la wishlist
  const anadirAlCarrito = (id) => {
  axios.post(`/api/wishlist/${correo}/${id}/anadirCarrito`)
    .then(() => {
      eliminar(id);
    })
    .catch(err => console.error(err));
};

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h2 style={{ color: '#333', marginBottom: '20px' }}>Mi Wishlist</h2>

      {productos.length === 0 && <p>Cargando lista de deseos...</p>}

      {productos.map(p => (
        <div key={p.id_producto} style={cardStyle}>
          <img          
            src={p.producto?.img}
            alt={p.producto?.nombre}
            style={imagenStyle}
          />
          <div style={{ flex: 1, marginLeft: '16px' }}>
            <h3 style={{ margin: '0 0 8px 0' }}>{p.producto?.nombre}</h3>
            <p style={{ margin: '4px 0' }}><strong>Precio:</strong> {p.producto?.precio}€</p>
            <p style={{ margin: '4px 0' }}><strong>Stock:</strong> {p.producto?.stock}</p>
            <p style={{ margin: '4px 0' }}><strong>Categoría:</strong> {p.producto?.nombre_categoria}</p>
            <p style={{ margin: '4px 0' }}><strong>Subcategoría:</strong> {p.producto?.nombre_subcategoria}</p>

            <div style={{ marginTop: '12px' }}>
              <button
                style={hoveredBtn === `eliminar-${p.id_producto}` ? buttonNaranjaHover : buttonNaranja}
                onMouseEnter={() => setHoveredBtn(`eliminar-${p.id_producto}`)}
                onMouseLeave={() => setHoveredBtn(null)}
                onClick={() => eliminar(p.id_producto)}
              >
                Eliminar
              </button>

              <button
                style={{
                  ...buttonAzul,
                  marginLeft: '12px',
                  backgroundColor: p.producto?.stock > 0 ? (hoveredBtn === `carrito-${p.id_producto}` ? '#14406B' : '#1B6392') : '#ccc',
                  cursor: p.producto?.stock > 0 ? 'pointer' : 'not-allowed'
                }}
                onMouseEnter={() => p.producto?.stock > 0 && setHoveredBtn(`carrito-${p.id_producto}`)}
                onMouseLeave={() => setHoveredBtn(null)}
                onClick={() => p.producto?.stock > 0 && anadirAlCarrito(p.id_producto)}
                disabled={p.producto?.stock <= 0}
              >
                {p.producto?.stock > 0 ? 'Añadir al carrito' : 'Sin stock'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const cardStyle = {
  display: 'flex',
  alignItems: 'center',
  padding: '16px',
  marginBottom: '20px',
  backgroundColor: '#fff',
  borderRadius: '10px',
  boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
};

const imagenStyle = {
  width: '100px',
  height: '100px',
  objectFit: 'cover',
  borderRadius: '8px'
};

const buttonNaranja = {
  backgroundColor: '#FA8232',
  color: '#fff',
  border: 'none',
  padding: '8px 16px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '14px',
  transition: 'background-color 0.3s ease'
};

const buttonNaranjaHover = {
  ...buttonNaranja,
  backgroundColor: '#d16a25'
};

const buttonAzul = {
  backgroundColor: '#1B6392',
  color: '#fff',
  border: 'none',
  padding: '8px 16px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '14px',
  transition: 'background-color 0.3s ease'
};
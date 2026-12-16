import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getClienteAutenticado } from '../auth/authCliente';
import axios from '../axiosConfig';

const AZUL = '#1B6392';
const NARANJA = '#FA8232';
const FONT_TITLE = "'Montserrat', Arial, sans-serif";
const FONT_BODY = "'Roboto', Arial, sans-serif";

export default function DetalleProducto() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [enWishlist, setEnWishlist] = useState(false);
  const [reseñas, setReseñas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProductoYReseñas = async () => {
      try {
        const res = await axios.get(`/producto/${id}`);
        setProducto(res.data);

        const resReseñas = await axios.get(`/api/reseñas/${id}`);
        setReseñas(resReseñas.data);
        
        const usuario = await getClienteAutenticado();
        if (usuario?.correo) {
          const wishlistRes = await axios.get(`/api/wishlist/${usuario.correo}`, { withCredentials: true });
          const estaEnWishlist = wishlistRes.data.some(item => item.id_producto === parseInt(id));
          setEnWishlist(estaEnWishlist);
        }
      } catch (error) {
        console.error('Error cargando producto o reseñas:', error);
        setProducto(null);
      } finally {
        setCargando(false);
      }
    };

    fetchProductoYReseñas();
  }, [id]);

  const handleAgregarAlCarrito = async () => {
    try {
      const usuario = await getClienteAutenticado();

      if (usuario?.correo) {
        // Usuario autenticado se enviar a la base de datos
        await axios.post('/api/carrito', {
          cliente_correo: usuario.correo,
          id_producto: producto.id_producto,
          cantidad: 1
        }, { withCredentials: true });

        navigate('/carrito');
      } else {
        // Usuario no autenticado se manejará con localStorage
        let carritoLocal = JSON.parse(localStorage.getItem('carrito')) || [];
        const index = carritoLocal.findIndex(p => p.id_producto === producto.id_producto);

        if (index !== -1) {
          carritoLocal[index].cantidad += 1;
        } else {
          carritoLocal.push({
          id_producto: producto.id_producto,
          nombre: producto.nombre,
          precio: producto.precio,
          cantidad: 1
        });
        }

        localStorage.setItem('carrito', JSON.stringify(carritoLocal));
        navigate('/carrito');
      }
    } catch (err) {
      console.error('Error al añadir al carrito:', err);
      alert('Error al añadir el producto al carrito.');
    }
  };

  const handleToggleWishlist = async () => {
    try {
      const usuario = await getClienteAutenticado();

      if (!usuario?.correo) {
        navigate('/login-cliente');
        return;
      }

      if (enWishlist) {
        // Quitar de la wishlist
        await axios.delete(`/api/wishlist/${usuario.correo}/${producto.id_producto}`, {
          withCredentials: true
        });
        setEnWishlist(false);
      } else {
        // Añadir a la wishlist
        await axios.post('/api/wishlist', {
          cliente_correo: usuario.correo,
          id_producto: producto.id_producto
        }, { withCredentials: true });
        setEnWishlist(true);
      }
    } catch (err) {
      console.error('Error al actualizar la wishlist:', err);
    }
  };

  if (cargando) {
    return (
      <div style={{
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        height: '60vh', fontSize: '1.5rem', color: AZUL, fontFamily: FONT_BODY
      }}>
        Cargando producto...
      </div>
    );
  }

  if (!producto) {
    return (
      <div style={{
        textAlign: 'center', marginTop: '4rem', color: '#b22222',
        fontSize: '1.5rem', fontFamily: FONT_BODY
      }}>
        Producto no encontrado.
      </div>
    );
  }

  return (
    <div style={{ background: '#f6f7fa', minHeight: '92vh', paddingBottom: 50 }}>
      {/* Botón Volver */}
      <button
        onClick={() => navigate(-1)}
        style={{
          background: AZUL,
          color: '#fff',
          border: 'none',
          borderRadius: 9,
          padding: '9px 22px',
          fontSize: 16,
          fontWeight: 700,
          fontFamily: FONT_TITLE,
          cursor: 'pointer',
          margin: '28px 0 28px 36px',
          boxShadow: '0 1px 6px #d2e5f5',
          transition: 'background 0.16s'
        }}
        onMouseOver={e => e.currentTarget.style.background = '#114060'}
        onMouseOut={e => e.currentTarget.style.background = AZUL}
      >
        ← Volver atrás
      </button>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 44,
          maxWidth: 1040,
          margin: '28px auto 0 auto',
          background: '#fff',
          borderRadius: 19,
          boxShadow: '0 2px 36px 4px #bcd9f715',
          padding: 42,
          fontFamily: FONT_BODY,
          alignItems: 'center'
        }}
      >
        {/* Imagen centrada vertical */}
        <div style={{
          flex: '1 1 370px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: 250,
          minHeight: 370,
          background: '#f3f8fa',
          borderRadius: 13,
          boxShadow: '0 0 18px 0 #1b639217',
          marginTop: 25, // la baja visualmente
          marginBottom: 25
        }}>
          <img
            src={`/${producto.imagen}`}
            alt={producto.nombre}
            style={{
              maxWidth: 340,
              maxHeight: 340,
              borderRadius: 13,
              objectFit: 'contain',
              background: '#f5f8fb',
              width: '100%',
              margin: 'auto'
            }}
          />
        </div>
        <div style={{
          flex: '2 1 430px',
          minWidth: 260,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <h1 style={{
            fontFamily: FONT_TITLE,
            fontSize: 31,
            fontWeight: 900,
            marginBottom: 13,
            color: AZUL,
            letterSpacing: '.02em'
          }}>{producto.nombre}</h1>
          <p style={{
            color: '#333', fontSize: 17, marginBottom: 13, fontFamily: FONT_BODY
          }}>{producto.descripcion}</p>

          <div style={{ margin: '22px 0 16px 0', display: 'flex', alignItems: 'center', gap: 15 }}>
            <span style={{
              color: AZUL,
              fontWeight: 900,
              fontSize: 27,
              background: '#f3f8fa',
              padding: '7px 24px',
              borderRadius: 11,
              fontFamily: FONT_TITLE
            }}>{producto.precio} €</span>
          </div>

          <p style={{ marginTop: 8, fontSize: 15, color: producto.stock > 0 ? '#2a6' : '#c00' }}>
            {producto.stock > 0 ? `Stock disponible: ${producto.stock}` : 'Producto sin stock'}
          </p>

          <div style={{ marginBottom: 14, fontSize: 15.5, color: '#233', lineHeight: 1.8 }}>
            <b style={{ color: AZUL }}>Marca:</b> {producto.nombre_marca} <br />
            <b style={{ color: AZUL }}>Proveedor:</b> {producto.nombre_proveedor} <br />
            <b style={{ color: AZUL }}>Categoría:</b> {producto.categoria} <br />
            <b style={{ color: AZUL }}>Subcategoría:</b> {producto.subcategoria}
          </div>

          {producto.atributos && producto.atributos.length > 0 && (
            <div style={{ margin: '13px 0' }}>
              <b style={{ color: AZUL }}>Características:</b>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 10,
                marginTop: 7
              }}>
                {producto.atributos.map((attr, idx) => (
                  <div key={idx} style={{
                    background: '#f4f9fb',
                    color: '#2c4967',
                    fontWeight: 600,
                    borderRadius: 7,
                    padding: '5px 12px',
                    fontSize: 14,
                    fontFamily: FONT_BODY,
                    border: `1.2px solid #e8e8f4`
                  }}>
                    <b>{attr.nombre}:</b> {attr.valor}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{
            marginTop: 29,
            display: 'flex',
            gap: 18
          }}>
            <button
              style={{
                background: enWishlist ? '#aaa' : NARANJA,
                color: '#fff',
                border: 'none',
                borderRadius: 9,
                padding: '12px 26px',
                fontSize: 16.5,
                fontWeight: 800,
                fontFamily: FONT_TITLE,
                cursor: 'pointer',
                boxShadow: '0 2px 9px #ffcda2',
                letterSpacing: '.03em',
                transition: 'background .15s'
              }}
              onMouseOver={e => {
                e.currentTarget.style.background = enWishlist ? '#888' : '#ec7316';
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = enWishlist ? '#aaa' : NARANJA;
              }}
              onClick={handleToggleWishlist}
            >
              {enWishlist ? 'Quitar de la lista de deseos' : 'Añadir a la lista de deseos'}
            </button>
            <button
              disabled={producto.stock <= 0}
              style={{
                background: producto.stock <= 0 ? '#ccc' : AZUL,
                color: '#fff',
                border: 'none',
                borderRadius: 9,
                padding: '12px 26px',
                fontSize: 16.5,
                fontWeight: 800,
                fontFamily: FONT_TITLE,
                cursor: producto.stock <= 0 ? 'not-allowed' : 'pointer',
                boxShadow: '0 2px 9px #c7e2f7bb',
                letterSpacing: '.03em',
                transition: 'background .15s'
              }}
              onClick={handleAgregarAlCarrito}
              onMouseOver={e => {
                if (producto.stock > 0) e.currentTarget.style.background = '#114060';
              }}
              onMouseOut={e => {
                if (producto.stock > 0) e.currentTarget.style.background = AZUL;
              }}
            >
              {producto.stock <= 0 ? 'Sin stock' : 'Añadir al carrito'}
            </button>
          </div>

          <div style={{ marginTop: '36px' }}>
            <h2 style={{
              fontFamily: FONT_TITLE,
              fontSize: 22,
              color: AZUL,
              marginBottom: 15
            }}>Opiniones de clientes</h2>

            {reseñas.length === 0 ? (
              <p style={{ fontStyle: 'italic', color: '#777' }}>Este producto aún no tiene reseñas.</p>
            ) : (
              reseñas.map((r, idx) => (
                <div key={idx} style={{
                  background: '#f9f9fb',
                  padding: '16px 22px',
                  borderRadius: 12,
                  marginBottom: 16,
                  boxShadow: '0 1px 6px #e2e6f0',
                  fontFamily: FONT_BODY
                }}>
                  <p style={{ margin: '0 0 4px 0', fontSize: 16 }}>
                    <b>{'⭐'.repeat(r.estrellas)}</b> &nbsp;
                    <span style={{ color: '#444', fontWeight: 600 }}>{r.titulo}</span>
                  </p>
                  <p style={{ margin: 0, color: '#555' }}>{r.comentario}</p>
                  {r.cliente && (
                    <p style={{ fontSize: 13, color: '#999', marginTop: 4 }}>
                      Por {r.cliente.nombre ?? r.cliente.correo} el {new Date(r.fecha_reseña).toLocaleDateString()}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
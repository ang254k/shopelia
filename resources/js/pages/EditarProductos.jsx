import React, { useState, useEffect } from 'react';
import axios from '../axiosConfig';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BotonAtrasNaranja } from '../components/BotonesNaranjas';

const colors = {
  primary: '#FA8232',
  secondary: '#1B6392',
  text: '#333',
  cardBg: '#F6FAFE',
  error: '#e74c3c',
  neutralImg: '#e3e8ef'
};
const fonts = {
  heading: 'Montserrat, sans-serif',
  body: 'Roboto, sans-serif'
};

export default function EditarProductos() {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState('');
  const { proveedor } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!proveedor) {
      navigate('/proveedores');
      return;
    }
    axios.get('/mis-productos')
      .then(res => {
        const data = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data.data) ? res.data.data : [];
        setProductos(data);
      })
      .catch(err => {
        console.error(err);
        setError(err.response?.data?.mensaje || 'Error cargando productos');
      });
  }, [proveedor, navigate]);

  useEffect(() => {
    if (!document.getElementById('shopelia-editar-prod-css')) {
      const style = document.createElement('style');
      style.id = 'shopelia-editar-prod-css';
      style.innerHTML = `
      .editar-prod-card:hover, .editar-prod-card:focus {
        transform: translateY(-7px) scale(1.045) !important;
        box-shadow: 0 12px 40px 0 #fa823249, 0 0 0 2.5px #FA823280 !important;
        border-color: #FA8232 !important;
        z-index: 2 !important;
      }
      `;
      document.head.appendChild(style);
    }
  }, []);

  return (
    <div style={{
      fontFamily: fonts.body,
      color: colors.text,
      background: '#fff',
      padding: '32px 36px 36px 36px',
      maxWidth: '1100px',
      margin: '40px auto',
      borderRadius: '18px',
      boxShadow: '0 8px 24px rgba(27,99,146,0.09)',
      position: 'relative',
    }}>
      <div style={{
        marginBottom: '18px',
        alignSelf: 'flex-start',
      }}>
        <BotonAtrasNaranja onClick={() => navigate('/proveedor')} />
      </div>

      <h1 style={{
        fontFamily: fonts.heading,
        color: colors.secondary,
        marginBottom: '1.4rem',
        fontWeight: 700,
      }}>
        Editar productos
      </h1>

      {error && (
        <div style={{
          marginBottom: '1.3rem',
          background: '#fff5ef',
          color: colors.error,
          padding: '12px',
          borderRadius: '8px',
          fontWeight: 500
        }}>
          {error}
        </div>
      )}

      {!error && (
        productos.length === 0
          ? <p style={{ color: '#888', fontWeight: 500 }}>No tienes productos subidos.</p>
          : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '2.1rem'
            }}>
              {productos.map(p => (
                <div
                  key={p.id_producto}
                  className="editar-prod-card"
                  tabIndex={0}
                  style={{
                    background: colors.cardBg,
                    borderRadius: '14px',
                    boxShadow: '0 2px 12px rgba(27,99,146,0.07)',
                    padding: '1.7rem 1.1rem 1.2rem 1.1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    border: '2.5px solid #e3edf7',
                    position: 'relative',
                    transition: 'box-shadow .17s, border .14s, transform .12s',
                    cursor: 'pointer',
                  }}
                  onClick={() => navigate(`/proveedor/editar-producto/${p.id_producto}`)}
                  aria-label={`Editar ${p.nombre}`}
                >
                  <div style={{
                    width: '100%',
                    height: 110,
                    marginBottom: 12,
                    background: colors.neutralImg,
                    borderRadius: 9,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                  }}>
                    {p.imagen
                      ? (
                        <img
                          src={`/${p.imagen}`}
                          alt={p.nombre}
                          style={{
                            maxHeight: 95,
                            maxWidth: '100%',
                            objectFit: 'contain'
                          }}
                        />
                      ) : (
                        <span style={{
                          color: '#b4c2cc',
                          fontSize: 24,
                          fontFamily: fonts.heading
                        }}>
                          Sin imagen
                        </span>
                      )
                    }
                  </div>
                  <div style={{
                    fontFamily: fonts.heading,
                    fontWeight: 800,
                    fontSize: '1.08rem',
                    color: colors.primary,
                    textAlign: 'center',
                    marginBottom: 4,
                    letterSpacing: '.01em',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    width: '100%'
                  }}>
                    {p.nombre}
                  </div>
                  <div style={{
                    fontSize: '.99rem',
                    color: colors.secondary,
                    fontWeight: 600,
                    marginBottom: 7
                  }}>
                    Stock: <span style={{ color: '#217dbb', fontWeight: 800 }}>{p.stock}</span>
                  </div>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      navigate(`/proveedor/editar-producto/${p.id_producto}`);
                    }}
                    style={{
                      marginTop: 'auto',
                      background: 'linear-gradient(90deg, #FA8232 70%, #ffc391 100%)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.88rem 0',
                      width: '96%',
                      cursor: 'pointer',
                      fontFamily: fonts.body,
                      fontWeight: 700,
                      fontSize: '1.08rem',
                      boxShadow: '0 2px 8px 0 #fa823249',
                      letterSpacing: '.01em',
                      transition: 'background .14s, transform .12s'
                    }}
                    onMouseOver={e => {
                      e.currentTarget.style.background = '#FA8232';
                      e.currentTarget.style.transform = 'scale(1.06)';
                    }}
                    onMouseOut={e => {
                      e.currentTarget.style.background = 'linear-gradient(90deg, #FA8232 70%, #ffc391 100%)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >Editar</button>
                </div>
              ))}
            </div>
          )
      )}
    </div>
  );
}
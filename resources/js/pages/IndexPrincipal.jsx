import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../axiosConfig';

const bannerImgs = [
  '/imgs/banner1.jpg',
  '/imgs/banner2.jpg',
  '/imgs/banner3.jpg'
];

export default function IndexPrincipal({ cliente }) {
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [bannerIdx, setBannerIdx] = useState(0);
  const [prevBannerIdx, setPrevBannerIdx] = useState(0);
  const [sliding, setSliding] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const intervalo = setInterval(() => {
      setPrevBannerIdx(bannerIdx);
      setBannerIdx(prev => (prev + 1) % bannerImgs.length);
      setSliding(true);
      setTimeout(() => setSliding(false), 650);
    }, 5200);
    return () => clearInterval(intervalo);
  }, [bannerIdx]);

  useEffect(() => {
    axios.get('/index/productos-categoria')
      .then(res => setCategorias(Array.isArray(res.data) ? res.data : []))
      .catch(() => setCategorias([]))
      .finally(() => setCargando(false));
  }, []);

  // Responsive grid
  const getGridTemplate = () => {
    if (window.innerWidth < 700) return 'repeat(2, 1fr)';
    if (window.innerWidth < 1050) return 'repeat(3, 1fr)';
    if (window.innerWidth < 1400) return 'repeat(4, 1fr)';
    return 'repeat(6, 1fr)';
  };

  const [gridTemplate, setGridTemplate] = useState(getGridTemplate());
  useEffect(() => {
    const onResize = () => setGridTemplate(getGridTemplate());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!document.getElementById('shopelia-index-css')) {
      const style = document.createElement('style');
      style.id = 'shopelia-index-css';
      style.innerHTML = `
        .shopelia-producto-card:hover, .shopelia-producto-card:focus {
          transform: translateY(-5px) scale(1.08) !important;
          box-shadow: 0 10px 36px 0 #fa82325b, 0 0 0 2.5px #FA823280 !important;
          border-color: #FA8232 !important;
          z-index: 2 !important;
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  if (cargando) {
    return (
      <div style={{
        display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh'
      }}>
        <span style={{ fontSize: 22, color: '#1B6392', opacity: .8 }}>Cargando productos...</span>
      </div>
    );
  }

  const fondoStyle = {
    background: '#f6f7f9',
    minHeight: '100vh',
    paddingBottom: 70,
    fontFamily: "'Roboto', Arial, sans-serif"
  };
  const bannerHeight = window.innerWidth > 600 ? 650 : 270;
  const bannerContainerStyle = {
    width: '100vw',
    marginLeft: 'calc(-50vw + 50%)',
    marginRight: 'calc(-50vw + 50%)',
    marginTop: 0,
    marginBottom: 46,
    height: bannerHeight,
    maxHeight: '90vh',
    position: 'relative',
    overflow: 'hidden',
    background: '#dde9f7',
    borderBottom: '8px solid #1B6392',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };
  const slideCommonStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100%',
    objectFit: 'contain',
    objectPosition: 'center top',
    transition: `transform 650ms cubic-bezier(.7,.3,.17,1.1), opacity 650ms`,
    background: '#dde9f7',
    borderRadius: 0,
    zIndex: 2
  };
  const getSlideStyle = (isActive, isPrev) => {
    if (!sliding) {
      return { ...slideCommonStyle, zIndex: isActive ? 3 : 2, opacity: isActive ? 1 : 0 };
    }
    if (isActive) {
      return { ...slideCommonStyle, transform: 'translateX(100vw)', zIndex: 4, opacity: 0 };
    }
    if (isPrev) {
      return { ...slideCommonStyle, transform: 'translateX(-100vw)', zIndex: 3, opacity: 0.5 };
    }
    return slideCommonStyle;
  };
  const bannerShadow = {
    boxShadow: '0 28px 110px 2px #1b639215, 0 8px 45px 0 #fa823221'
  };
  const textoBannerStyle = {
    position: 'absolute',
    top: '19%',
    left: '7%',
    zIndex: 12,
    color: '#fff',
    fontWeight: 900,
    fontSize: window.innerWidth > 700 ? '2.8rem' : '1.3rem',
    textShadow: '0 4px 22px #1b6392bb, 0 2px 9px #000a',
    letterSpacing: '.01em',
    textAlign: 'left',
    maxWidth: '45vw',
    lineHeight: 1.13,
    fontFamily: "'Montserrat', Arial, sans-serif"
  };
  const circulosSliderStyle = {
    position: 'absolute',
    left: '50%',
    bottom: 29,
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: 10,
    zIndex: 20
  };
  const categoriaStyle = {
    background: '#fff',
    borderRadius: '19px',
    padding: '20px 12px 12px 12px',
    margin: '0 0 28px 0',
    boxShadow: '0 2px 14px 2px #d0e6ff33',
    border: '1.5px solid #e3edf7'
  };
  const productoCardClass = "shopelia-producto-card";
  const productoCardBaseStyle = {
    background: '#fff',
    borderRadius: '13px',
    boxShadow: '0 2px 8px 1.5px #1b639211',
    padding: 13,
    margin: 6,
    width: 130,
    minHeight: 190,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    border: '2px solid #e3edf7',
    position: 'relative',
    cursor: 'pointer',
    zIndex: 1,
    transition: 'transform .13s, box-shadow .13s, border .14s'
  };
  const botonStyle = {
    background: 'linear-gradient(90deg, #FA8232 60%, #ffc391 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: 7,
    padding: '7px 0px',
    fontWeight: 700,
    fontSize: 13.5,
    cursor: 'pointer',
    width: '100%',
    marginTop: 7,
    letterSpacing: '.01em',
    boxShadow: '0 2px 8px #ffd1b2bb',
    transition: 'background .15s, transform .11s',
    fontFamily: "'Montserrat', Arial, sans-serif"
  };
  const precioStyle = {
    color: '#1B6392',
    fontWeight: 800,
    fontSize: 14.5,
    marginBottom: 3,
    letterSpacing: '.01em',
    background: '#f0f6fa',
    padding: '2px 7px',
    borderRadius: 6
  };
  const tituloStyle = {
    textAlign: 'center',
    fontWeight: 900,
    fontSize: 30,
    letterSpacing: '.02em',
    margin: '10px 0 18px 0',
    color: '#1B6392',
    fontFamily: "'Montserrat', Arial, sans-serif"
  };
  const bienvenidaStyle = {
    background: 'linear-gradient(90deg, #f4fafe 70%, #e8e9ff 100%)',
    padding: '13px 0 10px 0',
    borderRadius: '13px',
    marginBottom: 12,
    textAlign: 'center',
    fontSize: 19,
    color: '#1B6392',
    fontWeight: 800,
    letterSpacing: '.01em',
    boxShadow: '0 1.5px 12px 0 #bfd6f455',
    fontFamily: "'Montserrat', Arial, sans-serif"
  };

  return (
    <div style={fondoStyle}>
      {/* Banner */}
      <div style={{ ...bannerContainerStyle, ...bannerShadow }}>
        {/* Texto promocional encima del banner */}
        <div style={textoBannerStyle}>
          Todo lo que imaginas,<br />
          <span style={{ color: '#FA8232', background: 'none' }}>¡al mejor precio!</span>
        </div>
        {/* Circulitos del banner*/}
        <div style={circulosSliderStyle}>
          {bannerImgs.map((img, idx) => (
            <div key={idx}
              style={{
                width: 14, height: 14,
                borderRadius: '50%',
                background: idx === bannerIdx ? '#FA8232' : '#fff',
                border: '2px solid #1B6392',
                opacity: idx === bannerIdx ? 1 : 0.45,
                transition: 'background .15s'
              }}
            />
          ))}
        </div>
        {/* Banner images deslizantes del banner*/}
        {bannerImgs.map((img, idx) => {
          const isActive = bannerIdx === idx;
          const isPrev = prevBannerIdx === idx && sliding;
          return (
            (isActive || isPrev) && (
              <img
                key={img}
                src={img}
                alt="Banner"
                style={{
                  ...getSlideStyle(isActive, isPrev),
                  objectFit: 'contain',
                  objectPosition: 'center top'
                }}
              />
            )
          );
        })}
        {!sliding && (
          <img
            src={bannerImgs[bannerIdx]}
            alt="Banner"
            style={{
              ...slideCommonStyle,
              transform: 'translateX(0)',
              opacity: 1,
              zIndex: 3,
              objectFit: 'contain',
              objectPosition: 'center top'
            }}
          />
        )}
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '12px 10px 40px 10px' }}>
        {/* Bienvenida*/}
        {cliente
          ? <div style={bienvenidaStyle}>{`¡Bienvenid@, ${cliente.nombre}!`}</div>
          : <div style={tituloStyle}>Bienvenido a Shopelia</div>
        }

        {categorias.length === 0 && (
          <div style={{ textAlign: 'center', color: '#1B6392', fontSize: 22, margin: '40px 0' }}>
            No hay productos disponibles.
          </div>
        )}

        {categorias.map((cat) => (
          <section key={cat.categoria} style={categoriaStyle}>
            <h2 style={{
              fontWeight: 900,
              fontSize: 18,
              marginBottom: 13,
              letterSpacing: '.01em',
              paddingLeft: 3,
              textShadow: '0 1px 7px #e2ecff',
              color: '#1B6392',
              fontFamily: "'Montserrat', Arial, sans-serif"
            }}>
              {cat.categoria}
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: gridTemplate,
              gap: 8,
              justifyItems: 'center'
            }}>
              {Array.isArray(cat.productos) && cat.productos.length > 0 ? cat.productos.map((prod) => (
                <div
                  key={prod.id_producto || prod.id}
                  className={productoCardClass}
                  style={productoCardBaseStyle}
                  onClick={() => navigate(`/producto/${prod.id_producto || prod.id}`)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Ver detalles de ${prod.nombre}`}
                >
                  <div style={{
                    width: '100%', height: 66, marginBottom: 4,
                    background: '#f0f6fa', borderRadius: 8,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
                  }}>
                    <img
                      src={`/${prod.imagen}`}
                      alt={prod.nombre}
                      style={{
                        maxHeight: 54,
                        maxWidth: '100%',
                        objectFit: 'contain',
                        transition: 'transform .13s'
                      }}
                      loading="lazy"
                    />
                  </div>
                  <div style={{
                    fontWeight: 700,
                    fontSize: 13.5,
                    color: '#1B6392',
                    marginBottom: 3,
                    textAlign: 'center',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: 95,
                    fontFamily: "'Montserrat', Arial, sans-serif"
                  }}>
                    {prod.nombre}
                  </div>
                  <div style={precioStyle}>
                    {prod.precio} €
                  </div>
                  <button
                    style={botonStyle}
                    onClick={e => {
                      e.stopPropagation();
                      navigate(`/producto/${prod.id_producto || prod.id}`);
                    }}
                    onMouseOver={e => {
                      e.currentTarget.style.background = '#FA8232';
                      e.currentTarget.style.transform = 'scale(1.12)';
                    }}
                    onMouseOut={e => {
                      e.currentTarget.style.background = 'linear-gradient(90deg, #FA8232 60%, #ffc391 100%)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    Ver producto
                  </button>
                </div>
              )) : (
                <div style={{ gridColumn: '1 / -1', color: '#fa8232', fontWeight: 500 }}>
                  No hay productos en esta categoría.
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
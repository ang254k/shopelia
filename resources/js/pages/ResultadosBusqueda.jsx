import React, { useEffect, useState } from 'react';
import axios from '../axiosConfig';
import { useLocation, useNavigate } from 'react-router-dom';

function ProductoCard({ producto }) {
  const navigate = useNavigate();
  return (
    <div style={{
      background: '#fff',
      borderRadius: '14px',
      boxShadow: '0 2px 10px #87a8d35b',
      padding: '18px 16px',
      margin: '10px',
      width: 180,
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      border: '2px solid #e8f1fa',
      transition: 'box-shadow .18s',
    }}>
      <div style={{
        background: '#f8fafc',
        borderRadius: '8px',
        marginBottom: 8,
        padding: 8,
        minHeight: 70,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: 80,
        width: '100%',
        overflow: 'hidden'
      }}>
        <img
          src={`/${producto.imagen}`}
          alt={producto.nombre}
          style={{ maxHeight: 60, maxWidth: '100%', objectFit: 'contain' }}
        />
      </div>
      <div style={{
        color: '#1B6392',
        fontWeight: 700,
        fontFamily: 'Montserrat, sans-serif',
        fontSize: 18,
        margin: '10px 0 6px'
      }}>{producto.nombre}</div>
      <div style={{
        color: '#1B6392',
        fontWeight: 700,
        background: '#f5fbff',
        borderRadius: 8,
        padding: '6px 18px',
        fontSize: 17,
        marginBottom: 14,
        fontFamily: 'Montserrat, sans-serif',
        display: 'inline-block'
      }}>{Number(producto.precio).toFixed(2)} €</div>
      <button
        style={{
          marginTop: 'auto',
          padding: '9px 0',
          width: '100%',
          border: 'none',
          borderRadius: 8,
          background: 'linear-gradient(90deg,#FA8232 0%,#ffa862 100%)',
          color: '#fff',
          fontWeight: 700,
          fontFamily: 'Montserrat, sans-serif',
          fontSize: 15,
          cursor: 'pointer',
          boxShadow: '0 2px 8px #fa823249',
          transition: '.18s'
        }}
        onClick={() => navigate(`/producto/${producto.id_producto}`)}
      >Ver producto</button>
    </div>
  );
}

export default function ResultadosBusqueda() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(search).get('q') || '';

  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);

  const [resultados, setResultados] = useState([]);
  const [sugeridos, setSugeridos] = useState([]);
  const [loading, setLoading] = useState(false);

  // Reiniciar página si cambia la búsqueda
  useEffect(() => { setPagina(1); }, [query]);

  useEffect(() => {
    if (!query) return;
    setLoading(true);

    axios.get(`/productos?q=${encodeURIComponent(query)}&page=${pagina}&per_page=12`)
      .then(res => {
        setResultados(Array.isArray(res.data.resultados) ? res.data.resultados : []);
        setSugeridos(Array.isArray(res.data.sugeridos) ? res.data.sugeridos : []);
        setTotalPaginas(res.data.last_page || 1);
      })
      .catch((err) => {
        if (err?.response?.status === 404) {
          navigate('/404');
        } else {
          setResultados([]);
          setSugeridos([]);
          setTotalPaginas(1);
        }
      })
      .finally(() => setLoading(false));
  }, [query, pagina, navigate]);

  // Esto son los botones para paginar en caso de que salgan muchos productos en la búsqueda
  const renderPagination = () => {
    if (totalPaginas <= 1) return null;
    const botones = [];
    let start = Math.max(1, pagina - 2);
    let end = Math.min(totalPaginas, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);

    for (let i = start; i <= end; i++) {
      botones.push(
        <button
          key={i}
          onClick={() => setPagina(i)}
          style={{
            margin: 2,
            padding: '5px 12px',
            borderRadius: 6,
            border: i === pagina ? '2px solid #FA8232' : '1px solid #e3edf7',
            background: i === pagina ? '#FA8232' : '#fff',
            color: i === pagina ? '#fff' : '#1B6392',
            fontWeight: 600,
            cursor: 'pointer'
          }}
          disabled={i === pagina}
        >
          {i}
        </button>
      );
    }

    return (
      <div style={{ margin: '25px 0', display: 'flex', gap: 7, justifyContent: 'center' }}>
        <button
          onClick={() => setPagina(pagina - 1)}
          disabled={pagina === 1}
          style={{
            padding: '5px 10px',
            borderRadius: 6,
            border: '1px solid #e3edf7',
            background: '#fff',
            color: '#1B6392',
            fontWeight: 500,
            cursor: pagina === 1 ? 'not-allowed' : 'pointer'
          }}
        >
          Anterior
        </button>
        {botones}
        <button
          onClick={() => setPagina(pagina + 1)}
          disabled={pagina === totalPaginas}
          style={{
            padding: '5px 10px',
            borderRadius: 6,
            border: '1px solid #e3edf7',
            background: '#fff',
            color: '#1B6392',
            fontWeight: 500,
            cursor: pagina === totalPaginas ? 'not-allowed' : 'pointer'
          }}
        >
          Siguiente
        </button>
      </div>
    );
  };

  if (!query) return <p>Introduce algo para buscar productos.</p>;
  if (loading) return <p>Buscando productos...</p>;

  return (
    <div style={{ maxWidth: 1200, margin: "36px auto" }}>
      <h2 style={{
        fontFamily: 'Montserrat, sans-serif',
        color: '#1B6392',
        margin: '10px 0 22px'
      }}>Resultados para "{query}"</h2>

      {renderPagination()}

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 18,
        justifyContent: resultados.length > 0 ? 'flex-start' : 'center',
        minHeight: 120
      }}>
        {resultados.length > 0 ? (
          resultados.map(p => (
            <ProductoCard key={p.id_producto} producto={p} />
          ))
        ) : (
          <div style={{ width: '100%', textAlign: 'center' }}>
            <p style={{ color: '#fa8232', fontWeight: 500, fontSize: 17 }}>No se encontraron productos.</p>
            {sugeridos.length > 0 && (
              <>
                <h3 style={{ color: '#1B6392', marginTop: 24 }}>Quizá te interesen:</h3>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 18,
                  justifyContent: 'center'
                }}>
                  {sugeridos.map(p => (
                    <ProductoCard key={p.id_producto} producto={p} />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {renderPagination()}
    </div>
  );
}
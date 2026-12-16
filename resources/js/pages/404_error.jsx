import React from 'react';
import { useNavigate } from 'react-router-dom';

const Error404 = () => {
  const navigate = useNavigate();

  const estilosBoton = {
    border: '2px solid #FFE7D6',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
    color: '#FA8232',
    padding: '10px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontWeight: 'bold',
  };

  const estilosHover = {
    backgroundColor: '#FA8232',
    color: '#ffffff',
    border: '2px solid #FA8232',
  };

  return (
    <div style={{
      textAlign: 'center',
      padding: '50px',
      fontFamily: 'sans-serif',
    }}>
      <img src="/imgs/robot_404.png" alt="Error 404" style={{ width: '300px', marginBottom: '20px' }} />

      <h2 style={{ color: '#FA8232' }}>¡Oh no! Esta página se ha perdido entre artesanos.</h2>
      <p style={{ maxWidth: '600px', margin: '20px auto', fontSize: '16px' }}>
        Pero no pasa nada, vuelve a la inicio y sigue explorando creaciones únicas.
        ¡Shopelia siempre tiene algo especial para ti! Si necesitas ayuda, contáctanos.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
        <button
          onClick={() => navigate(-1)}
          onMouseEnter={(e) => Object.assign(e.target.style, estilosHover)}
          onMouseLeave={(e) => Object.assign(e.target.style, estilosBoton)}
          style={estilosBoton}
        >
          <img src="/imgs/flecha_atras.png" alt="Atrás" style={{ width: '20px' }} />
          Ir Atrás
        </button>

        <button
          onClick={() => navigate('/')}
          onMouseEnter={(e) => Object.assign(e.target.style, estilosHover)}
          onMouseLeave={(e) => Object.assign(e.target.style, estilosBoton)}
          style={estilosBoton}
        >
          <img src="/imgs/home.png" alt="Inicio" style={{ width: '20px' }} />
          Ir a Inicio
        </button>
      </div>
    </div>
  );
};

export default Error404;

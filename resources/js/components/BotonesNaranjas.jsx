import React, { useState } from 'react';

const botonBaseStyle = {
  backgroundColor: '#FA8232',
  color: 'white',
  padding: '12px 24px',
  border: 'none',
  borderRadius: '6px',
  fontSize: '16px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontWeight: 'normal',
  transition: 'background-color 0.3s ease',
};

const botonHoverStyle = {
  backgroundColor: '#d16a25',
};

export const BotonAtrasNaranja = ({ onClick }) => {
  const [hover, setHover] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      style={{ ...botonBaseStyle, ...(hover ? botonHoverStyle : {}) }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img
        src="/imgs/boton_atras_blanco.png"
        alt="Atrás"
        style={{ width: '20px', height: '20px' }}
      />
      Atrás
    </button>
  );
};

export const BotonAdelanteNaranja = ({ onClick, children = 'Continuar' }) => {
  const [hover, setHover] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      style={{ ...botonBaseStyle, ...(hover ? botonHoverStyle : {}) }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {children}
      <img
        src="/imgs/flecha_adelante.png"
        alt="Flecha adelante"
        style={{ width: '16px', height: '16px' }}
      />
    </button>
  );
};
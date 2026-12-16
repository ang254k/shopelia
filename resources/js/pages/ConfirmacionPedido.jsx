import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ConfirmacionPedido() {
  const navigate = useNavigate();

  // Hover estados
  const [hoverTienda, setHoverTienda] = useState(false);
  const [hoverPerfil, setHoverPerfil] = useState(false);

  // Filtros colores para iconos
  const baseFilterAzul = "invert(42%) sepia(79%) saturate(1500%) hue-rotate(192deg) brightness(95%) contrast(90%)";
  const baseFilterNaranja = "invert(80%) sepia(63%) saturate(523%) hue-rotate(10deg) brightness(95%) contrast(100%)";
  const hoverFilter = "invert(100%)";

  // Estilos botón azul (volver a la tienda)
  const botonTiendaStyle = {
    marginTop: "20px",
    padding: "10px 20px",
    border: "2px solid #2DA5F3",
    background: hoverTienda ? "#2DA5F3" : "white",
    color: hoverTienda ? "white" : "#2DA5F3",
    borderRadius: "6px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    transition: "all 0.3s ease",
  };

  // Estilos botón naranja (volver al perfil)
  const botonPerfilStyle = {
    marginTop: "10px",
    padding: "10px 20px",
    border: "2px solid #FA8232",
    background: hoverPerfil ? "#d16a25" : "white",
    color: hoverPerfil ? "white" : "#FA8232",
    borderRadius: "6px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    transition: "all 0.3s ease",
  };

  return (
    <div className="confirmacion-pedido" style={{ maxWidth: '400px', margin: '2rem auto', textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
      <h1>¡Gracias por tu compra!</h1>
      <p>Tu pedido ha sido procesado correctamente.</p>

      <button
        style={botonTiendaStyle}
        onClick={() => navigate('/')}
        onMouseEnter={() => setHoverTienda(true)}
        onMouseLeave={() => setHoverTienda(false)}
        aria-label="Volver a la tienda"
      >
        <img
          src="/imgs/boton_atras_azul.png"
          alt="Volver"
          style={{ width: '16px', height: '16px', filter: hoverTienda ? hoverFilter : baseFilterAzul, transition: 'filter 0.3s' }}
        />
        Volver a la tienda
      </button>

      <button
        style={botonPerfilStyle}
        onClick={() => navigate('/perfil')}
        onMouseEnter={() => setHoverPerfil(true)}
        onMouseLeave={() => setHoverPerfil(false)}
        aria-label="Volver a mi perfil"
      >
        Volver a mi perfil
      </button>
    </div>
  );
}

export default ConfirmacionPedido;
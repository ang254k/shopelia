import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function BotonVolverALaTienda() {
  const navigate = useNavigate();
  const [hover, setHover] = useState(false);

  const baseFilter =
    "invert(42%) sepia(79%) saturate(1500%) hue-rotate(192deg) brightness(95%) contrast(90%)";
  const hoverFilter = "invert(100%)";

  const styles = {
    button: {
      marginTop: "20px",
      padding: "10px 20px",
      border: "2px solid #2DA5F3",
      background: hover ? "#2DA5F3" : "white",
      color: hover ? "white" : "#2DA5F3",
      borderRadius: "6px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      transition: "all 0.3s ease",
    },
    img: {
      width: "16px",
      height: "16px",
      transition: "filter 0.3s",
      filter: hover ? hoverFilter : baseFilter,
    },
  };

  return (
    <button
      style={styles.button}
      onClick={() => navigate("/")}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label="Volver a la tienda"
    >
      <img
        src="/imgs/boton_atras_azul.png"
        alt="Volver"
        style={styles.img}
      />
      Volver a la tienda
    </button>
  );
}

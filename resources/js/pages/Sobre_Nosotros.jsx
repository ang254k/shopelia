import React, { useEffect } from 'react';
import BotonVolverALaTienda from '../components/Boton_VolverALaTienda';
export default function SobreNosotros() {
    // CSS global para animaciones
    useEffect(() => {
        if (!document.getElementById("shopelia-sobre-nosotros-css")) {
            const style = document.createElement("style");
            style.id = "shopelia-sobre-nosotros-css";
            style.innerHTML = `
        .shopelia-card:hover {
          transform: translateY(-3px) !important;
          box-shadow: 0 12px 40px 0 #fa82325b, 0 0 0 2px #FA823280 !important;
          border-color: #FA8232 !important;
        }
        .shopelia-founder-card:hover {
          transform: translateY(-2px) scale(1.02) !important;
          box-shadow: 0 8px 30px 0 #1b639225 !important;
        }
        .shopelia-fade-in {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `;
            document.head.appendChild(style);
        }
    }, []);

    const fondoStyle = {
        background: "#f6f7f9",
        minHeight: "100vh",
        paddingBottom: 70,
        fontFamily: "'Roboto', Arial, sans-serif",
    };

    const containerStyle = {
        maxWidth: 1280,
        margin: "0 auto",
        padding: "20px 16px 40px 16px",
    };

    const headerStyle = {
        textAlign: "center",
        marginBottom: 40,
        background: "linear-gradient(135deg, #f4fafe 0%, #e8e9ff 100%)",
        padding: "40px 20px",
        borderRadius: "20px",
        boxShadow: "0 4px 20px 0 #bfd6f455",
        border: "2px solid #e3edf7",
    };

    const logoStyle = {
        width: 110,
        height: 110,
        marginBottom: 20,
        borderRadius: "50%",
        boxShadow: "0 4px 16px 0 #1b639220",
        border: "3px solid #fff",
    };

    const titleStyle = {
        fontFamily: "'Montserrat', Arial, sans-serif",
        fontSize: window.innerWidth > 768 ? 42 : 32,
        fontWeight: 900,
        color: "#1B6392",
        marginBottom: 12,
        letterSpacing: ".02em",
        textShadow: "0 2px 8px #e2ecff",
    };

    const subtitleStyle = {
        fontSize: window.innerWidth > 768 ? 20 : 18,
        color: "#FA8232",
        fontWeight: 700,
        fontFamily: "'Montserrat', Arial, sans-serif",
        letterSpacing: ".01em",
    };

    const imageContainerStyle = {
        marginBottom: 40,
        textAlign: "center",
        position: "relative",
    };

    const mainImageStyle = {
        borderRadius: "20px",
        boxShadow: "0 8px 32px 0 #1b639220, 0 0 0 3px #fff",
        width: "100%",
        maxHeight: 600,   // aumenté de 500 a 600
        maxWidth: 900,    // agregué maxWidth para que no se expanda demasiado en pantallas grandes
        objectFit: "contain",
        border: "4px solid #e3edf7",
        margin: "0 auto", // centrado horizontal
    };

    const contentStyle = {
        display: "grid",
        gap: 30,
        gridTemplateColumns: window.innerWidth > 1024 ? "2fr 1fr" : "1fr",
        alignItems: "start",
    };

    const textSectionStyle = {
        background: "#fff",
        borderRadius: "20px",
        padding: "30px",
        boxShadow: "0 4px 20px 2px #d0e6ff33",
        border: "2px solid #e3edf7",
        transition: "transform .3s, box-shadow .3s, border .3s",
    };

    const paragraphStyle = {
        fontSize: 18,
        lineHeight: 1.7,
        marginBottom: 20,
        color: "#2c3e50",
    };

    const highlightStyle = {
        color: "#1B6392",
        fontWeight: 700,
        // background: "linear-gradient(90deg, #f0f6fa 0%, #e8f4fd 100%)",
        padding: "2px 8px",
        // borderRadius: 6,
        // border: "1px solid #e3edf7",
    };

    const valuesCardStyle = {
        background: "linear-gradient(135deg, #fff5f0 0%, #fff 100%)",
        borderRadius: "20px",
        padding: "25px",
        boxShadow: "0 6px 24px 0 #fa823215",
        border: "2px solid #ffeee6",
        marginTop: 20,
    };

    const valuesHeaderStyle = {
        fontFamily: "'Montserrat', Arial, sans-serif",
        fontSize: 22,
        fontWeight: 800,
        color: "#FA8232",
        marginBottom: 20,
        textAlign: "center",
        letterSpacing: ".01em",
    };

    const valueItemStyle = {
        display: "flex",
        alignItems: "flex-start",
        marginBottom: 15,
        padding: "12px",
        background: "#fff",
        borderRadius: "12px",
        border: "1px solid #f0f0f0",
        transition: "transform .2s, box-shadow .2s",
    };

    const valueIconStyle = {
        width: 24,
        height: 24,
        borderRadius: "50%",
        background: "linear-gradient(90deg, #FA8232 60%, #ffc391 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
        flexShrink: 0,
        color: "#fff",
        fontWeight: "bold",
        fontSize: 12,
    };

    const foundersCardStyle = {
        background: "#fff",
        borderRadius: "20px",
        padding: "25px",
        boxShadow: "0 4px 20px 2px #d0e6ff33",
        border: "2px solid #e3edf7",
        transition: "transform .3s, box-shadow .3s",
    };

    const foundersHeaderStyle = {
        fontFamily: "'Montserrat', Arial, sans-serif",
        fontSize: 20,
        fontWeight: 800,
        color: "#1B6392",
        marginBottom: 20,
        textAlign: "center",
        letterSpacing: ".01em",
    };

    const founderStyle = {
        textAlign: "center",
        marginBottom: 20,
        padding: "15px",
        background: "linear-gradient(135deg, #f4fafe 0%, #fff 100%)",
        borderRadius: "15px",
        border: "1px solid #e3edf7",
        transition: "transform .2s, box-shadow .2s",
    };

    const founderNameStyle = {
        fontFamily: "'Montserrat', Arial, sans-serif",
        fontSize: 16,
        fontWeight: 700,
        color: "#1B6392",
        marginBottom: 5,
    };

    const finalMessageStyle = {
        background: "linear-gradient(135deg, #1B6392 0%, #2980b9 100%)",
        color: "#fff",
        padding: "30px",
        borderRadius: "20px",
        textAlign: "center",
        marginTop: 40,
        boxShadow: "0 8px 32px 0 #1b639230",
    };

    const finalTitleStyle = {
        fontFamily: "'Montserrat', Arial, sans-serif",
        fontSize: window.innerWidth > 768 ? 28 : 22,
        fontWeight: 800,
        marginBottom: 15,
        letterSpacing: ".01em",
    };

    const finalTextStyle = {
        fontSize: 18,
        lineHeight: 1.6,
        opacity: 0.95,
    };

    return (
        <div style={fondoStyle}>
            <div style={containerStyle}>
                {/* Header mejorado */}
                <div style={headerStyle} className="shopelia-fade-in">
                    <h1 style={titleStyle}>Bienvenidos a </h1>
                    <img src="/imgs/logo_shopelia.png" alt="Logo Shopelia" style={logoStyle} />

                    <p style={subtitleStyle}>La tienda donde comprar significa algo más</p>
                </div>

                {/* Imagen principal */}
                <div style={imageContainerStyle} className="shopelia-fade-in">
                    <img src="/imgs/sobre-nosotros2.png" alt="Equipo Shopelia" style={mainImageStyle} />
                </div>

                {/* Contenido principal */}
                <div style={contentStyle}>
                    {/* Sección de texto principal */}
                    <div style={textSectionStyle} className="shopelia-card shopelia-fade-in">
                        <p style={paragraphStyle}>
                            <span style={highlightStyle}>Shopelia</span> nace como una declaración de intenciones.
                        </p>

                        <p style={paragraphStyle}>
                            Somos <span style={highlightStyle}>Mauricio García, Raquel Peñafiel y Ángel Merma</span>, tres estudiantes
                            con una idea clara: construir una alternativa real a las grandes plataformas de ecommerce. Queríamos una
                            tienda online donde comprar se sintiera humano, justo y cercano. Donde cada pedido no fuese solo una
                            transacción, sino parte de una comunidad.
                        </p>

                        <p style={paragraphStyle}>
                            En <span style={highlightStyle}>Shopelia</span> encontrarás un catálogo variado de productos, desde lo
                            esencial hasta lo especial. Pero lo que realmente nos diferencia es nuestro{" "}
                            <span style={highlightStyle}>espacio dedicado a artículos hechos a mano</span>, creados por artesanos
                            locales a quienes damos visibilidad, apoyo y condiciones justas.
                        </p>

                        {/* Valores */}
                        <div style={valuesCardStyle}>
                            <h2 style={valuesHeaderStyle}>¿Qué defendemos?</h2>
                            <div>
                                {[
                                    { icon: "🏪", text: "El comercio local, como motor de autenticidad y sostenibilidad." },
                                    { icon: "👥", text: "La atención personalizada, porque detrás de cada clic hay una persona." },
                                    { icon: "💰", text: "Precios justos, tanto para quien compra como para quien crea." },
                                    { icon: "⭐", text: "Sistema de puntos que premia la fidelidad y construye comunidad." },
                                ].map((value, index) => (
                                    <div key={index} style={valueItemStyle} className="shopelia-founder-card">
                                        <div style={valueIconStyle}>{value.icon}</div>
                                        <span style={{ fontSize: 16, lineHeight: 1.5, color: "#2c3e50" }}>
                                            <strong>{value.text.split(",")[0]}</strong>
                                            {value.text.includes(",") && `, ${value.text.split(",").slice(1).join(",")}`}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar con fundadores */}
                    <div style={foundersCardStyle} className="shopelia-card shopelia-fade-in">
                        <h3 style={foundersHeaderStyle}>Nuestro Equipo</h3>

                        {["Mauricio García", "Raquel Peñafiel", "Ángel Merma"].map((founder, index) => (
                            <div key={index} style={founderStyle} className="shopelia-founder-card">
                                <div style={founderNameStyle}>{founder}</div>
                                <div style={{ fontSize: 14, color: "#7f8c8d" }}>Co-fundador</div>
                            </div>
                        ))}

                        <div
                            style={{
                                marginTop: 25,
                                padding: "20px",
                                background: "linear-gradient(135deg, #f0f6fa 0%, #e8f4fd 100%)",
                                borderRadius: "15px",
                                border: "2px solid #e3edf7",
                                textAlign: "center",
                            }}
                        >
                            <div
                                style={{
                                    fontSize: 16,
                                    color: "#1B6392",
                                    fontWeight: 600,
                                    lineHeight: 1.5,
                                }}
                            >
                                "Este es nuestro pequeño aporte al ecommerce ético y cercano."
                            </div>
                        </div>
                    </div>
                </div>
                {/* Aquí agregamos el botón */}
                <div style={{ textAlign: 'center', marginTop: 40 }}>
                    <BotonVolverALaTienda />
                </div>
                {/* Mensaje final */}
                <div style={finalMessageStyle} className="shopelia-fade-in">
                    {/* <h2 style={finalTitleStyle}>Bienvenido a Shopelia</h2> */}
                    <p style={finalTextStyle}>Donde comprar es formar parte de algo diferente</p>
                </div>
            </div>
        </div>
    );
}
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../axiosConfig';
import Wishlist from './Wishlist';
import Pedidos from './Pedidos';
import Devoluciones from './Devoluciones';
import ChatCliente from './ChatCliente';
import { getClienteAutenticado } from '../auth/authCliente';
import { BotonAtrasNaranja } from '../components/BotonesNaranjas';

export default function Perfil() {
    const [cliente, setCliente] = useState(null);
    const [correo, setCorreo] = useState('');
    const [editando, setEditando] = useState(false);
    const [pagina, setPagina] = useState('perfil');
    const [error, setError] = useState('');
    const [hoveredBtn, setHoveredBtn] = useState(null);
    const navigate = useNavigate();

    // Carga inicial: obtiene datos del cliente autenticado
    useEffect(() => {
        getClienteAutenticado()
            .then(usuario => {
                if (usuario) {
                    setCorreo(usuario.correo);
                    return axios.get(`/cliente/${usuario.correo}`, { withCredentials: true });
                } else {
                    throw new Error('No autenticado');
                }
            })
            .then(res => setCliente(res.data))
            .catch(err => {
                console.error('Sesión no válida o expirada:', err);
                setError('Tu sesión ha expirado. Por favor, vuelve a iniciar sesión.');
                setTimeout(() => navigate('/login-cliente'), 2000);
            });
    }, [navigate]);

    // Maneja cambios en los inputs del perfil
    const handleChange = e => {
        setCliente({ ...cliente, [e.target.name]: e.target.value });
    };

    // Guarda los cambios editados en el perfil
    const guardarCambios = () => {
        axios.put(`/cliente/${correo}`, cliente)
            .then(() => setEditando(false))
            .catch(err => console.error(err));
    };

    // Renderiza contenido según la sección seleccionada
    const renderContenido = () => {
        switch (pagina) {
            case 'wishlist': return <Wishlist correo={correo} />;
            case 'pedidos': return <Pedidos correo={correo} />;
            case 'devoluciones': return <Devoluciones correo={correo} />;
            case 'chat': return <ChatCliente correo={correo} />;
            default:
                // Muestra perfil editable o en vista
                return cliente ? (
                    <div style={{
                        backgroundColor: "#fff",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                        padding: "24px",
                        borderRadius: "10px"
                    }}>
                        {editando ? (
                            <>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                                    <input name="nombre" value={cliente.nombre} onChange={handleChange} placeholder="Nombre" style={inputStyle} />
                                    <input name="apellidos" value={cliente.apellidos} onChange={handleChange} placeholder="Apellidos" style={inputStyle} />
                                    <input name="pais" value={cliente.pais} onChange={handleChange} placeholder="País" style={inputStyle} />
                                    <input name="ciudad" value={cliente.ciudad} onChange={handleChange} placeholder="Ciudad" style={inputStyle} />
                                    <input name="codigo_postal" value={cliente.codigo_postal} onChange={handleChange} placeholder="Código Postal" style={inputStyle} />
                                    <input name="puerta" value={cliente.puerta} onChange={handleChange} placeholder="Puerta" style={inputStyle} />
                                </div>
                                <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
                                    <button
                                        style={hoveredBtn === 'guardar' ? buttonNaranjaHover : buttonNaranja}
                                        onClick={guardarCambios}
                                        onMouseEnter={() => setHoveredBtn('guardar')}
                                        onMouseLeave={() => setHoveredBtn(null)}
                                    >
                                        Guardar
                                    </button>
                                    <button
                                        style={hoveredBtn === 'cancelar' ? buttonGrisHover : buttonGris}
                                        onClick={() => setEditando(false)}
                                        onMouseEnter={() => setHoveredBtn('cancelar')}
                                        onMouseLeave={() => setHoveredBtn(null)}
                                    >
                                        Cancelar
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <p><strong>Nombre:</strong> {cliente.nombre} {cliente.apellidos}</p>
                                <p><strong>País:</strong> {cliente.pais}</p>
                                <p><strong>Ciudad:</strong> {cliente.ciudad}</p>
                                <p><strong>Código Postal:</strong> {cliente.codigo_postal}</p>
                                <p><strong>Puerta:</strong> {cliente.puerta}</p>
                                <button
                                    style={hoveredBtn === 'editar' ? buttonNaranjaHover : buttonNaranja}
                                    onClick={() => setEditando(true)}
                                    onMouseEnter={() => setHoveredBtn('editar')}
                                    onMouseLeave={() => setHoveredBtn(null)}
                                >
                                    Editar
                                </button>
                            </>
                        )}
                    </div>
                ) : <div>Cargando datos...</div>;
        }
    };

    const navButtonStyle = {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "10px 14px",
        backgroundColor: "#2DA5F3",
        color: "white",
        borderRadius: "6px",
        textDecoration: "none",
        fontSize: "14px",
        transition: "background-color 0.3s ease",
        fontWeight: "normal",
        border: "none",
        cursor: "pointer"
    };

    const navButtonHoverStyle = {
        ...navButtonStyle,
        backgroundColor: "#1B6392"
    };

    return (
        <div style={{ minHeight: "100vh", backgroundColor: "#f3f4f6", display: "flex" }}>
            {/* Menú lateral de navegación */}
            <aside style={{
                width: "240px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                padding: "24px"
            }}>
                <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {["perfil", "wishlist", "pedidos", "devoluciones", "chat"].map(p => (
                        <button
                            key={p}
                            onClick={() => setPagina(p)}
                            style={hoveredBtn === p ? navButtonHoverStyle : navButtonStyle}
                            onMouseEnter={() => setHoveredBtn(p)}
                            onMouseLeave={() => setHoveredBtn(null)}
                        >
                            {p === 'perfil' ? 'Perfil' :
                                p === 'wishlist' ? 'Lista de Deseos' :
                                    p.charAt(0).toUpperCase() + p.slice(1)}
                        </button>
                    ))}
                </nav>
            </aside>

            <main style={{ flex: 1, padding: "40px" }}>
                <h1 style={{
                    textAlign: "center",
                    fontSize: "24px",
                    fontWeight: "bold",
                    marginBottom: "24px",
                    color: "#333"
                }}>
                    Perfil de Usuario
                </h1>
                <div style={styles.backBtnWrapper}>
                    <BotonAtrasNaranja onClick={() => navigate(-1)} />
                </div>
                {renderContenido()}
            </main>
        </div>
    );
}

// Estilos reutilizables

const inputStyle = {
    display: "block",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    width: "100%",    // para que ocupe el 100% del grid cell
    maxWidth: "250px", // pero no más de 250px
    fontSize: "14px"
};

const buttonNaranja = {
    backgroundColor: "#FA8232",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "background-color 0.3s ease"
};

const buttonNaranjaHover = {
    ...buttonNaranja,
    backgroundColor: "#d16a25"
};

const buttonGris = {
    backgroundColor: "#ccc",
    color: "#333",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "background-color 0.3s ease",
};

const buttonGrisHover = {
    ...buttonGris,
    backgroundColor: "#999",
    color: "#000"
};

const styles = {
    backBtnWrapper: {
    alignSelf: 'flex-start',
    marginBottom: '24px'
  }
}
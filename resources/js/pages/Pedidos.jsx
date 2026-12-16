import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Pedidos({ correo }) {
    const [pedidos, setPedidos] = useState([]);
    const [resenas, setResenas] = useState({});
    const [hovered, setHovered] = useState(null);

    // Carga los pedidos del cliente al montar el componente o cambiar el correo
    useEffect(() => {
        axios.get(`/pedidos/${encodeURIComponent(correo)}`)
            .then(res => setPedidos(res.data))
            .catch(err => console.error(err));
    }, [correo]);

    // Maneja los cambios de inputs para reseñas por producto
    const handleChange = (productoId, campo, valor) => {
        setResenas(prev => ({
            ...prev,
            [productoId]: {
                ...prev[productoId],
                [campo]: valor
            }
        }));
    };

    // Envía una nueva reseña o actualiza una existente
    const enviarResena = (productoId) => {
        const data = resenas[productoId];
        if (!data || !data.titulo || !data.comentario || !data.estrellas) {
            alert("Por favor completa todos los campos de la reseña");
            return;
        }

        axios.post("/reseña", {
            cliente_correo: correo,
            id_producto: productoId,
            ...data
        })
            .then(({ data: nuevaResena }) => {
                // Actualiza el pedido con la nueva reseña
                setPedidos(prevPedidos => prevPedidos.map(pedido => ({
                    ...pedido,
                    productos: pedido.productos.map(prod => {
                        if (prod.id_producto !== productoId) return prod;

                        const nuevasResenas = prod.reseñas ? [...prod.reseñas] : [];
                        const idx = nuevasResenas.findIndex(r => r.cliente_correo === correo);

                        if (idx !== -1) {
                            nuevasResenas[idx] = nuevaResena;
                        } else {
                            nuevasResenas.push(nuevaResena);
                        }

                        return {
                            ...prod,
                            reseñas: nuevasResenas
                        };
                    })
                })));

                // Limpia el formulario de reseña de ese producto
                setResenas(prev => ({ ...prev, [productoId]: {} }));
            })
            .catch(err => console.error(err));
    };

    // Elimina una reseña y actualiza los pedidos
    const eliminarResena = (id_resena) => {
        axios.delete(`/reseña/${id_resena}`)
            .then(() => {
                setPedidos(prevPedidos => prevPedidos.map(pedido => ({
                    ...pedido,
                    productos: pedido.productos.map(prod => ({
                        ...prod,
                        reseñas: prod.reseñas?.filter(r => r.id_resena !== id_resena) || []
                    }))
                })));
            })
            .catch(err => console.error(err));
    };

    return (
        <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
            <h2 style={{ color: "#333", marginBottom: "20px" }}>Mis Pedidos</h2>
            {pedidos.map((p) => (
                <div key={p.id_pedido} style={pedidoCard}>
                    <div style={pedidoHeader}>
                        <div><strong>ID:</strong> {p.id_pedido}</div>
                        <div><strong>Pedido Realizado:</strong> {p.fecha}</div>
                        <div><strong>Total:</strong> €{p.total}</div>
                        <div>
                            <a
                                href={`/factura/${p.id_pedido}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    ...linkButton,
                                    backgroundColor: hovered === `factura-${p.id_pedido}` ? "#d16a25" : "#FA8232"
                                }}
                                onMouseEnter={() => setHovered(`factura-${p.id_pedido}`)}
                                onMouseLeave={() => setHovered(null)}
                            >
                                <img
                                    src="/imgs/factura.svg"
                                    alt="Factura"
                                    style={{ width: "18px", marginRight: "6px", filter: hovered === `factura-${p.id_pedido}` ? "brightness(0.9)" : "none" }}
                                />
                                Ver factura
                            </a>
                        </div>
                        <div>
                            {p.envio ? (
                                <>
                                    <a
                                        href={`/envio/historial/${p.id_pedido}`}
                                        style={{
                                            ...linkButton,
                                            backgroundColor: hovered === `historial-${p.id_pedido}` ? "#d16a25" : "#FA8232"
                                        }}
                                        onMouseEnter={() => setHovered(`historial-${p.id_pedido}`)}
                                        onMouseLeave={() => setHovered(null)}
                                    >
                                        <img
                                            src="/imgs/cronologia.svg"
                                            alt="Historial"
                                            style={{ width: "18px", marginRight: "6px", filter: hovered === `historial-${p.id_pedido}` ? "brightness(0.9)" : "none" }}
                                        />
                                        Ver historial
                                    </a>
                                    <div><strong>Estado:</strong> {p.envio.estado}</div>
                                </>
                            ) : (
                                <span style={{ color: "gray" }}>Sin envío</span>
                            )}
                        </div>
                    </div>

                    <div style={{ marginTop: "16px" }}>
                        {p.productos.map(prod => {
                            const resenaExistente = prod.reseñas?.find(r => r.cliente_correo === correo);
                            return (
                                <div key={prod.id_producto} style={productoCard}>
                                    <img
                                        src={`/${prod.imagen}`}
                                        alt={prod.nombre}
                                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', marginRight: '12px' }}
                                    />
                                    <div style={{ flex: 1 }}>
                                        <div><strong>{prod.nombre}</strong></div>
                                        {resenaExistente ? (
                                            <div style={{ marginTop: '8px' }}>
                                                <p>⭐ {resenaExistente.estrellas}</p>
                                                <p><strong>{resenaExistente.titulo}</strong></p>
                                                <p>{resenaExistente.comentario}</p>
                                                <button
                                                    onClick={() => eliminarResena(resenaExistente.id_resena)}
                                                    style={buttonNaranja}
                                                    onMouseEnter={e => e.currentTarget.style.backgroundColor = "#d16a25"}
                                                    onMouseLeave={e => e.currentTarget.style.backgroundColor = "#FA8232"}
                                                >
                                                    Eliminar reseña
                                                </button>
                                                {!prod.ya_devuelto ? (
                                                    <button
                                                        onClick={() => window.location.href = `/devolucion/${p.id_pedido}/${prod.id_producto}/${prod.cantidad_maxima}`}
                                                        style={{ ...buttonNaranja, backgroundColor: "#888", marginLeft: "12px" }}
                                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = "#555"}
                                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = "#888"}
                                                    >
                                                        Devolver producto
                                                    </button>
                                                ) : (
                                                    <p style={{ color: 'gray', marginTop: '0.5rem' }}>Producto ya devuelto</p>
                                                )}
                                            </div>
                                        ) : (
                                            <div style={{ marginTop: '8px' }}>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    max="5"
                                                    placeholder="Estrellas"
                                                    value={resenas[prod.id_producto]?.estrellas || ''}
                                                    onChange={(e) => handleChange(prod.id_producto, 'estrellas', e.target.value)}
                                                    style={inputStyle}
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Título"
                                                    value={resenas[prod.id_producto]?.titulo || ''}
                                                    onChange={(e) => handleChange(prod.id_producto, 'titulo', e.target.value)}
                                                    style={inputStyle}
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Comentario"
                                                    value={resenas[prod.id_producto]?.comentario || ''}
                                                    onChange={(e) => handleChange(prod.id_producto, 'comentario', e.target.value)}
                                                    style={inputStyle}
                                                />
                                                <button
                                                    onClick={() => enviarResena(prod.id_producto)}
                                                    style={buttonNaranja}
                                                    onMouseEnter={e => e.currentTarget.style.backgroundColor = "#d16a25"}
                                                    onMouseLeave={e => e.currentTarget.style.backgroundColor = "#FA8232"}
                                                >
                                                    Enviar reseña
                                                </button>
                                                {!prod.ya_devuelto ? (
                                                    <button
                                                        onClick={() => window.location.href = `/devolucion/${p.id_pedido}/${prod.id_producto}/${prod.cantidad_maxima}`}
                                                        style={{ ...buttonNaranja, backgroundColor: "#888", marginLeft: "12px" }}
                                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = "#555"}
                                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = "#888"}
                                                    >
                                                        Devolver producto
                                                    </button>
                                                ) : (
                                                    <p style={{ color: 'gray', marginTop: '0.5rem' }}>Producto ya devuelto</p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
        
    );
}

// Estilos

const pedidoCard = {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "20px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
};

const pedidoHeader = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: "10px"
};

const productoCard = {
    display: "flex",
    alignItems: "flex-start",
    padding: "12px 0",
    borderTop: "1px solid #eee"
};

const linkButton = {
    display: "inline-flex",
    alignItems: "center",
    padding: "8px 12px",
    backgroundColor: "#FA8232",
    color: "white",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "14px",
    marginTop: "4px",
    transition: "background-color 0.3s ease",
    fontWeight: "normal"
};

const buttonNaranja = {
    backgroundColor: "#FA8232",
    color: "white",
    padding: "8px 16px",
    border: "none",
    borderRadius: "6px",
    marginTop: "8px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "background-color 0.3s ease"
};

const inputStyle = {
    display: "block",
    marginBottom: "8px",
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    width: "100%",
    maxWidth: "300px"
};
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Devoluciones({ correo }) {
    const [devoluciones, setDevoluciones] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Carga las devoluciones del cliente al montar el componente o cambiar el correo
    useEffect(() => {
        axios.get(`/devoluciones/${correo}`)
            .then(res => setDevoluciones(res.data))
            .catch(err => console.error(err));
    }, [correo]);

    // Añadir un producto devuelto nuevamente al carrito
    const handleAgregarAlCarrito = async (id_producto) => {
        setLoading(true);
        try {
            await axios.post('/api/carrito', {
                cliente_correo: correo,
                id_producto,
                cantidad: 1
            });
            navigate('/carrito');
        } catch (err) {
            console.error('Error al añadir al carrito:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
            <h2 style={{ color: '#333', marginBottom: '20px' }}>Mis Devoluciones</h2>
            {devoluciones.length === 0 ? (
                <p>Cargando devoluciones...</p>
            ) : (
                <table style={tableStyle}>
                    <thead>
                        <tr>
                            <th style={thStyle}>Imagen</th>
                            <th style={thStyle}>Producto</th>
                            <th style={thStyle}>Motivo</th>
                            <th style={thStyle}>Comentario</th>
                            <th style={thStyle}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {devoluciones.map(d => (
                            <tr key={d.id_devolucion} style={trStyle}>
                                <td style={tdStyleCenter}>
                                    {d.producto?.imagen ? (
                                        <img
                                            src={d.producto.imagen}
                                            alt={d.producto.nombre}
                                            style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '6px' }}
                                        />
                                    ) : (
                                        'Sin imagen'
                                    )}
                                </td>
                                <td style={tdStyle}>{d.producto?.nombre ?? `Producto ID: ${d.id_producto}`}</td>
                                <td style={tdStyle}>{d.motivo}</td>
                                <td style={tdStyle}>{d.comentario}</td>
                                <td style={tdStyle}>
                                    <button
                                        onClick={() => handleAgregarAlCarrito(d.id_producto)}
                                        disabled={loading}
                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#d16a25'}
                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#FA8232'}
                                        style={buttonNaranja}
                                    >
                                        Añadir al carrito
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
};

const thStyle = {
    borderBottom: '1px solid #ccc',
    padding: '12px',
    textAlign: 'left',
    backgroundColor: '#f9f9f9',
    fontWeight: '600',
    color: '#555',
};

const tdStyle = {
    padding: '12px',
    borderBottom: '1px solid #eee',
    verticalAlign: 'middle',
};

const tdStyleCenter = {
    ...tdStyle,
    textAlign: 'center',
};

const trStyle = {
    transition: 'background-color 0.2s ease',
};

const buttonNaranja = {
    backgroundColor: '#FA8232',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'background-color 0.3s ease',
};
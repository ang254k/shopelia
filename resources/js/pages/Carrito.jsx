import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { getClienteAutenticado } from '../auth/authCliente';

export default function Carrito({ onComprar }) {
    const [productos, setProductos] = useState([]);
    const [puntos, setPuntos] = useState(0);
    const [total, setTotal] = useState(0);
    const [conectado, setConectado] = useState(false);
    const [correoCliente, setCorreoCliente] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        getClienteAutenticado()
            .then(usuario => {
                if (usuario) {
                    setCorreoCliente(usuario.correo);
                    setConectado(true);
                    return axios.get(`api/carrito/${usuario.correo}`);
                } else {
                    throw new Error('No autenticado');
                }
            })
            .then(res => {
                const productosNormalizados = res.data.map(p => ({
                    ...p,
                    id_producto: p.id_producto ?? p.id ?? null,
                    cantidad: p.cantidad ?? 1,
                }));
                setProductos(productosNormalizados);
                calcularTotal(productosNormalizados);
            })
            .catch(err => {
                console.warn(err.message);
                const local = JSON.parse(localStorage.getItem('carrito') || '[]');
                const localNormalizados = local.map(p => ({
                    ...p,
                    id_producto: p.id_producto ?? p.id ?? null,
                    cantidad: p.cantidad ?? 1,
                }));
                setProductos(localNormalizados);
                calcularTotal(localNormalizados);
            });
    }, []);

    useEffect(() => {
        if (correoCliente) {
            axios.get(`/cliente/${correoCliente}`)
                .then(res => setPuntos(res.data.puntos))
                .catch(err => console.error("Error al obtener puntos:", err));
        }
    }, [correoCliente]);

    const calcularTotal = (items) => {
        const suma = items.reduce((acc, p) => acc + p.precio * (p.cantidad || 1), 0);
        setTotal(suma);
    };

    const actualizarCantidad = (id_producto, nuevaCantidad) => {
        if (nuevaCantidad < 1) return;

        const actualizados = productos.map(p => {
            if (p.id_producto === id_producto) {
                return { ...p, cantidad: nuevaCantidad };
            }
            return p;
        });

        setProductos(actualizados);
        calcularTotal(actualizados);

        if (conectado && correoCliente) {
            axios.put(`/api/carrito/cantidad`, {
                correo: correoCliente,
                id_producto,
                cantidad: nuevaCantidad
            }).catch(() => alert('Error al actualizar la cantidad'));
        } else {
            localStorage.setItem('carrito', JSON.stringify(actualizados));
        }
    };

    const eliminarProducto = (id) => {
        const nuevos = productos.filter(p => p.id_producto !== id);
        setProductos(nuevos);
        calcularTotal(nuevos);

        if (conectado && correoCliente) {
            axios.delete(`/api/carrito/${correoCliente}/${id}`)
                .catch(() => alert('Error al eliminar producto del carrito'));
        } else {
            localStorage.setItem('carrito', JSON.stringify(nuevos));
        }
    };

    const comprar = () => {
        if (conectado) {
            navigate('/direccion', {
                state: { total: total.toFixed(2) }
            });
        } else {
            navigate('/login-cliente');
        }
    };

    return (
        <div style={{ display: 'flex', gap: '40px', padding: '20px' }}>
            {/* Lista de productos */}
            <div style={{ flex: 2 }}>
                <h2>Carrito de Compras</h2>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #ccc' }}>
                            <th></th>
                            <th>Producto</th>
                            <th style={{ textAlign: 'right' }}>Precio</th>
                            <th style={{ textAlign: 'center' }}>Cantidad</th>
                            <th style={{ textAlign: 'right' }}>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map(p => (
                            <tr key={p.id_producto} style={{ borderBottom: '1px solid #eee' }}>
                                <td>
                                    <img
                                        src="/imgs/boton_eliminar.png"
                                        alt="Eliminar"
                                        onClick={() => eliminarProducto(p.id_producto)}
                                        style={{
                                            width: '24px',
                                            height: '24px',
                                            cursor: 'pointer',
                                            filter: 'brightness(0) saturate(100%) invert(61%) sepia(8%) saturate(388%) hue-rotate(163deg) brightness(96%) contrast(89%)',
                                            transition: 'filter 0.3s'
                                        }}
                                        onMouseOver={e => e.currentTarget.style.filter = 'brightness(0) saturate(100%) invert(42%) sepia(88%) saturate(745%) hue-rotate(329deg) brightness(102%) contrast(97%)'}
                                        onMouseOut={e => e.currentTarget.style.filter = 'brightness(0) saturate(100%) invert(61%) sepia(8%) saturate(388%) hue-rotate(163deg) brightness(96%) contrast(89%)'}
                                    />
                                </td>
                                <td style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <img
                                        src={`/${p.imagen}`}
                                        alt={p.nombre}
                                        style={{ width: '60px' }}
                                    />
                                    <span>{p.nombre}</span>
                                </td>
                                <td style={{ textAlign: 'right' }}>{Number(p.precio).toFixed(2)}€</td>
                                <td style={{ textAlign: 'center' }}>
                                    <button onClick={() => actualizarCantidad(p.id_producto, p.cantidad - 1)} disabled={p.cantidad <= 1}>−</button>
                                    <span style={{ margin: '0 10px' }}>{p.cantidad}</span>
                                    <button onClick={() => actualizarCantidad(p.id_producto, p.cantidad + 1)} disabled={p.cantidad >= p.stock}>+</button>
                                </td>
                                <td style={{ textAlign: 'right' }}>{(Number(p.precio) * p.cantidad).toFixed(2)}€</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <button
                    onClick={() => navigate('/')}
                    style={{
                        marginTop: '20px',
                        padding: '10px 20px',
                        border: '2px solid #2DA5F3',
                        background: 'white',
                        color: '#2DA5F3',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseOver={e => {
                        e.currentTarget.style.backgroundColor = '#2DA5F3';
                        e.currentTarget.style.color = 'white';
                        const img = e.currentTarget.querySelector('img');
                        if (img) img.style.filter = 'invert(100%)';
                    }}
                    onMouseOut={e => {
                        e.currentTarget.style.backgroundColor = 'white';
                        e.currentTarget.style.color = '#2DA5F3';
                        const img = e.currentTarget.querySelector('img');
                        if (img) img.style.filter = 'invert(42%) sepia(79%) saturate(1500%) hue-rotate(192deg) brightness(95%) contrast(90%)';
                    }}
                >
                    <img
                        src="/imgs/boton_atras_azul.png"
                        alt="Volver"
                        style={{
                            width: '16px',
                            height: '16px',
                            transition: 'filter 0.3s',
                            filter: 'invert(42%) sepia(79%) saturate(1500%) hue-rotate(192deg) brightness(95%) contrast(90%)'
                        }}
                    />
                    Volver a la tienda
                </button>
            </div>

            {/* Sección total y botón de compra */}
            <div style={{
                flex: 1,
                border: '1px solid #ccc',
                borderRadius: '8px',
                padding: '20px',
                height: 'fit-content',
                backgroundColor: '#f9f9f9'
            }}>
                <p><strong>Total:</strong> {total.toFixed(2)}€</p>
                {conectado && (
                    <p><strong>Puntos:</strong> {puntos}</p>
                )}
                <div style={{ marginTop: '20px' }}>
                    <button
                        onClick={comprar}
                        style={{
                            backgroundColor: '#FA8232',
                            color: 'white',
                            padding: '10px',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            width: '100%',
                            fontWeight: 'bold',
                            fontSize: '16px'
                        }}
                        onMouseOver={e => e.currentTarget.style.backgroundColor = '#d16a25'}
                        onMouseOut={e => e.currentTarget.style.backgroundColor = '#FA8232'}
                    >
                        <img src="/imgs/checkout.svg" alt="Checkout" style={{ width: '20px' }} />
                        Empezar pedido
                    </button>
                </div>
            </div>
        </div>
    );
}

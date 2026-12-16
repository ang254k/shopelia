import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

import { BotonAtrasNaranja } from '../components/BotonesNaranjas';

export default function HistorialEnvio() {
    const { id_pedido } = useParams();
    const navigate = useNavigate();

    const [historial, setHistorial] = useState([]);
    const [envio, setEnvio] = useState(null);

    useEffect(() => {
        axios.get(`/api/envio/historial/${id_pedido}`)
            .then(res => {
                setEnvio(res.data.envio);
                setHistorial(res.data.historial_estado);
            })
            .catch(err => {
                console.error(err);
                alert('No se pudo cargar el historial del envío.');
            });
    }, [id_pedido]);

    const iconosEstado = {
        'pendiente': '/imgs/pendiente.svg',
        'en preparación': '/imgs/en_preparacion.svg',
        'en camino': '/imgs/en_camino.svg',
        'entregado': '/imgs/entregado.svg'
    };

    return (
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
            <BotonAtrasNaranja onClick={() => navigate(-1)} />

            <h2>Historial del Envío</h2>

            {envio ? (
                <div style={{ marginBottom: '1rem' }}>
                    <p><strong>ID Envío:</strong> {envio.id_envio}</p>
                    <p><strong>Estado actual:</strong> {envio.estado}</p>
                </div>
            ) : (
                <p>Cargando datos del envío...</p>
            )}

            {historial.length > 0 ? (
                <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                    {historial.map((item, i) => (
                        <li key={i} style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '0.75rem',
                            padding: '0.75rem 1rem',
                            borderRadius: '6px',
                            backgroundColor: '#f9f9f9',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                        }}>
                            <img
                                src={iconosEstado[item.estado.toLowerCase()] || '/imgs/pendiente.svg'}
                                alt={item.estado}
                                style={{ width: '30px', height: '30px', marginRight: '1rem', filter: 'invert(1)' }}
                            />
                            <div style={{ flexGrow: 1 }}>
                                <strong>{item.estado}</strong>
                                <div style={{ color: '#666', fontSize: '0.85rem' }}>
                                    {new Date(item.fecha).toLocaleString()}
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hay historial disponible.</p>
            )}
        </div>
    );
}

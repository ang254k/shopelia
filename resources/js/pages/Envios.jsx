import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ESTADOS = ['Pedido', 'Enviado', 'En Reparto', 'Entregado'];

export default function Envios({ correo }) {
    const [envios, setEnvios] = useState([]);

    useEffect(() => {
        axios.get(`/envios/${correo}`)
            .then(res => {
                const datosConIndice = res.data.map(e => ({
                    ...e,
                    estadoIndex: ESTADOS.indexOf(e.estado)
                }));
                setEnvios(datosConIndice);
            })
            .catch(err => console.error(err));
    }, [correo]);

    useEffect(() => {
        const interval = setInterval(() => {
            setEnvios(prevEnvios =>
                prevEnvios.map(e => {
                    if (e.estadoIndex < ESTADOS.length - 1) {
                        const nuevoIndice = e.estadoIndex + 1;
                        const nuevoEstado = ESTADOS[nuevoIndice];

                        axios.put(`/envio/${e.id_envio}/estado/${nuevoEstado}`)
                            .catch(err => console.error('Error actualizando estado', err));

                        return {
                            ...e,
                            estadoIndex: nuevoIndice,
                            estado: nuevoEstado
                        };
                    }
                    return e;
                })
            );
        }, 60000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div>
            <h2>Mis Envíos</h2>
            <ul>
                {envios.map(e => (
                    <li key={e.id_envio}>
                        Pedido #{e.id_pedido} - Estado: {e.estado}
                    </li>
                ))}
            </ul>
        </div>
    );
}
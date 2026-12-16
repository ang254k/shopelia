import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BotonAtrasNaranja } from '../components/BotonesNaranjas';

// Lista de posibles motivos de devolución
const motivos = [
    'He recibido más productos de los pedidos',
    'Ya no lo quiero',
    'El producto y la caja de envío están dañados',
    'El producto o el manual no están en español',
    'No corresponde con la descripción en la web',
    'Comprado por error',
    'Incompatible o inadecuado',
    'Partes o accesorios faltantes',
    'El producto está dañado, pero el embalaje está bien',
    'El producto es defectuoso o no funciona',
    'Funcionamiento o calidad no adecuados',
    'Se ha enviado un producto equivocado',
    'Compra no autorizada',
    'Encontré mejor precio en otro lugar',
    'Sin motivo específico'
];

export default function FormularioDevolucion() {
    const { id_pedido, id_producto, cantidad_maxima } = useParams();
    const navigate = useNavigate();
    const [cantidad, setCantidad] = useState(1);
    const [motivo, setMotivo] = useState('');
    const [comentario, setComentario] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!cantidad || !motivo || !comentario) {
            alert('Por favor completa todos los campos');
            return;
        }   

        // Enviar datos de la devolución al backend
        axios.post('/devolucion', {
            id_pedido: parseInt(id_pedido),
            id_producto: parseInt(id_producto),
            cantidad,
            motivo,
            comentario
        }).then(() => {
            alert('Devolución enviada');
            navigate('/perfil');
        }).catch(err => {
            console.error(err);
            alert('Error al enviar la devolución');
        });
    };

    return (
        <div style={container}>
            <div style={styles.backBtnWrapper}>
                <BotonAtrasNaranja onClick={() => navigate(-1)} />
            </div>
            <h2 style={title}>Formulario de Devolución</h2>
            <form onSubmit={handleSubmit} style={form}>
                <div style={formGroup}>
                    <label style={label}>Cantidad:</label>
                    <input
                        type="number"
                        min="1"
                        max={cantidad_maxima}
                        value={cantidad}
                        onChange={e => setCantidad(e.target.value)}
                        style={inputStyle}
                    />
                </div>
                <div style={formGroup}>
                    <label style={label}>Motivo:</label>
                    <select
                        value={motivo}
                        onChange={e => setMotivo(e.target.value)}
                        style={selectStyle}
                    >
                        <option value="">Selecciona un motivo</option>
                        {motivos.map((m, idx) => (
                            <option key={idx} value={m}>{m}</option>
                        ))}
                    </select>
                </div>
                <div style={formGroup}>
                    <label style={label}>Comentario:</label>
                    <textarea
                        value={comentario}
                        onChange={e => setComentario(e.target.value)}
                        style={textareaStyle}
                    />
                </div>
                <button
                    type="submit"
                    style={buttonNaranja}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = "#d16a25"}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = "#FA8232"}
                >
                    Enviar Devolución
                </button>
            </form>
        </div>
    );
}

// Estilos

const container = {
    padding: "20px",
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
};

const title = {
    color: "#333",
    marginBottom: "20px",
    fontWeight: "normal",
};

const form = {
    display: "flex",
    flexDirection: "column",
};

const formGroup = {
    marginBottom: "16px",
    display: "flex",
    flexDirection: "column",
};

const label = {
    marginBottom: "6px",
    fontWeight: "600",
    color: "#555",
};

const inputStyle = {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    maxWidth: "100%",
};

const selectStyle = {
    ...inputStyle,
    appearance: "none",
    backgroundColor: "white",
};

const textareaStyle = {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    resize: "vertical",
    minHeight: "80px",
};

const buttonNaranja = {
    backgroundColor: "#FA8232",
    color: "white",
    padding: "10px 16px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "background-color 0.3s ease",
};

const styles = {
    backBtnWrapper: {
    alignSelf: 'flex-start',
    marginBottom: '24px'
  }
}
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import logo from '../../assets/icons/logo_shopelia.png';

export default function Factura() {
  const { id_pedido } = useParams();
  const [pedido, setPedido] = useState(null);
  const [imprimirHover, setImprimirHover] = useState(false);

  useEffect(() => {
    axios.get(`/api/factura/${id_pedido}`)
      .then(res => setPedido(res.data))
      .catch(err => {
        console.error(err);
        alert('No se pudo cargar la factura.');
      });
  }, [id_pedido]);

  const imprimirFactura = () => {
    window.print();
  };

  if (!pedido) return <p>Cargando factura...</p>;

  const { fecha, total, cliente, productos, envio } = pedido;

  const styles = {
    facturaContent: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '2rem',
      fontFamily: 'Arial',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    buttonNaranja: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '8px 16px',
      backgroundColor: imprimirHover ? '#d16a25' : '#FA8232',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 'normal',
      transition: 'background-color 0.3s ease',
      gap: '8px',
    },
    titulo: {
      marginTop: '2rem',
      marginBottom: '1.5rem',
    },
    infoRow: {
      display: 'flex',
      marginBottom: '0.5rem',
    },
    infoLabel: {
      width: '150px',
      fontWeight: 'bold',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '1rem',
    },
    thTd: {
      borderBottom: '1px solid #ddd',
      padding: '0.75rem',
      textAlign: 'left',
    },
    thead: {
      backgroundColor: '#f2f2f2',
    },
    envio: {
      marginTop: '1rem',
      lineHeight: '1.5',
    },
    totalFinal: {
      marginTop: '2rem',
      borderTop: '2px solid #333',
      paddingTop: '0.75rem',
      display: 'flex',
      justifyContent: 'flex-start',
      fontSize: '1.3rem',
      fontWeight: 'bold',
    },
  };

  return (
    <div id="factura-content" style={styles.facturaContent}>
      <div style={styles.header}>
        <img src={logo} alt="Shopelia Logo" style={{ height: '60px' }} />
        <button
          onClick={imprimirFactura}
          style={styles.buttonNaranja}
          onMouseEnter={() => setImprimirHover(true)}
          onMouseLeave={() => setImprimirHover(false)}
        >
          <img
            src="/imgs/boton_imprimir.svg"
            alt="Imprimir"
            style={{ width: '18px', height: '18px' }}
          />
          Imprimir factura
        </button>
      </div>

      <h2 style={styles.titulo}>Factura</h2>

      <div style={styles.infoRow}>
        <div style={styles.infoLabel}>ID Pedido:</div>
        <div>{pedido.id_pedido}</div>
      </div>
      <div style={styles.infoRow}>
        <div style={styles.infoLabel}>Fecha:</div>
        <div>{fecha}</div>
      </div>
      <div style={styles.infoRow}>
        <div style={styles.infoLabel}>Cliente:</div>
        <div>{cliente?.nombre} {cliente?.apellidos}</div>
      </div>
      <div style={styles.infoRow}>
        <div style={styles.infoLabel}>Correo:</div>
        <div>{cliente?.correo}</div>
      </div>

      <h3 style={{ marginTop: '2rem' }}>Productos</h3>
      <table style={styles.table}>
        <thead style={styles.thead}>
          <tr>
            <th style={styles.thTd}>Producto</th>
            <th style={styles.thTd}>Cantidad</th>
            <th style={styles.thTd}>Precio</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.id_producto}>
              <td style={styles.thTd}>{p.nombre}</td>
              <td style={styles.thTd}>{p.pivot?.cantidad}</td>
              <td style={styles.thTd}>{parseFloat(p.pivot?.precio_unitario || 0).toFixed(2)} €</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: '2rem' }}>Envío</h3>
      {envio ? (
        <div style={styles.envio}>
          <p>{envio.calle} Nº{envio.num_portal}, Puerta {envio.puerta}</p>
          <p>{envio.codigo_postal}, {envio.ciudad}, {envio.pais}</p>
        </div>
      ) : (
        <p><em>No hay datos de envío.</em></p>
      )}

      <div style={styles.totalFinal}>
        Total: {parseFloat(total).toFixed(2)} €
      </div>
    </div>
  );
}

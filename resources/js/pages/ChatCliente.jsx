import { useEffect, useState } from 'react';
import axios from 'axios';

const styles = {
  container: {
    maxWidth: '720px',
    margin: '24px auto',
    fontFamily: "'Montserrat', sans-serif",
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 4px 10px rgb(0 0 0 / 0.1)',
    padding: '20px',
  },
  heading: {
    fontSize: '1.6rem',
    fontWeight: 700,
    marginBottom: '16px',
    color: '#333',
  },
  input: {
    padding: '12px 14px',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '1px solid #ccc',
    outline: 'none',
    marginBottom: '12px',
    transition: 'border-color 0.2s',
  },
  textarea: {
    padding: '12px 14px',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '1px solid #ccc',
    resize: 'vertical',
    minHeight: '80px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  button: {
    backgroundColor: '#FA8232',
    color: '#fff',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '8px',
    fontWeight: 600,
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background-color 0.25s ease',
    alignSelf: 'flex-start',
  },
  buttonHover: {
    backgroundColor: '#D16A25',
  },
  chatBox: {
    border: '1px solid #ddd',
    borderRadius: '12px',
    maxHeight: '400px',
    overflowY: 'auto',
    padding: '16px',
    marginBottom: '20px',
    backgroundColor: '#fafafa',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  messageContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  messageWrapperClient: {
    display: 'flex',
    justifyContent: 'flex-start',
  },
  messageWrapperAdmin: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  message: {
    maxWidth: '70%',
    padding: '10px 16px',
    borderRadius: '14px',
    fontSize: '0.95rem',
    lineHeight: 1.4,
    wordBreak: 'break-word',
  },
  messageFromClient: {
    backgroundColor: '#FFE7D6',
    color: '#191C1F',
    borderRadius: '14px 14px 14px 0',
  },
  messageFromAdmin: {
    backgroundColor: '#FA8232',
    color: '#fff',
    borderRadius: '14px 14px 0 14px',
  },
  messageMeta: {
    fontSize: '0.75rem',
    color: '#777',
    marginTop: '4px',
  },
  inputMessageContainer: {
    display: 'flex',
    gap: '8px',
  },
  messageInput: {
    flex: 1,
    padding: '12px 14px',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '1px solid #ccc',
    outline: 'none',
  },
  deleteBtn: {
    backgroundColor: '#FA8232',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '8px',
    color: '#fff',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.25s ease',
    marginTop: '8px',
  },
  deleteBtnHover: {
    backgroundColor: '#D16A25',
  },
  loadingText: {
    fontStyle: 'italic',
    color: '#555',
  }
};

export default function ChatCliente({ correo }) {
  const [chat, setChat] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [formulario, setFormulario] = useState({ asunto: '', descripcion: '' });
  const [cargando, setCargando] = useState(true);
  const [btnHover, setBtnHover] = useState(false);
  const [deleteHover, setDeleteHover] = useState(false);

  const cargarChat = async () => {
    setCargando(true);
    try {
      const res = await axios.get(`/api/chat/cliente/${correo}`);
      if (res.data && res.data.id_chat) {
        setChat(res.data);
      } else {
        setChat(null);
      }
    } catch (error) {
      console.error('Error al cargar el chat:', error);
    } finally {
      setCargando(false);
    }
  };

  const crearChat = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/chat/crear', {
        cliente_correo: correo,
        asunto: formulario.asunto,
        descripcion: formulario.descripcion,
      });
      setFormulario({ asunto: '', descripcion: '' });
      setChat(res.data);
    } catch (error) {
      console.error('Error al crear el chat:', error);
    }
  };

  const enviarMensaje = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/chat/mensaje', {
        id_chat: chat.id_chat,
        remitente: 'cliente',
        contenido: mensaje,
      });
      setMensaje('');
      const res = await axios.get(`/api/chat/cliente/${correo}`);
      if (res.data && res.data.id_chat) {
        setChat(res.data);
      }
    } catch (error) {
      console.error('Error al enviar mensaje:', error);
    }
  };

  const eliminarChat = async () => {
    try {
      await axios.delete(`/api/chat/${chat.id_chat}`);
      setChat(null);
    } catch (error) {
      console.error('Error al eliminar chat:', error);
    }
  };

  useEffect(() => {
    if (correo) cargarChat();
  }, [correo]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (correo && chat && chat.id_chat) {
        cargarChat();
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [correo, chat?.id_chat]);

  if (cargando) {
    return <p style={styles.loadingText}>Cargando chat...</p>;
  }

  if (!chat) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f9f9f9',
      }}>
        <form onSubmit={crearChat} style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          width: '100%',
          maxWidth: '480px',
          backgroundColor: '#fff',
          padding: '32px',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#333',
            textAlign: 'center',
          }}>
            Abrir nuevo chat
          </h2>

          <input
            type="text"
            placeholder="Asunto"
            value={formulario.asunto}
            onChange={(e) => setFormulario({ ...formulario, asunto: e.target.value })}
            required
            style={styles.input}
          />

          <textarea
            placeholder="Describe tu problema"
            value={formulario.descripcion}
            onChange={(e) => setFormulario({ ...formulario, descripcion: e.target.value })}
            required
            style={styles.textarea}
          />

          <button
            type="submit"
            style={{
              ...styles.button,
              ...(btnHover ? styles.buttonHover : {})
            }}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
          >
            Enviar
          </button>
        </form>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Chat - {chat.asunto}</h2>

      <div style={styles.chatBox}>
        <div style={styles.messageContainer}>
          {/* Mensaje inicial */}
          <div style={styles.messageWrapperClient}>
            <div style={{ ...styles.message, ...styles.messageFromClient }}>
              <strong>Tú:</strong> {chat.descripcion}
              <div style={styles.messageMeta}>{new Date(chat.fecha_inicio).toLocaleString()}</div>
            </div>
          </div>

          {/* Mensajes del chat */}
          {(chat.mensajes || []).map((msg, index) => (
            <div
              key={index}
              style={msg.remitente === 'cliente'
                ? styles.messageWrapperClient
                : styles.messageWrapperAdmin}
            >
              <div style={{
                ...styles.message,
                ...(msg.remitente === 'cliente'
                  ? styles.messageFromClient
                  : styles.messageFromAdmin)
              }}>
                <strong>{msg.remitente === 'cliente' ? 'Tú' : 'Admin'}:</strong> {msg.contenido}
                <div style={styles.messageMeta}>{new Date(msg.fecha).toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={enviarMensaje} style={styles.inputMessageContainer}>
        <input
          type="text"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder="Escribe un mensaje..."
          required
          style={styles.messageInput}
        />
        <button
          type="submit"
          style={{
            ...styles.button,
            ...(btnHover ? styles.buttonHover : {}),
            padding: '12px 20px',
            minWidth: '100px',
            minHeight: '44px',
          }}
          onMouseEnter={() => setBtnHover(true)}
          onMouseLeave={() => setBtnHover(false)}
        >
          Enviar
        </button>
      </form>

      <button
        onClick={eliminarChat}
        style={{
          ...styles.deleteBtn,
          ...(deleteHover ? styles.deleteBtnHover : {}),
        }}
        onMouseEnter={() => setDeleteHover(true)}
        onMouseLeave={() => setDeleteHover(false)}
        type="button"
      >
        Eliminar chat (Problema resuelto)
      </button>
    </div>
  );
}
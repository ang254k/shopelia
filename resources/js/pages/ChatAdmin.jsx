import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../axiosConfig';
import { getAdminAutenticado, logoutAdmin } from '../auth/authAdmin';
import { useAuth } from '../context/AuthContext';

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#F2F4F5',
    fontFamily: "'Roboto', sans-serif",
    display: 'flex',
    flexDirection: 'column'
  },
  topBar: {
    display: 'flex',
    justifyContent: 'flex-end',
    padding: '16px',
    background: '#fff',
    borderBottom: '1px solid #F2F4F5'
  },
  logoutBtn: {
    backgroundColor: '#FA8232',
    color: '#fff',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 500,
    fontFamily: "'Roboto', sans-serif",
    transition: 'background 0.2s ease-in-out'
  },
  logoutBtnHover: {
    backgroundColor: '#D16A25'
  },
  container: {
    display: 'flex',
    flex: 1
  },
  sidebar: {
    width: '25%',
    backgroundColor: '#fff',
    borderRight: '1px solid #F2F4F5',
    padding: '16px',
    overflowY: 'auto'
  },
  verticalChatList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  chatCard: (isActive) => ({
    backgroundColor: isActive ? '#FFE7D6' : '#fff',
    border: isActive ? '2px solid #FA8232' : '1px solid #F2F4F5',
    padding: '12px',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.2s ease-in-out'
  }),
  main: {
    flex: 1,
    padding: '24px'
  },
  error: {
    backgroundColor: '#fff5ef',
    color: '#e74c3c',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '16px'
  },
  messageBox: {
    backgroundColor: '#fff',
    border: '1px solid #F2F4F5',
    borderRadius: '8px',
    height: '420px',
    overflowY: 'auto',
    padding: '16px',
    marginBottom: '16px',
    display: 'flex',
    flexDirection: 'column'
  },
  messageItem: (fromAdmin) => ({
    alignSelf: fromAdmin ? 'flex-end' : 'flex-start',
    backgroundColor: fromAdmin ? '#FA8232' : '#FFE7D6',
    color: fromAdmin ? '#fff' : '#191C1F',
    padding: '10px 14px',
    borderRadius: fromAdmin ? '14px 14px 0 14px' : '14px 14px 14px 0',
    marginBottom: '8px',
    maxWidth: '65%',
    fontSize: '0.95rem'
  }),
  messageMeta: {
    fontSize: '0.75rem',
    color: '#5F6C72',
    marginTop: '4px'
  },
  inputContainer: {
    display: 'flex'
  },
  input: {
    flex: 1,
    padding: '12px',
    border: '1px solid #ccc',
    borderRadius: '8px 0 0 8px',
    outline: 'none'
  },
  sendBtn: {
    backgroundColor: '#2DA5F3',
    color: '#fff',
    border: 'none',
    padding: '0 18px',
    borderRadius: '0 8px 8px 0',
    cursor: 'pointer',
    fontWeight: 500,
    transition: 'background 0.2s ease-in-out'
  },
  sendBtnHover: {
    backgroundColor: '#1B6392'
  },
  loadingText: {
    color: '#5F6C72',
    fontStyle: 'italic',
    fontSize: '0.95rem',
    marginBottom: '12px'
  }
};

export default function ChatAdmin() {
  const [chats, setChats] = useState([]);
  const [chatActivo, setChatActivo] = useState(null);
  const [mensajes, setMensajes] = useState([]);
  const [nuevoMensaje, setNuevoMensaje] = useState('');
  const [error, setError] = useState('');
  const [loadingChats, setLoadingChats] = useState(true);
  const [cerrandoSesion, setCerrandoSesion] = useState(false);
  const mensajesRef = useRef(null);
  const navigate = useNavigate();
  const { admin, setAdmin } = useAuth();
  const [logoutHover, setLogoutHover] = useState(false);

  // Al montar el componente, valido admin y cargo chats
  useEffect(() => {
    getAdminAutenticado()
      .then(adminData => {
        if (adminData) {
          setAdmin(adminData);
          return axios.get(`/api/chat/admin/${adminData.correo}`);
        } else {
          throw new Error('No autenticado');
        }
      })
      .then(res => setChats(res.data))
      .catch(err => {
        console.error('Sesión no válida o expirada:', err);
        setError('Sesión expirada. Redirigiendo al login de administrador...');
        setTimeout(() => navigate('/login-admin'), 2000);
      })
      .finally(() => setLoadingChats(false));
  }, [navigate, setAdmin]);

  // Cargar mensajes de un chat específico
  const cargarMensajes = async (id_chat) => {
    try {
      const res = await axios.get(`/api/chat/mensajes/${id_chat}`);
      setMensajes(res.data);
    } catch (err) {
      console.error('Error al cargar mensajes:', err);
    }
  };

  // Cuando cambia el chat activo, cargar sus mensajes
  useEffect(() => {
    if (chatActivo) {
      cargarMensajes(chatActivo);
    }
  }, [chatActivo]);

  // Actualizar mensajes cada 60 segundos para refrescar chat activo
  useEffect(() => {
    const interval = setInterval(() => {
      if (chatActivo) {
        cargarMensajes(chatActivo);
      }
    }, 60000);
    return () => clearInterval(interval);
  }, [chatActivo]);

  // Scroll automático hacia el final al actualizar mensajes
  useEffect(() => {
    if (mensajesRef.current) {
      mensajesRef.current.scrollTop = mensajesRef.current.scrollHeight;
    }
  }, [mensajes]);

  // Enviar mensaje nuevo al chat activo
  const enviarMensaje = async () => {
    if (!nuevoMensaje.trim()) return;
    try {
      await axios.post('/api/chat/mensaje', {
        id_chat: chatActivo,
        remitente: 'admin',
        contenido: nuevoMensaje
      });
      setNuevoMensaje('');
      await cargarMensajes(chatActivo);
    } catch (err) {
      console.error('Error al enviar mensaje:', err);
    }
  };

  // Cerrar sesión del admin
  const handleCerrarSesion = async () => {
    setCerrandoSesion(true);
    await logoutAdmin();
    setAdmin(null);
    setTimeout(() => navigate('/login-admin'), 1000);
  };

  return (
    <div style={styles.page}>
      <div style={styles.topBar}>
        <button
          style={{
            ...styles.logoutBtn,
            ...(logoutHover || cerrandoSesion ? styles.logoutBtnHover : {})
          }}
          onClick={handleCerrarSesion}
          onMouseEnter={() => setLogoutHover(true)}
          onMouseLeave={() => setLogoutHover(false)}
        >
          {cerrandoSesion ? 'Cerrando sesión...' : 'Cerrar sesión'}
        </button>
      </div>

      <div style={styles.container}>
        <aside style={styles.sidebar}>
          <h2 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '1.2rem', fontWeight: 600, marginBottom: '12px' }}>
            Chats
          </h2>
          {loadingChats ? (
            <p style={styles.loadingText}>Cargando chats...</p>
          ) : (
            <div style={styles.verticalChatList}>
              {chats.map(chat => (
                <div
                  key={chat.id_chat}
                  onClick={() => setChatActivo(chat.id_chat)}
                  style={styles.chatCard(chat.id_chat === chatActivo)}
                >
                  <p style={{ fontWeight: '600' }}>{chat.asunto}</p>
                  <p style={{ fontSize: '0.85rem', color: '#5F6C72' }}>{chat.cliente_correo}</p>
                </div>
              ))}
            </div>
          )}
        </aside>

        <main style={styles.main}>
          {error && <div style={styles.error}>{error}</div>}
          {chatActivo ? (
            <>
              <div ref={mensajesRef} style={styles.messageBox}>
                {mensajes.map((msg, index) => (
                  <div key={index} style={styles.messageItem(msg.remitente === 'admin')}>
                    <div>{msg.contenido}</div>
                    <div style={styles.messageMeta}>
                      {new Date(msg.fecha).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
              <div style={styles.inputContainer}>
                <input
                  type="text"
                  style={styles.input}
                  placeholder="Escribe un mensaje..."
                  value={nuevoMensaje}
                  onChange={e => setNuevoMensaje(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && enviarMensaje()}
                />
                <button
                  style={styles.sendBtn}
                  onMouseOver={e => (e.currentTarget.style.backgroundColor = '#1B6392')}
                  onMouseOut={e => (e.currentTarget.style.backgroundColor = '#2DA5F3')}
                  onClick={enviarMensaje}
                >
                  Enviar
                </button>
              </div>
            </>
          ) : (
            <p style={{ fontSize: '1rem', color: '#5F6C72' }}>
              Selecciona un chat para ver los mensajes
            </p>
          )}
        </main>
      </div>
    </div>
  );
}
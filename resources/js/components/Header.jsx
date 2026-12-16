import React, { useState } from 'react';
import logo from '../../assets/icons/logo_shopelia_blanco.png';
import cartIcon from '../../assets/icons/cartW.svg';
import wishlistIcon from '../../assets/icons/wishlistW.svg';
import profileIcon from '../../assets/icons/profileW.svg';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { logoutCliente } from '../auth/authCliente';
import { FaSearch } from 'react-icons/fa';

function Header() {
  const { cliente, setCliente } = useAuth();
  const navigate = useNavigate();
  const [mostrarOpciones, setMostrarOpciones] = useState(false);
  const [search, setSearch] = useState('');

  const irAPerfil    = () => navigate('/perfil');
  const irALogin     = () => navigate('/login-cliente');
  const irARegistro  = () => navigate('/registro-cliente');
  const cerrarSesion = async () => {
    await logoutCliente();
    setCliente(null);
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/buscar?q=${encodeURIComponent(search.trim())}`);
      setSearch('');
    }
  };

  return (
    <header style={styles.header}>
      {/* Logo */}
      <div style={styles.logoContainer}>
        <a href="/">
          <img src={logo} alt="Shopelia" style={styles.logo} />
        </a>
      </div>

      {/* Buscador */}
      <form onSubmit={handleSearchSubmit} style={styles.searchForm}>
        <input
          type="text"
          placeholder="Buscar productos..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.searchInput}
        />
        <button type="submit" style={styles.searchButton}>
          <FaSearch color="#1B6392" />
        </button>
      </form>

      {/* Iconos y perfil */}
      <div style={styles.iconContainer}>
        {/* Carrito SIEMPRE visible */}
        <img
          src={cartIcon}
          alt="Carrito"
          style={styles.icon}
          onClick={() => navigate('/carrito')}
          title="Ver carrito"
        />
        {/* Wishlist solo si hay cliente logueado */}
        {cliente && (
          <img
            src={wishlistIcon}
            alt="Wishlist"
            style={styles.icon}
            onClick={() => navigate('/perfil/wishlist')}
            title="Mi wishlist"
          />
        )}

        <div
          style={styles.perfilWrapper}
          onMouseEnter={() => setMostrarOpciones(true)}
          onMouseLeave={() => setMostrarOpciones(false)}
        >
          <button style={styles.botonPerfil}>
            <img src={profileIcon} alt="Perfil" style={styles.icon} />
            <span style={styles.nombreCliente}>
              {cliente?.nombre || 'Perfil'}
            </span>
          </button>

          <div
            style={{
              ...styles.dropdown,
              pointerEvents: mostrarOpciones ? 'all' : 'none',
              opacity: mostrarOpciones ? 1 : 0,
              transform: mostrarOpciones ? 'translateY(0)' : 'translateY(15px)'
            }}
          >
            {!cliente && (
              <>
                <button onClick={irALogin} style={styles.opcion}>Iniciar sesión</button>
                <button onClick={irARegistro} style={styles.opcion}>Registrarse</button>
              </>
            )}
            {cliente && (
              <>
                <button onClick={irAPerfil} style={styles.opcion}>Mi perfil</button>
                <button onClick={cerrarSesion} style={styles.opcion}>Cerrar sesión</button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: '#1B6392',
    padding: '15px 30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    color: 'white',
    height: '80px',
    position: 'relative',
    boxShadow: '0 1px 12px 0 rgba(27,99,146,0.09)'
  },
  logoContainer: { flex: '0 0 auto' },
  logo: { height: '100px' },
  searchForm: {
    flex: '1',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '0 24px',
    minWidth: 280
  },
  searchInput: {
    width: '300px',
    minWidth: '180px',
    padding: '10px 16px',
    borderRadius: '20px 0 0 20px',
    border: 'none',
    fontSize: '15px',
    outline: 'none',
    background: '#fff',
    color: '#1B6392',
    fontFamily: 'Roboto, sans-serif',
    boxShadow: '0 1px 4px rgba(27,99,146,0.07)'
  },
  searchButton: {
    background: '#fff',
    border: 'none',
    borderRadius: '0 20px 20px 0',
    padding: '10px 14px 10px 10px',
    cursor: 'pointer',
    boxShadow: '0 1px 4px rgba(27,99,146,0.05)',
    transition: 'background 0.15s'
  },
  iconContainer: {
    display: 'flex',
    gap: '15px',
    alignItems: 'center',
    position: 'relative',
  },
  perfilWrapper: { position: 'relative' },
  icon: {
    width: '28px',
    height: '28px',
    cursor: 'pointer',
    filter: 'drop-shadow(0 1px 3px rgba(27,99,146,0.05))',
    transition: 'transform .13s, box-shadow .17s',
  },
  botonPerfil: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: 'transparent',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    fontSize: '14px',
    fontFamily: 'Roboto, sans-serif',
    transition: 'background 0.13s'
  },
  nombreCliente: { fontWeight: 'bold' },
  dropdown: {
    position: 'absolute',
    top: '110%',
    right: 0,
    backgroundColor: '#fff',
    color: '#1B6392',
    borderRadius: '11px',
    boxShadow: '0 6px 32px rgba(27,99,146,0.13), 0 1.5px 4px rgba(0,0,0,0.08)',
    zIndex: 1000,
    minWidth: '160px',
    padding: '14px 10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    opacity: 0,
    pointerEvents: 'none',
    transform: 'translateY(15px)',
    transition: 'all .19s cubic-bezier(.22,1,.36,1)'
  },
  opcion: {
    padding: '8px 12px',
    background: 'transparent',
    border: 'none',
    textAlign: 'left',
    cursor: 'pointer',
    fontSize: '15px',
    borderRadius: '7px',
    fontFamily: 'Roboto, sans-serif',
    color: '#1B6392',
    transition: 'background .13s, color .13s',
    fontWeight: 500
  },
};

export default Header;
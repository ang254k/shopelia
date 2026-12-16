import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../../assets/icons/logo_shopelia.png';
import { FaArrowUp, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { useAuth } from '../context/AuthContext';
import { logoutProveedor } from '../auth/authProveedor';

const categorias = [
  'Hecho a mano', 'Hogar y cocina', 'Mascotas',
  'Electrónica', 'Juguetes y bebé', 'Libros'
];

const enlaces = [
  { to: "/proveedores", text: "Zona Proveedores" },
  { to: "/sobre-nosotros", text: "Sobre nosotros" },
  { to: "/perfil", text: "Perfil" },
  { to: "/perfil/pedidos", text: "Mis pedidos" },
  { to: "/perfil/wishlist", text: "Lista de deseos" },
  { to: "/carrito", text: "Mi carrito" },
];

const naranja = '#FA8232';

const Footer = () => {
  const { proveedor, setProveedor } = useAuth();
  const navigate = useNavigate();

  const cerrarSesionProveedor = async () => {
    await logoutProveedor();
    setProveedor(null);
    navigate('/');
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer style={{
      backgroundColor: '#27292B',
      color: '#fff',
      paddingTop: 0,
      fontFamily: "'Lato', Arial, sans-serif"
    }}>
      {/* Volver arriba */}
      <div style={{
        background: '#3B4A5A',
        height: 38,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        fontFamily: "'Lato', Arial, sans-serif",
        fontSize: 14,
        letterSpacing: '.01em'
      }} onClick={scrollToTop}>
        <FaArrowUp style={{ marginRight: 7 }} />
        <span style={{ fontWeight: 500 }}>Volver arriba</span>
      </div>

      {/* Contenido principal */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '48px',
        padding: '44px 40px 0 40px',
        margin: '0 auto',
        maxWidth: 1350,
        alignItems: 'flex-start',
        fontFamily: "'Lato', Arial, sans-serif",
      }}>
        {/* Logo y Contacto */}
        <div style={{
          minWidth: 210,
          maxWidth: 230,
          flex: '0 0 auto',
          textAlign: 'left',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          marginTop: '-12px'
        }}>
          <img
            src={logo}
            alt="Logo Shopelia"
            style={{ width: '120px', marginBottom: 10, marginTop: '-8px' }}
          />
          <div style={{ marginTop: '11px' }}>
            <div style={{ color: '#b5babe', fontSize: 15 }}>Atención al cliente</div>
            <div style={{ color: '#fff', fontWeight: 600, fontSize: 16, marginBottom: 2 }}>+34 123 456 789</div>
            <div style={{ color: '#b5babe', fontSize: 15 }}>Calle Callejuela, 123, 28000 Madrid, España</div>
            <div style={{ color: '#b5babe', fontSize: 15 }}>info@shopelia.com</div>
          </div>
        </div>

        {/* Sobre nosotros */}
        <div style={{ minWidth: 285, flex: 2, marginLeft: 15 }}>
          <h4 style={{
            letterSpacing: '.07em',
            fontWeight: 700,
            marginBottom: 12,
            color: '#fff',
            fontSize: 16,
            fontFamily: "'Lato', Arial, sans-serif"
          }}>SOBRE NOSOTROS</h4>
          <div style={{
            color: '#ddd',
            fontSize: 14,
            lineHeight: 1.7,
            marginBottom: 16,
            fontFamily: "'Lato', Arial, sans-serif"
          }}>
            En Shopelia creemos que comprar online debe ser una experiencia cercana, segura y diferente. Por eso, reunimos una cuidada selección de productos que van desde tecnología, hogar, moda o libros hasta creaciones únicas hechas a mano por proveedores locales. Apostamos por la calidad, la originalidad y el trato directo entre vendedores y clientes. Nuestro compromiso es ofrecerte un marketplace donde encuentres lo que buscas y, sobre todo, productos con alma.
            ¿Te unes a la comunidad Shopelia?
          </div>
        </div>

        {/* Categorías */}
        <div style={{ minWidth: 170, flex: 1 }}>
          <h4 style={{
            color: '#fff',
            letterSpacing: '.07em',
            fontSize: 16,
            fontWeight: 700,
            marginBottom: 12,
            fontFamily: "'Lato', Arial, sans-serif"
          }}>CATEGORÍAS POPULARES</h4>
          <ul style={{
            listStyle: 'none',
            padding: 0,
            color: '#cfd4d7',
            fontSize: 14,
            fontFamily: "'Lato', Arial, sans-serif"
          }}>
            {categorias.map(cat =>
              <li key={cat} style={{ marginBottom: 9 }}>{cat}</li>
            )}
          </ul>
        </div>

        {/* Enlaces rápidos */}
        <div style={{ minWidth: 180, flex: 1 }}>
          <h4 style={{
            color: '#fff',
            letterSpacing: '.07em',
            fontWeight: 700,
            marginBottom: 12,
            fontSize: 16,
            fontFamily: "'Lato', Arial, sans-serif"
          }}>ENLACES RÁPIDOS</h4>
          <ul style={{
            listStyle: 'none',
            padding: 0,
            color: '#cfd4d7',
            fontSize: 14,
            fontFamily: "'Lato', Arial, sans-serif"
          }}>
            {enlaces.map((el, i) => (
              <li key={i} style={{ marginBottom: 10 }}>
                <Link to={el.to} style={{
                  color: '#cfd4d7',
                  textDecoration: 'none',
                  transition: '.16s',
                  fontWeight: 500
                }}>{el.text}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Separador */}
      <hr style={{
        border: 0,
        borderTop: '1.1px solid #39404a',
        margin: '37px auto 16px auto',
        maxWidth: 1200,
        width: '87%',
        opacity: .57
      }} />

      {/* Copyright y RRSS */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        fontFamily: "'Lato', Arial, sans-serif"
      }}>
        <div style={{
          color: '#cfd4d7',
          fontSize: 15.4,
          marginBottom: 7,
          textAlign: 'center',
        }}>
          Copyright © 2025 Shopelia. Todos los derechos reservados.
        </div>
        <div style={{
          display: 'flex',
          gap: 16,
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <IconSocial icon={<FaFacebookF />} title="Facebook" color={naranja} />
          <IconSocial icon={<FaTwitter />} title="Twitter" color={naranja} />
          <IconSocial icon={<FaInstagram />} title="Instagram" color={naranja} />
        </div>
      </div>
    </footer>
  );
};

function IconSocial({ icon, title, color }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      style={{
        background: hover ? color : 'none',
        border: 'none',
        color: hover ? '#fff' : '#fff',
        fontSize: 22,
        borderRadius: '50%',
        width: 38,
        height: 38,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'background .18s, color .18s',
        marginLeft: 0,
        outline: 'none',
        boxShadow: hover ? '0 2px 10px 0 #fa823265' : 'none'
      }}
      title={title}
      onClick={e => e.preventDefault()}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      tabIndex={-1}
    >
      {icon}
    </button>
  );
}

export default Footer;
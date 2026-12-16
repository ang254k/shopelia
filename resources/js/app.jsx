import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import '../css/app.css';


import Header from './components/Header';
import Footer from './components/Footer';
import PanelProveedor from './pages/PanelProveedor';
import RegistrarMarca from './pages/RegistrarMarca';
import SubirProducto from './pages/SubirProducto';
import Perfil from './pages/perfil';
import IndexPrincipal from './pages/IndexPrincipal';
import EditarProductos from './pages/EditarProductos';
import FormularioEditarProducto from './pages/FormularioEditarProducto';

import LoginCliente from './pages/LoginCliente';
import RegistroCliente from './pages/RegistroCliente';
import LoginProveedor from './pages/LoginProveedor';
import RegistroProveedor from './pages/RegistroProveedor';
import ZonaProveedor from './pages/ZonaProveedores';
import ResultadosBusqueda from './pages/ResultadosBusqueda';


import Devoluciones from './pages/Devoluciones';
import Envios from './pages/Envios';
import Carrito from './pages/Carrito';
import ChatCliente from './pages/ChatCliente';
import DetalleProducto from './pages/DetalleProducto';
import AdminLogin from './pages/AdminLogin';
import SeleccionDireccion from './pages/SeleccionDireccion';
import VerificacionPedido from './pages/VerificacionPedido';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import ConfirmacionPedido from './pages/ConfirmacionPedido';
import Error404 from './pages/404_error';
import ChatAdmin from './pages/ChatAdmin';
import HistorialEnvio from './pages/HistorialEnvio';
import FormularioDevolucion from './pages/FormularioDevolucion';
import Factura from './pages/Factura';
import GestionarMarcas from './pages/GestionarMarcas';
import SobreNosotros from './pages/Sobre_Nosotros';
import WishlistWrapper from './components/WishlistWrapper';
import PedidosWrapper from './components/PedidosWrapper';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY);

function Home() {
  return (
    <div>
      <h1>Bienvenido a Shopelia</h1>
      <Link to="/login">Iniciar sesión</Link> | <Link to="/register">Registrarse</Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
      <div style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            overflowX: 'hidden',
            maxWidth: '100%',
          }}>
            <Header />

        <main style={{ flex: 1, padding: '20px' }}>

          {/* Hay que envolver las rutas de la app dentro de Elements para que Stripe funcione correctamente */}
          <Elements stripe={stripePromise}>
            <Routes>
              <Route path="/" element={<IndexPrincipal />} />
              <Route path="/proveedor/editar-productos" element={<EditarProductos />} />
              <Route path="/proveedor/editar-producto/:id" element={<FormularioEditarProducto />} />
              <Route path="/login-cliente" element={<LoginCliente />} />
              <Route path="/registro-cliente" element={<RegistroCliente />} />
              <Route path="/login-proveedor" element={<LoginProveedor />} />
              <Route path="/registro-proveedor" element={<RegistroProveedor />} />
              <Route path="/login-admin" element={<AdminLogin />} />
              <Route path="/proveedor" element={<PanelProveedor />} />
              <Route path="/proveedor/registrar-marca" element={<RegistrarMarca />} />
              <Route path="/proveedor/subir-producto" element={<SubirProducto />} />
              <Route path="/perfil" element={<Perfil />} />
              <Route path="/direccion" element={<SeleccionDireccion />} />
              <Route path="/verificacion" element={<VerificacionPedido />} />
              <Route path="/confirmacion-pedido" element={<ConfirmacionPedido />} />
              <Route path="/error" element={<Error404 />} />
              <Route path="/perfil/wishlist" element={<WishlistWrapper />} />
              <Route path="/perfil/pedidos" element={<PedidosWrapper />} />
              <Route path="/perfil/devoluciones" element={<Devoluciones />} />
              <Route path="/perfil/envios" element={<Envios />} />
              <Route path="/carrito" element={<Carrito />} />
              <Route path='/perfil/chat' element={<ChatCliente />} />
              <Route path='/admin/chat' element={<ChatAdmin />} />
              <Route path="/producto/:id" element={<DetalleProducto />} />
              <Route path="/proveedores" element={<ZonaProveedor />} />
              <Route path="/envio/historial/:id_pedido" element={<HistorialEnvio />} />
              <Route path="/factura/:id_pedido" element={<Factura />} />
              <Route path="/buscar" element={<ResultadosBusqueda />} />              
              <Route path="/devolucion/:id_pedido/:id_producto/:cantidad_maxima" element={<FormularioDevolucion />} />
              <Route path="/proveedor/gestionar-marcas" element={<GestionarMarcas />} />
              <Route path="/sobre-nosotros" element={<SobreNosotros />} />
              <Route path="*" element={<Error404 />} />

            </Routes>
          </Elements>
        </main>

          <Footer />
        </div>
        </AuthProvider>
    </BrowserRouter>
  );
}
document.body.style.fontFamily = "'Inter', sans-serif";
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
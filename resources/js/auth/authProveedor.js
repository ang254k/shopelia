import axios from '../axiosConfig';

export async function loginProveedor(correo, contrasenya) {
  try {
    const response = await axios.post('/proveedor/login', { correo, contrasenya });
    return response.data;
  } catch (error) {
    throw error.response?.data || { mensaje: 'Error desconocido' };
  }
}

export async function registerProveedor(datos) {
  try {
    const response = await axios.post('/proveedor/register', datos);
    return response.data;
  } catch (error) {
    throw error.response?.data || { mensaje: 'Error desconocido' };
  }
}

export async function logoutProveedor() {
  try {
    await axios.post('/proveedor/logout');
  } catch (error) {
    console.error('Error al cerrar sesión del proveedor', error);
  }
}

export async function getProveedorAutenticado() {
  try {
    const response = await axios.get('/proveedor/user');
    return response.data;
  } catch {
    return null;
  }
}
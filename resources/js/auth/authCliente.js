import axios from '../axiosConfig';

export async function loginCliente(correo, contrasenya) {
  try {
    const response = await axios.post('/cliente/login', { correo, contrasenya });
    return response.data;
  } catch (error) {
    throw error.response?.data || { mensaje: 'Error desconocido' };
  }
}

export async function registerCliente(datos) {
  try {
    const response = await axios.post('/cliente/register', datos);
    return response.data;
  } catch (error) {
    throw error.response?.data || { mensaje: 'Error desconocido' };
  }
}

export async function logoutCliente() {
  try {
    await axios.post('/cliente/logout');
  } catch (error) {
    console.error('Error al cerrar sesión del cliente', error);
  }
}

export async function getClienteAutenticado() {
  try {
    const response = await axios.get('/cliente/user');
    return response.data;
  } catch {
    return null;
  }
}
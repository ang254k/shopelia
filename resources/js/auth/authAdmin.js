import axios from '../axiosConfig';

export async function loginAdmin(correo, contrasenya) {
  try {
    const response = await axios.post('/admin/login', { correo, contrasenya });
    return response.data;
  } catch (error) {
    throw error.response?.data || { mensaje: 'Error desconocido' };
  }
}

export async function logoutAdmin() {
  try {
    await axios.post('/admin/logout');
  } catch (error) {
    console.error('Error al cerrar sesión del admin', error);
  }
}

export async function getAdminAutenticado() {
  try {
    const response = await axios.get('/admin/user');
    return response.data;
  } catch {
    return null;
  }
}
import axios from 'axios';

// ✅ PUNTO 1: URL BASE del backend
const API_URL = 'http://localhost:8080/api/reservas';

// ✅ PUNTO 2: Configurar AXIOS (cliente HTTP)
// Configurar axios
const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

class ReservaService {

  // ✅ PUNTO 3: GET - Obtener datos del backend
  async getAllReservas() {
    try {
      const response = await api.get(API_URL);
      return response.data;
    } catch (error) {
      console.error('Error fetching reservas:', error);
      throw error;
    }
  }

  async getReservaById(id) {
    try {
      const response = await api.get(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching reserva:', error);
      throw error;
    }
  }

  // ✅ PUNTO 4: POST - Enviar datos al backend
  async createReserva(reserva) {
    try {
      const response = await api.post(API_URL, reserva);  // ← ENVÍO DE DATOS
      return response.data;
    } catch (error) {
      console.error('Error creating reserva:', error);
      throw error;
    }
  }

  // ✅ PUNTO 5: PUT - Actualizar datos en el backend
  async updateReserva(id, reserva) {
    try {
      const response = await api.put(`${API_URL}/${id}`, reserva);
      return response.data;
    } catch (error) {
      console.error('Error updating reserva:', error);
      throw error;
    }
  }

  // ✅ PUNTO 6: DELETE - Eliminar datos del backend
  async deleteReserva(id) {
    try {
      await api.delete(`${API_URL}/${id}`);
    } catch (error) {
      console.error('Error deleting reserva:', error);
      throw error;
    }
  }

  async getReservasByEstado(estado) {
    try {
      const response = await api.get(`${API_URL}/estado/${estado}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching reservas by estado:', error);
      throw error;
    }
  }
}

export default new ReservaService();
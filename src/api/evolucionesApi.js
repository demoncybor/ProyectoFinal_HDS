import api from './axiosInstance';

export const obtenerHistorialPaciente = (pacienteId) => api.get(`/api/historial/paciente/${pacienteId}`);
export const agregarEvolucion         = (data)       => api.post('/api/evoluciones', data);
export const obtenerEvolucion         = (id)         => api.get(`/api/evoluciones/${id}`);

import api from './axiosInstance';

export const obtenerCitas         = ()           => api.get('/api/citas');
export const obtenerCita          = (id)         => api.get(`/api/citas/${id}`);
export const crearCita            = (data)       => api.post('/api/citas', data);
export const actualizarCita       = (id, data)   => api.put(`/api/citas/${id}`, data);
export const cancelarCita         = (id)         => api.delete(`/api/citas/${id}`);

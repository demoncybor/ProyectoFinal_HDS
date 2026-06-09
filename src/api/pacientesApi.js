import api from './axiosInstance';

export const obtenerPacientesActivos = () => api.get('/api/pacientes/activos');
export const obtenerPacientes        = () => api.get('/api/pacientes');

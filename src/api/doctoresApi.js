import api from './axiosInstance';

export const obtenerDoctores = () => api.get('/api/doctores');

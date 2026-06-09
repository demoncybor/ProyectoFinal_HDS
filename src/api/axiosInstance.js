import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err.response?.data?.message
      || err.response?.data?.title
      || err.message
      || 'Error de conexión con el servidor';
    return Promise.reject({ ...err, friendlyMessage: msg, status: err.response?.status });
  }
);

export default api;

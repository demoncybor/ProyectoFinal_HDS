import { useState, useEffect, useCallback } from 'react';
import { obtenerCitas, crearCita, actualizarCita, cancelarCita } from '../api/citasApi';

export const useCitas = () => {
  const [citas, setCitas]       = useState([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  const cargar = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const { data } = await obtenerCitas();
      setCitas(Array.isArray(data) ? data : data.data ?? []);
    } catch (e) {
      setError(e.friendlyMessage || 'No se pudieron cargar las citas');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const crear = async (payload) => {
    const { data } = await crearCita(payload);
    await cargar();
    return data;
  };

  const actualizar = async (id, payload) => {
    const { data } = await actualizarCita(id, payload);
    await cargar();
    return data;
  };

  const cancelar = async (id) => {
    await cancelarCita(id);
    await cargar();
  };

  return { citas, loading, error, cargar, crear, actualizar, cancelar };
};

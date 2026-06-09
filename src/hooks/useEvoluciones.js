import { useState, useCallback } from 'react';
import { obtenerHistorialPaciente, agregarEvolucion } from '../api/evolucionesApi';

export const useEvoluciones = () => {
  const [evoluciones, setEvoluciones] = useState([]);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState(null);

  const cargarHistorial = useCallback(async (pacienteId) => {
    if (!pacienteId) { setEvoluciones([]); return; }
    setLoading(true); setError(null);
    try {
      const { data } = await obtenerHistorialPaciente(pacienteId);
      const lista = Array.isArray(data) ? data : data.evoluciones ?? data.data ?? [];
      // Ordenar descendente por fecha
      lista.sort((a, b) => new Date(b.fechaEvolucion || b.fecha) - new Date(a.fechaEvolucion || a.fecha));
      setEvoluciones(lista);
    } catch (e) {
      setError(e.friendlyMessage || 'No se pudo cargar el historial');
      setEvoluciones([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const agregar = async (payload, pacienteId) => {
    const { data } = await agregarEvolucion(payload);
    await cargarHistorial(pacienteId);
    return data;
  };

  return { evoluciones, loading, error, cargarHistorial, agregar };
};

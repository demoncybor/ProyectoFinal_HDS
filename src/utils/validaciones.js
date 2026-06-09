// ── Validaciones del proyecto final ──────────────────────────────

export const validarCita = (data) => {
  const errors = {};

  if (!data.pacienteId) errors.pacienteId = 'Seleccione un paciente';
  if (!data.doctorId)   errors.doctorId   = 'Seleccione un médico';

  if (!data.fechaHora) {
    errors.fechaHora = 'La fecha y hora son obligatorias';
  } else {
    const fecha = new Date(data.fechaHora);
    if (fecha < new Date()) errors.fechaHora = 'La fecha de la cita no puede ser en el pasado';
  }

  if (!data.motivo || data.motivo.trim().length < 5) {
    errors.motivo = 'El motivo debe tener al menos 5 caracteres';
  }

  if (!data.estado) errors.estado = 'Seleccione un estado';

  return errors;
};

export const validarEvolucion = (data) => {
  const errors = {};

  if (!data.pacienteId && !data.historiaClinicaId) {
    errors.pacienteId = 'Seleccione un paciente';
  }

  if (!data.fechaEvolucion) {
    errors.fechaEvolucion = 'La fecha es obligatoria';
  } else {
    const hoy = new Date();
    hoy.setHours(23, 59, 59, 999);
    if (new Date(data.fechaEvolucion) > hoy) {
      errors.fechaEvolucion = 'La fecha de evolución no puede ser futura';
    }
  }

  if (!data.diagnostico || data.diagnostico.trim() === '') {
    errors.diagnostico = 'El diagnóstico es obligatorio';
  }

  if (!data.tratamiento || data.tratamiento.trim() === '') {
    errors.tratamiento = 'El tratamiento es obligatorio';
  }

  return errors;
};

export const hayErrores = (errors) => Object.keys(errors).length > 0;

export const formatearFecha = (iso) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('es-ES', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
};

export const formatearFechaHora = (iso) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('es-ES', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
};

export const toLocalDatetimeValue = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

import { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import { ErrorAlert, InlineSpinner } from '../common/Feedback';
import { validarCita, hayErrores, toLocalDatetimeValue } from '../../utils/validaciones';
import { obtenerPacientesActivos } from '../../api/pacientesApi';
import { obtenerDoctores } from '../../api/doctoresApi';

const ESTADOS = [
  { valor: 'Pendiente',  etiqueta: 'Pendiente'  },
  { valor: 'Confirmada', etiqueta: 'Confirmada' },
  { valor: 'Completada', etiqueta: 'Completada' },
  { valor: 'Cancelada',  etiqueta: 'Cancelada'  },
  { valor: 'NoAsistio',  etiqueta: 'No asistió' },
];

const EMPTY = { pacienteId: '', doctorId: '', fechaHora: '', motivo: '', estado: 'programada' };

const FormularioCita = ({ open, onClose, onSave, citaEditar }) => {
  const [form, setForm]         = useState(EMPTY);
  const [errors, setErrors]     = useState({});
  const [apiError, setApiError] = useState('');
  const [saving, setSaving]     = useState(false);
  const [pacientes, setPacientes] = useState([]);
  const [doctores, setDoctores]   = useState([]);
  const [loadingOpts, setLoadingOpts] = useState(false);

  useEffect(() => {
    if (!open) return;
    setApiError(''); setErrors({});
    if (citaEditar) {
      setForm({
        pacienteId: citaEditar.pacienteId ?? citaEditar.idPaciente ?? '',
        doctorId:   citaEditar.doctorId   ?? citaEditar.idDoctor   ?? '',
        fechaHora:  toLocalDatetimeValue(citaEditar.fechaHora ?? citaEditar.fecha),
        motivo:     citaEditar.motivo ?? '',
        estado:     citaEditar.estado ?? 'programada',
      });
    } else {
      setForm(EMPTY);
    }

    setLoadingOpts(true);
    Promise.all([obtenerPacientesActivos(), obtenerDoctores()])
      .then(([pRes, dRes]) => {
        setPacientes(Array.isArray(pRes.data) ? pRes.data : pRes.data?.data ?? []);
        setDoctores(Array.isArray(dRes.data)  ? dRes.data  : dRes.data?.data  ?? []);
      })
      .catch(() => setApiError('No se pudieron cargar pacientes o médicos'))
      .finally(() => setLoadingOpts(false));
  }, [open, citaEditar]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async () => {
    const errs = validarCita(form);
    if (hayErrores(errs)) { setErrors(errs); return; }
    setSaving(true); setApiError('');
    try {
      await onSave(form, citaEditar?.id ?? citaEditar?.idCita);
      onClose();
    } catch (e) {
      if (e.status === 409) setApiError('Ya existe una cita para ese paciente en esa fecha y hora.');
      else setApiError(e.friendlyMessage || 'No se pudo guardar la cita');
    } finally {
      setSaving(false);
    }
  };

  const nombrePaciente = (p) =>
    `${p.nombre ?? p.nombres ?? ''} ${p.apellido ?? p.apellidos ?? ''}`.trim() || p.nombreCompleto || `Paciente #${p.id ?? p.idPaciente}`;

  const nombreDoctor = (d) =>
    `${d.nombre ?? d.nombres ?? ''} ${d.apellido ?? d.apellidos ?? ''}`.trim() || d.nombreCompleto || `Dr. #${d.id ?? d.idDoctor}`;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={citaEditar ? 'Editar Cita' : 'Nueva Cita'}
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose} disabled={saving}>Cancelar</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={saving || loadingOpts}>
            {saving ? <InlineSpinner /> : (citaEditar ? 'Guardar cambios' : 'Registrar cita')}
          </button>
        </>
      }
    >
      <ErrorAlert message={apiError} onDismiss={() => setApiError('')} />

      <div className="form-grid">
        <div className="form-group form-full">
          <label className="form-label">Paciente *</label>
          <select name="pacienteId" className={`form-control${errors.pacienteId ? ' error' : ''}`} value={form.pacienteId} onChange={handleChange} disabled={loadingOpts}>
            <option value="">{loadingOpts ? 'Cargando...' : '— Seleccionar paciente —'}</option>
            {pacientes.map(p => (
              <option key={p.id ?? p.idPaciente} value={p.id ?? p.idPaciente}>{nombrePaciente(p)}</option>
            ))}
          </select>
          {errors.pacienteId && <p className="form-error">{errors.pacienteId}</p>}
        </div>

        <div className="form-group form-full">
          <label className="form-label">Médico asignado *</label>
          <select name="doctorId" className={`form-control${errors.doctorId ? ' error' : ''}`} value={form.doctorId} onChange={handleChange} disabled={loadingOpts}>
            <option value="">{loadingOpts ? 'Cargando...' : '— Seleccionar médico —'}</option>
            {doctores.map(d => (
              <option key={d.id ?? d.idDoctor} value={d.id ?? d.idDoctor}>{nombreDoctor(d)}</option>
            ))}
          </select>
          {errors.doctorId && <p className="form-error">{errors.doctorId}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Fecha y hora *</label>
          <input type="datetime-local" name="fechaHora" className={`form-control${errors.fechaHora ? ' error' : ''}`} value={form.fechaHora} onChange={handleChange} />
          {errors.fechaHora && <p className="form-error">{errors.fechaHora}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Estado</label>
          <select name="estado" className={`form-control${errors.estado ? ' error' : ''}`} value={form.estado} onChange={handleChange}>
            {ESTADOS.map(e => <option key={e.valor} value={e.valor}>{e.etiqueta}</option>)}
          </select>
          {errors.estado && <p className="form-error">{errors.estado}</p>}
        </div>

        <div className="form-group form-full">
          <label className="form-label">Motivo de consulta *</label>
          <textarea name="motivo" className={`form-control${errors.motivo ? ' error' : ''}`} rows={3} value={form.motivo} onChange={handleChange} placeholder="Describa el motivo (mínimo 5 caracteres)..." />
          {errors.motivo && <p className="form-error">{errors.motivo}</p>}
        </div>
      </div>
    </Modal>
  );
};

export default FormularioCita;

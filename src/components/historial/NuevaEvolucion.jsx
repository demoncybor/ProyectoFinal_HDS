import { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import { ErrorAlert, InlineSpinner } from '../common/Feedback';
import { validarEvolucion, hayErrores } from '../../utils/validaciones';
import { obtenerDoctores } from '../../api/doctoresApi';

const hoy = () => new Date().toISOString().slice(0, 10);

const NuevaEvolucion = ({ open, onClose, onSave, pacienteId, pacienteNombre }) => {
  const [form, setForm]         = useState({ fechaEvolucion: hoy(), diagnostico: '', tratamiento: '', notasAdicionales: '', idDoctor: '' });
  const [errors, setErrors]     = useState({});
  const [apiError, setApiError] = useState('');
  const [saving, setSaving]     = useState(false);
  const [doctores, setDoctores] = useState([]);

  useEffect(() => {
    if (open) {
      setForm({ fechaEvolucion: hoy(), diagnostico: '', tratamiento: '', notasAdicionales: '', idDoctor: '' });
      setErrors({}); setApiError('');
      obtenerDoctores().then(r => setDoctores(Array.isArray(r.data) ? r.data : r.data?.data ?? [])).catch(() => {});
    }
  }, [open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async () => {
    const errs = validarEvolucion({ ...form, pacienteId });
    if (hayErrores(errs)) { setErrors(errs); return; }
    setSaving(true); setApiError('');
    try {
      await onSave({
        pacienteId:       pacienteId,
        idDoctor:         parseInt(form.idDoctor) || 1,
        fechaEvolucion:   form.fechaEvolucion,
        diagnostico:      form.diagnostico,
        tratamiento:      form.tratamiento,
        notasAdicionales: form.notasAdicionales,
      });
      onClose();
    } catch (e) {
      setApiError(e.friendlyMessage || 'No se pudo guardar la evolución');
    } finally {
      setSaving(false);
    }
  };

  const nombreDoctor = (d) =>
    `${d.nombre ?? d.nombres ?? ''} ${d.apellido ?? d.apellidos ?? ''}`.trim() || `Dr. #${d.id}`;

  return (
    <Modal open={open} onClose={onClose} title="Agregar Evolución"
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose} disabled={saving}>Cancelar</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
            {saving ? <InlineSpinner /> : 'Guardar evolución'}
          </button>
        </>
      }
    >
      {pacienteNombre && (
        <div className="alert alert-info" style={{ marginBottom: 16 }}>
          <span>👤</span><span>Paciente: <strong>{pacienteNombre}</strong></span>
        </div>
      )}
      <ErrorAlert message={apiError} onDismiss={() => setApiError('')} />

      <div className="form-group">
        <label className="form-label">Médico *</label>
        <select name="idDoctor" className={`form-control${errors.idDoctor ? ' error' : ''}`} value={form.idDoctor} onChange={handleChange}>
          <option value="">— Seleccionar médico —</option>
          {doctores.map(d => <option key={d.id} value={d.id}>{nombreDoctor(d)}</option>)}
        </select>
        {errors.idDoctor && <p className="form-error">{errors.idDoctor}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">Fecha de evolución *</label>
        <input type="date" name="fechaEvolucion" className={`form-control${errors.fechaEvolucion ? ' error' : ''}`}
          value={form.fechaEvolucion} onChange={handleChange} max={hoy()} />
        {errors.fechaEvolucion && <p className="form-error">{errors.fechaEvolucion}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">Diagnóstico *</label>
        <textarea name="diagnostico" className={`form-control${errors.diagnostico ? ' error' : ''}`}
          rows={3} value={form.diagnostico} onChange={handleChange} placeholder="Ingrese el diagnóstico..." />
        {errors.diagnostico && <p className="form-error">{errors.diagnostico}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">Tratamiento *</label>
        <textarea name="tratamiento" className={`form-control${errors.tratamiento ? ' error' : ''}`}
          rows={3} value={form.tratamiento} onChange={handleChange} placeholder="Ingrese el tratamiento indicado..." />
        {errors.tratamiento && <p className="form-error">{errors.tratamiento}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">Notas adicionales</label>
        <textarea name="notasAdicionales" className="form-control"
          rows={2} value={form.notasAdicionales} onChange={handleChange} placeholder="Observaciones, instrucciones especiales..." />
      </div>
    </Modal>
  );
};

export default NuevaEvolucion;
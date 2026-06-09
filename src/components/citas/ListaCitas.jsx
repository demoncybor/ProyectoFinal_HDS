import { useState, useMemo } from 'react';
import { formatearFechaHora } from '../../utils/validaciones';
import { EmptyState } from '../common/Feedback';
import ConfirmDialog from '../common/ConfirmDialog';

const Badge = ({ estado }) => <span className={`badge badge-${estado}`}>{estado}</span>;

const IconEdit = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const IconCancel = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
  </svg>
);

const ListaCitas = ({ citas, onEditar, onCancelar, cancelando }) => {
  const [filtroFecha, setFiltroFecha]       = useState('');
  const [filtroPaciente, setFiltroPaciente] = useState('');
  const [filtroEstado, setFiltroEstado]     = useState('');
  const [confirmId, setConfirmId]           = useState(null);

  const nombrePaciente = (c) =>
    c.paciente
      ? `${c.paciente.nombre ?? c.paciente.nombres ?? ''} ${c.paciente.apellido ?? c.paciente.apellidos ?? ''}`.trim()
      : c.nombrePaciente ?? `#${c.pacienteId ?? c.idPaciente}`;

  const nombreDoctor = (c) =>
    c.doctor
      ? `${c.doctor.nombre ?? c.doctor.nombres ?? ''} ${c.doctor.apellido ?? c.doctor.apellidos ?? ''}`.trim()
      : c.nombreDoctor ?? `#${c.doctorId ?? c.idDoctor}`;

  const filtradas = useMemo(() => {
    return citas.filter(c => {
      const fechaCita = (c.fechaHora ?? c.fecha ?? '').slice(0, 10);
      if (filtroFecha    && fechaCita !== filtroFecha) return false;
      if (filtroEstado   && c.estado !== filtroEstado)  return false;
      if (filtroPaciente) {
        const nombre = nombrePaciente(c).toLowerCase();
        if (!nombre.includes(filtroPaciente.toLowerCase())) return false;
      }
      return true;
    });
  }, [citas, filtroFecha, filtroEstado, filtroPaciente]);

  const handleCancelar = async () => {
    await onCancelar(confirmId);
    setConfirmId(null);
  };

  return (
    <>
      {/* Filtros */}
      <div className="filters-bar">
        <input type="date" className="form-control" value={filtroFecha} onChange={e => setFiltroFecha(e.target.value)} placeholder="Filtrar por fecha" style={{ maxWidth: 180 }} />
        <input type="text" className="form-control" value={filtroPaciente} onChange={e => setFiltroPaciente(e.target.value)} placeholder="Buscar paciente..." style={{ maxWidth: 220 }} />
        <select className="form-control" value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)} style={{ maxWidth: 160 }}>
          <option value="">Todos los estados</option>
          <option value="programada">Programada</option>
          <option value="atendida">Atendida</option>
          <option value="cancelada">Cancelada</option>
        </select>
        {(filtroFecha || filtroEstado || filtroPaciente) && (
          <button className="btn btn-ghost btn-sm" onClick={() => { setFiltroFecha(''); setFiltroEstado(''); setFiltroPaciente(''); }}>
            Limpiar filtros
          </button>
        )}
        <span style={{ marginLeft: 'auto', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {filtradas.length} {filtradas.length === 1 ? 'cita' : 'citas'}
        </span>
      </div>

      {/* Tabla */}
      {filtradas.length === 0 ? (
        <EmptyState icon="📅" title="Sin citas" description="No hay citas que coincidan con los filtros aplicados." />
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Paciente</th>
                <th>Médico</th>
                <th>Fecha y hora</th>
                <th>Motivo</th>
                <th>Estado</th>
                <th style={{ textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtradas.map((c, i) => {
                const id = c.id ?? c.idCita;
                const esCancelada = c.estado === 'cancelada';
                return (
                  <tr key={id}>
                    <td style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>{i + 1}</td>
                    <td style={{ fontWeight: 500 }}>{nombrePaciente(c)}</td>
                    <td>{nombreDoctor(c)}</td>
                    <td style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', fontSize: '0.82rem' }}>
                      {formatearFechaHora(c.fechaHora ?? c.fecha)}
                    </td>
                    <td style={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {c.motivo}
                    </td>
                    <td><Badge estado={c.estado ?? 'programada'} /></td>
                    <td>
                      <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                        <button className="btn btn-ghost btn-icon btn-sm" title="Editar" onClick={() => onEditar(c)} disabled={esCancelada}>
                          <IconEdit />
                        </button>
                        {!esCancelada && (
                          <button className="btn btn-ghost btn-icon btn-sm" title="Cancelar cita" onClick={() => setConfirmId(id)} style={{ color: 'var(--danger)' }}>
                            <IconCancel />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={handleCancelar}
        loading={cancelando}
        title="Cancelar cita"
        message="¿Estás seguro de que deseas cancelar esta cita? Esta acción cambiará el estado a 'cancelada'."
        confirmLabel="Sí, cancelar"
        variant="danger"
      />
    </>
  );
};

export default ListaCitas;

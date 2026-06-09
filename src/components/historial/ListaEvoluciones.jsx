import { formatearFecha } from '../../utils/validaciones';
import { EmptyState } from '../common/Feedback';

const ListaEvoluciones = ({ evoluciones }) => {
  if (!evoluciones || evoluciones.length === 0) {
    return <EmptyState icon="📋" title="Sin evoluciones" description="Este paciente aún no tiene evoluciones registradas." />;
  }

  return (
    <div className="timeline">
      {evoluciones.map((ev, i) => {
        const id = ev.id ?? ev.idEvolucion ?? i;
        const fecha = ev.fechaEvolucion ?? ev.fecha;
        return (
          <div className="timeline-item" key={id}>
            <div className="timeline-dot">{i + 1}</div>
            <div className="timeline-content">
              <div className="timeline-date">
                📅 {formatearFecha(fecha)}
              </div>
              <div className="evol-detail">
                <div className="evol-field" style={{ gridColumn: '1 / -1' }}>
                  <label>Diagnóstico</label>
                  <span style={{ fontWeight: 600 }}>{ev.diagnostico || '—'}</span>
                </div>
                <div className="evol-field">
                  <label>Tratamiento</label>
                  <span>{ev.tratamiento || '—'}</span>
                </div>
                {(ev.notasAdicionales || ev.notas) && (
                  <div className="evol-field">
                    <label>Notas adicionales</label>
                    <span>{ev.notasAdicionales ?? ev.notas}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ListaEvoluciones;

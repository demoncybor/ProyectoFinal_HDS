import { useState, useEffect } from 'react';
import { useEvoluciones } from '../hooks/useEvoluciones';
import ListaEvoluciones from '../components/historial/ListaEvoluciones';
import NuevaEvolucion from '../components/historial/NuevaEvolucion';
import { LoadingSpinner, ErrorAlert, SuccessAlert } from '../components/common/Feedback';
import { obtenerPacientesActivos } from '../api/pacientesApi';

const HistorialPage = () => {
  const { evoluciones, loading, error, cargarHistorial, agregar } = useEvoluciones();

  const [pacientes, setPacientes]             = useState([]);
  const [loadingPac, setLoadingPac]           = useState(false);
  const [pacSeleccionado, setPacSeleccionado] = useState('');
  const [historiaId, setHistoriaId]           = useState(null);
  const [modalOpen, setModalOpen]             = useState(false);
  const [successMsg, setSuccessMsg]           = useState('');

  useEffect(() => {
    setLoadingPac(true);
    obtenerPacientesActivos()
      .then(r => setPacientes(Array.isArray(r.data) ? r.data : r.data?.data ?? []))
      .catch(() => {})
      .finally(() => setLoadingPac(false));
  }, []);

  const handlePacienteChange = (e) => {
    const id = e.target.value;
    setPacSeleccionado(id);
    if (!id) { setHistoriaId(null); return; }
    const pac = pacientes.find(p => String(p.id ?? p.idPaciente) === id);
    setHistoriaId(pac?.historiaClinicaId ?? pac?.idHistoriaClinica ?? null);
    cargarHistorial(id);
  };

  const handleAgregar = async (payload) => {
  await agregar(payload, pacSeleccionado);
  setSuccessMsg('Evolucion registrada correctamente');
  setTimeout(() => setSuccessMsg(''), 3500);
  setModalOpen(false);
  };

  const pacienteActual = pacientes.find(p => String(p.id ?? p.idPaciente) === pacSeleccionado);
  const nombrePaciente = pacienteActual
    ? `${pacienteActual.nombre ?? pacienteActual.nombres ?? ''} ${pacienteActual.apellido ?? pacienteActual.apellidos ?? ''}`.trim()
    : '';

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Historial Clinico</h2>
          <p>Consulta y registro de evoluciones por paciente</p>
        </div>
        {pacSeleccionado && (
          <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Agregar evolucion
          </button>
        )}
      </div>

      <div className="page-body">
        {successMsg && <SuccessAlert message={successMsg} onDismiss={() => setSuccessMsg('')} />}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-body" style={{ padding: '20px 24px' }}>
            <label className="form-label">Seleccionar paciente</label>
            <select className="form-control" value={pacSeleccionado} onChange={handlePacienteChange} disabled={loadingPac} style={{ maxWidth: 400 }}>
              <option value="">{loadingPac ? 'Cargando pacientes...' : '— Seleccione un paciente —'}</option>
              {pacientes.map(p => {
                const id = p.id ?? p.idPaciente;
                const nombre = `${p.nombre ?? p.nombres ?? ''} ${p.apellido ?? p.apellidos ?? ''}`.trim() || p.nombreCompleto || `Paciente #${id}`;
                return <option key={id} value={id}>{nombre}</option>;
              })}
            </select>
          </div>
        </div>

        {pacSeleccionado && (
          <div className="card">
            <div className="card-header">
              <div>
                <h3>Evoluciones de {nombrePaciente}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  Ordenar por fecha mas reciente primero
                </p>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {evoluciones.length} {evoluciones.length === 1 ? 'evolución' : 'evoluciones'}
              </span>
            </div>
            <div className="card-body">
              {error   && <ErrorAlert message={error} />}
              {loading ? <LoadingSpinner message="Cargando historial..." /> : <ListaEvoluciones evoluciones={evoluciones} />}
            </div>
          </div>
        )}
      </div>

      <NuevaEvolucion
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleAgregar}
        pacienteId={parseInt(pacSeleccionado)}
        pacienteNombre={nombrePaciente}
      />
    </>
  );
};

export default HistorialPage;

import { useState } from 'react';
import { useCitas } from '../hooks/useCitas';
import ListaCitas from '../components/citas/ListaCitas';
import FormularioCita from '../components/citas/FormularioCita';
import { LoadingSpinner, ErrorAlert, SuccessAlert } from '../components/common/Feedback';

const CitasPage = () => {
  const { citas, loading, error, crear, actualizar, cancelar } = useCitas();
  const [modalOpen, setModalOpen]   = useState(false);
  const [citaEditar, setCitaEditar] = useState(null);
  const [cancelando, setCancelando] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleNueva = () => { setCitaEditar(null); setModalOpen(true); };
  const handleEditar = (cita) => { setCitaEditar(cita); setModalOpen(true); };

  const handleSave = async (payload, id) => {
    if (id) {
      await actualizar(id, payload);
      setSuccessMsg('Cita actualizada correctamente');
    } else {
      await crear(payload);
      setSuccessMsg('Cita registrada correctamente');
    }
    setTimeout(() => setSuccessMsg(''), 3500);
  };

  const handleCancelar = async (id) => {
    setCancelando(true);
    try {
      await cancelar(id);
      setSuccessMsg('Cita cancelada');
      setTimeout(() => setSuccessMsg(''), 3000);
    } finally {
      setCancelando(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Citas Medicas</h2>
          <p>Gestión de citas: registro, edicion y cancelacion</p>
        </div>
        <button className="btn btn-primary" onClick={handleNueva}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Nueva cita
        </button>
      </div>

      <div className="page-body">
        {successMsg && <SuccessAlert message={successMsg} onDismiss={() => setSuccessMsg('')} />}
        {error      && <ErrorAlert  message={error} />}

        <div className="card">
          <div className="card-header">
            <h3>Listado de Citas</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{citas.length} registros</span>
          </div>
          {loading ? (
            <LoadingSpinner message="Cargando citas..." />
          ) : (
            <ListaCitas citas={citas} onEditar={handleEditar} onCancelar={handleCancelar} cancelando={cancelando} />
          )}
        </div>
      </div>

      <FormularioCita
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        citaEditar={citaEditar}
      />
    </>
  );
};

export default CitasPage;

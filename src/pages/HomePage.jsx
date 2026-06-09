import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { obtenerCitas } from '../api/citasApi';
import { obtenerPacientesActivos } from '../api/pacientesApi';

const HomePage = () => {
  const [stats, setStats] = useState({ total: 0, programadas: 0, atendidas: 0, canceladas: 0, pacientes: 0 });

  useEffect(() => {
    Promise.all([obtenerCitas(), obtenerPacientesActivos()])
      .then(([citasRes, pacRes]) => {
        const citas = Array.isArray(citasRes.data) ? citasRes.data : citasRes.data?.data ?? [];
        const pacs  = Array.isArray(pacRes.data)   ? pacRes.data   : pacRes.data?.data  ?? [];
        setStats({
          total:       citas.length,
          programadas: citas.filter(c => c.estado === 1).length,
          atendidas:   citas.filter(c => c.estado === 4).length,
          canceladas:  citas.filter(c => c.estado === 3).length,
          pacientes:   pacs.length,
        });
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Inicio</h2>
          <p>Bienvenido al sistema de gestión clínica</p>
        </div>
      </div>

      <div className="page-body">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon amber">📅</div>
            <div className="stat-info">
              <div className="stat-label">Total citas</div>
              <div className="stat-value">{stats.total}</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue">⏳</div>
            <div className="stat-info">
              <div className="stat-label">Programadas</div>
              <div className="stat-value">{stats.programadas}</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">✅</div>
            <div className="stat-info">
              <div className="stat-label">Atendidas</div>
              <div className="stat-value">{stats.atendidas}</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon red">❌</div>
            <div className="stat-info">
              <div className="stat-label">Canceladas</div>
              <div className="stat-value">{stats.canceladas}</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon purple">👤</div>
            <div className="stat-info">
              <div className="stat-label">Pacientes</div>
              <div className="stat-value">{stats.pacientes}</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Link to="/citas" className="card"
            style={{ textDecoration: 'none', padding: 24, display: 'flex', gap: 16, alignItems: 'center', cursor: 'pointer', transition: 'box-shadow 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = ''}>
            <div className="stat-icon blue" style={{ width: 52, height: 52, fontSize: '1.4rem' }}>📅</div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--accent-dark)' }}>Citas Médicas</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>Registro, edición y cancelación</div>
            </div>
          </Link>
          <Link to="/historial" className="card"
            style={{ textDecoration: 'none', padding: 24, display: 'flex', gap: 16, alignItems: 'center', cursor: 'pointer', transition: 'box-shadow 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = ''}>
            <div className="stat-icon green" style={{ width: 52, height: 52, fontSize: '1.4rem' }}>🩺</div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--accent-dark)' }}>Historial Clínico</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>Evoluciones por paciente</div>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
};

export default HomePage;
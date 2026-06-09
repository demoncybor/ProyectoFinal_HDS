import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import HomePage     from './pages/HomePage';
import CitasPage    from './pages/CitasPage';
import HistorialPage from './pages/HistorialPage';

const IconHome = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const IconCalendar = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const IconClipboard = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
    <line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>
  </svg>
);

const Sidebar = () => (
  <aside className="sidebar">
    <div className="sidebar-brand">
      <div className="brand-icon">🏥</div>
      <h1>Sistema de Gestion</h1>
    </div>

    <nav className="sidebar-nav">
      <div className="nav-section-label">General</div>
      <NavLink to="/" end className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
        <IconHome /> Inicio
      </NavLink>

      <div className="nav-section-label" style={{ marginTop: 12 }}>Modulos</div>
      <NavLink to="/citas" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
        <IconCalendar /> Citas medicas
      </NavLink>
      <NavLink to="/historial" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
        <IconClipboard /> Historial clinico
      </NavLink>
    </nav>
  </aside>
);

const Shell = () => (
  <div className="app-shell">
    <Sidebar />
    <main className="main-content">
      <Routes>
        <Route path="/"          element={<HomePage />} />
        <Route path="/citas"     element={<CitasPage />} />
        <Route path="/historial" element={<HistorialPage />} />
        <Route path="*"          element={<div style={{ padding: 40, textAlign: 'center' }}><h2>Pagina no encontrada</h2></div>} />
      </Routes>
    </main>
  </div>
);

const App = () => (
  <BrowserRouter>
    <Shell />
  </BrowserRouter>
);

export default App;

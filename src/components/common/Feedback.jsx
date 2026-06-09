// ── LoadingSpinner ────────────────────────────────────────────────
export const LoadingSpinner = ({ message = 'Cargando...' }) => (
  <div className="spinner-wrap">
    <div className="spinner" />
    <span>{message}</span>
  </div>
);

// ── InlineSpinner (para botones) ─────────────────────────────────
export const InlineSpinner = () => (
  <span className="spinner spinner-sm" style={{ display: 'inline-block' }} />
);

// ── ErrorAlert ───────────────────────────────────────────────────
export const ErrorAlert = ({ message, onDismiss }) => {
  if (!message) return null;
  return (
    <div className="alert alert-error" role="alert">
      <span>⚠</span>
      <span style={{ flex: 1 }}>{message}</span>
      {onDismiss && (
        <button onClick={onDismiss} style={{ background:'none',border:'none',cursor:'pointer',color:'inherit',fontWeight:700 }}>×</button>
      )}
    </div>
  );
};

// ── SuccessAlert ─────────────────────────────────────────────────
export const SuccessAlert = ({ message, onDismiss }) => {
  if (!message) return null;
  return (
    <div className="alert alert-success" role="status">
      <span>✓</span>
      <span style={{ flex: 1 }}>{message}</span>
      {onDismiss && (
        <button onClick={onDismiss} style={{ background:'none',border:'none',cursor:'pointer',color:'inherit',fontWeight:700 }}>×</button>
      )}
    </div>
  );
};

// ── EmptyState ───────────────────────────────────────────────────
export const EmptyState = ({ icon = '📋', title = 'Sin resultados', description = 'No hay datos para mostrar', action }) => (
  <div className="empty-state">
    <div className="empty-icon">{icon}</div>
    <h4>{title}</h4>
    <p>{description}</p>
    {action && <div style={{ marginTop: 16 }}>{action}</div>}
  </div>
);

import Modal from './Modal';
import { InlineSpinner } from './Feedback';

const ConfirmDialog = ({ open, onClose, onConfirm, title, message, confirmLabel = 'Confirmar', loading = false, variant = 'danger' }) => (
  <Modal open={open} onClose={onClose} title={title} size="sm"
    footer={
      <>
        <button className="btn btn-secondary" onClick={onClose} disabled={loading}>Cancelar</button>
        <button className={`btn btn-${variant}`} onClick={onConfirm} disabled={loading}>
          {loading ? <InlineSpinner /> : confirmLabel}
        </button>
      </>
    }
  >
    <div style={{ textAlign: 'center', padding: '8px 0' }}>
      <div className={`confirm-icon ${variant}`}>
        {variant === 'danger' ? '🗑️' : '⚠️'}
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{message}</p>
    </div>
  </Modal>
);

export default ConfirmDialog;

import { AlertTriangle, Trash2, X } from 'lucide-react';

export default function ConfirmModal({ isOpen, paciente, onConfirm, onCancel }) {
  if (!isOpen || !paciente) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon-circle">
          <AlertTriangle size={26} />
        </div>
        <h3>¿Eliminar ficha de paciente?</h3>
        <p>
          Estás a punto de eliminar a{' '}
          <strong>
            {paciente.nombre} {paciente.apellido}
          </strong>{' '}
          (RUT: <code>{paciente.rut}</code>). Esta acción no se puede deshacer.
        </p>
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            <X size={16} /> Cancelar
          </button>
          <button type="button" className="btn btn-danger-solid" onClick={onConfirm}>
            <Trash2 size={16} /> Sí, eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

import { Users, Pencil, Trash2 } from 'lucide-react';

export default function PacienteList({ pacientes, onEditar, onSolicitarEliminar }) {
  return (
    <div className="card">
      <h2 className="card-title">
        <Users size={22} color="#0284c7" /> Nómina de Pacientes ({pacientes.length})
      </h2>

      {pacientes.length === 0 ? (
        <div className="empty-state">No hay pacientes registrados aún en el sistema.</div>
      ) : (
        <div className="table-responsive">
          <table className="responsive-table">
            <thead>
              <tr>
                <th>RUT</th>
                <th>Nombre Completo</th>
                <th>Dirección</th>
                <th>Teléfono</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pacientes.map((p) => (
                <tr key={p.id || p.rut}>
                  <td data-label="RUT">
                    <span className="badge-rut">{p.rut}</span>
                  </td>
                  <td data-label="Paciente">
                    {`${p.nombre} ${p.apellido} ${p.apellido_materno}`}
                  </td>
                  <td data-label="Dirección">{p.direccion}</td>
                  <td data-label="Teléfono">{p.telefono || 'Sin registro'}</td>
                  <td data-label="Acciones">
                    <div className="table-actions">
                      <button
                        className="btn btn-sm btn-edit"
                        onClick={() => onEditar(p)}
                        title="Editar paciente"
                      >
                        <Pencil size={14} /> Editar
                      </button>
                      <button
                        className="btn btn-sm btn-delete"
                        onClick={() => onSolicitarEliminar(p)}
                        title="Eliminar paciente"
                      >
                        <Trash2 size={14} /> Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

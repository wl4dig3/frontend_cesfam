export default function PacienteList({ pacientes, onEditar, onEliminar }) {
  return (
    <div className="card">
      <h2>Nómina de Pacientes ({pacientes.length})</h2>
      {pacientes.length === 0 ? (
        <div className="empty-state">No hay pacientes registrados aún.</div>
      ) : (
        <div className="table-responsive">
          <table>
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
                  <td>
                    <span className="badge-rut">{p.rut}</span>
                  </td>
                  <td>{`${p.nombre} ${p.apellido} ${p.apellido_materno}`}</td>
                  <td>{p.direccion}</td>
                  <td>{p.telefono || 'Sin registro'}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-edit"
                      onClick={() => onEditar(p)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-sm btn-delete"
                      onClick={() => onEliminar(p.id)}
                    >
                      Eliminar
                    </button>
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

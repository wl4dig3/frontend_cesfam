import { useState, useEffect } from 'react';
import { UserPlus, UserCheck, Save, X, AlertCircle } from 'lucide-react';

const estadoInicial = {
  rut: '',
  nombre: '',
  apellido: '',
  apellido_materno: '',
  direccion: '',
  telefono: ''
};

function esRutValido(rut) {
  if (!/^\d{7,8}-[0-9kK]$/.test(rut)) return false;
  const [numStr, dv] = rut.toUpperCase().split('-');
  let num = parseInt(numStr, 10);
  let m = 0, s = 1;
  for (; num; num = Math.floor(num / 10)) {
    s = (s + (num % 10) * (9 - (m++ % 6))) % 11;
  }
  const dvChar = s ? String.fromCharCode(s + 47) : 'K';
  return dv === dvChar;
}

export default function PacienteForm({ onGuardar, pacienteEditando, onCancelarEdicion }) {
  const [formData, setFormData] = useState(estadoInicial);
  const [errorLocal, setErrorLocal] = useState('');

  useEffect(() => {
    setErrorLocal('');
    if (pacienteEditando) {
      setFormData({
        ...pacienteEditando,
        telefono: pacienteEditando.telefono || ''
      });
    } else {
      setFormData(estadoInicial);
    }
  }, [pacienteEditando]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorLocal('');

    const rutLimpio = formData.rut.trim().toUpperCase();
    if (!pacienteEditando && !esRutValido(rutLimpio)) {
      setErrorLocal('El RUT ingresado no es válido (ej: 12345678-9).');
      return;
    }

    if (formData.telefono.trim() && !/^(\+?56)?9\d{8}$/.test(formData.telefono.trim())) {
      setErrorLocal('El teléfono debe tener formato chileno válido (ej: +56912345678).');
      return;
    }

    const exito = await onGuardar({ ...formData, rut: rutLimpio });
    if (exito) {
      setFormData(estadoInicial);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">
        {pacienteEditando ? (
          <>
            <UserCheck size={22} color="#0284c7" /> Editar Ficha de Paciente
          </>
        ) : (
          <>
            <UserPlus size={22} color="#0284c7" /> Registrar Nuevo Paciente
          </>
        )}
      </h2>

      {errorLocal && (
        <div className="alert-banner alert-error">
          <AlertCircle size={18} />
          <span>{errorLocal}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="rut">RUT *</label>
            <input
              type="text"
              id="rut"
              name="rut"
              placeholder="Ej: 12345678-9"
              maxLength={10}
              value={formData.rut}
              onChange={handleChange}
              disabled={!!pacienteEditando}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="nombre">Nombre *</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              placeholder="Ej: Juan"
              maxLength={50}
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="apellido">Apellido Paterno *</label>
            <input
              type="text"
              id="apellido"
              name="apellido"
              placeholder="Ej: Pérez"
              maxLength={50}
              value={formData.apellido}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="apellido_materno">Apellido Materno *</label>
            <input
              type="text"
              id="apellido_materno"
              name="apellido_materno"
              placeholder="Ej: Soto"
              maxLength={50}
              value={formData.apellido_materno}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="telefono">Teléfono</label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              placeholder="Ej: +56912345678"
              maxLength={12}
              value={formData.telefono}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label htmlFor="direccion">Dirección *</label>
            <input
              type="text"
              id="direccion"
              name="direccion"
              placeholder="Ej: Av. Gran Avenida 8500, La Cisterna"
              maxLength={100}
              value={formData.direccion}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-actions">
          {pacienteEditando && (
            <button type="button" className="btn btn-secondary" onClick={onCancelarEdicion}>
              <X size={17} /> Cancelar
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            <Save size={17} />
            {pacienteEditando ? 'Actualizar Paciente' : 'Guardar Paciente'}
          </button>
        </div>
      </form>
    </div>
  );
}

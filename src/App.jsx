import { useState, useEffect } from 'react';
import PacienteForm from './components/PacienteForm';
import PacienteList from './components/PacienteList';
import {
  obtenerPacientes,
  crearPaciente,
  actualizarPaciente,
  eliminarPaciente
} from './services/pacienteService';
import './App.css';

export default function App() {
  const [pacientes, setPacientes] = useState([]);
  const [pacienteEditando, setPacienteEditando] = useState(null);
  const [mensajeSistema, setMensajeSistema] = useState({ texto: '', tipo: '' });

  const cargarPacientes = async () => {
    try {
      const datos = await obtenerPacientes();
      setPacientes(datos);
    } catch (error) {
      mostrarNotificacion(error.message, 'error');
    }
  };

  useEffect(() => {
    cargarPacientes();
  }, []);

  const mostrarNotificacion = (texto, tipo) => {
    setMensajeSistema({ texto, tipo });
    setTimeout(() => setMensajeSistema({ texto: '', tipo: '' }), 4000);
  };

  const guardarPaciente = async (pacienteData) => {
    try {
      if (pacienteEditando) {
        await actualizarPaciente(pacienteEditando.id, pacienteData);
        mostrarNotificacion('Paciente actualizado correctamente.', 'exito');
        setPacienteEditando(null);
      } else {
        await crearPaciente(pacienteData);
        mostrarNotificacion('Paciente registrado en PostgreSQL.', 'exito');
      }
      await cargarPacientes();
      return true;
    } catch (error) {
      mostrarNotificacion(error.message, 'error');
      return false;
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este paciente permanentemente?')) {
      try {
        await eliminarPaciente(id);
        mostrarNotificacion('Paciente eliminado.', 'exito');
        await cargarPacientes();
      } catch (error) {
        mostrarNotificacion(error.message, 'error');
      }
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Gestión de Pacientes - CESFAM</h1>
        <p>Sistema de registro y control clínico</p>
      </header>

      {mensajeSistema.texto && (
        <div
          style={{
            padding: '0.85rem 1.2rem',
            borderRadius: '8px',
            marginBottom: '1.5rem',
            fontWeight: 500,
            backgroundColor: mensajeSistema.tipo === 'error' ? '#fee2e2' : '#dcfce7',
            color: mensajeSistema.tipo === 'error' ? '#991b1b' : '#166534',
            border: `1px solid ${mensajeSistema.tipo === 'error' ? '#fecaca' : '#bbf7d0'}`
          }}
        >
          {mensajeSistema.texto}
        </div>
      )}

      <PacienteForm
        onGuardar={guardarPaciente}
        pacienteEditando={pacienteEditando}
        onCancelarEdicion={() => setPacienteEditando(null)}
      />

      <PacienteList
        pacientes={pacientes}
        onEditar={(paciente) => setPacienteEditando(paciente)}
        onEliminar={handleEliminar}
      />
    </div>
  );
}

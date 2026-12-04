import { useState, useEffect } from 'react';
import { HeartPulse, UserPlus, ClipboardList, CheckCircle2, AlertCircle } from 'lucide-react';
import PacienteForm from './components/PacienteForm';
import PacienteList from './components/PacienteList';
import ConfirmModal from './components/ConfirmModal';
import {
  obtenerPacientes,
  crearPaciente,
  actualizarPaciente,
  eliminarPaciente
} from './services/pacienteService';
import './App.css';

export default function App() {
  const [vistaActiva, setVistaActiva] = useState('registro'); // 'registro' | 'nomina'
  const [pacientes, setPacientes] = useState([]);
  const [pacienteEditando, setPacienteEditando] = useState(null);
  const [pacienteAEliminar, setPacienteAEliminar] = useState(null);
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
        await cargarPacientes();
        setVistaActiva('nomina'); // Regresa suavemente a la nómina tras editar
      } else {
        await crearPaciente(pacienteData);
        mostrarNotificacion('Paciente registrado en la base de datos.', 'exito');
        await cargarPacientes();
      }
      return true;
    } catch (error) {
      mostrarNotificacion(error.message, 'error');
      return false;
    }
  };

  const iniciarEdicion = (paciente) => {
    setPacienteEditando(paciente);
    setVistaActiva('registro'); // Cambia automáticamente al formulario para editar
  };

  const cancelarEdicion = () => {
    setPacienteEditando(null);
  };

  const confirmarEliminacion = async () => {
    if (!pacienteAEliminar) return;
    try {
      await eliminarPaciente(pacienteAEliminar.id);
      mostrarNotificacion('Paciente eliminado del registro.', 'exito');
      setPacienteAEliminar(null);
      await cargarPacientes();
    } catch (error) {
      mostrarNotificacion(error.message, 'error');
      setPacienteAEliminar(null);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <div className="header-badge">
          <HeartPulse size={16} /> Red de Atención Primaria
        </div>
        <h1>Gestión de Pacientes - CESFAM</h1>
        <p>Sistema de registro y control clínico</p>
      </header>

      {/* Menú Centrado Flotante */}
      <div className="nav-wrapper">
        <nav className="nav-centered" aria-label="Navegación principal">
          <button
            className={`nav-btn ${vistaActiva === 'registro' ? 'active' : ''}`}
            onClick={() => {
              setVistaActiva('registro');
              if (pacienteEditando) setPacienteEditando(null);
            }}
          >
            <UserPlus size={18} />
            {pacienteEditando ? 'Editando Paciente' : 'Registrar Paciente'}
          </button>

          <button
            className={`nav-btn ${vistaActiva === 'nomina' ? 'active' : ''}`}
            onClick={() => setVistaActiva('nomina')}
          >
            <ClipboardList size={18} />
            Nómina de Pacientes
            <span className="nav-count">{pacientes.length}</span>
          </button>
        </nav>
      </div>

      {/* Notificaciones del sistema */}
      {mensajeSistema.texto && (
        <div className={`alert-banner ${mensajeSistema.tipo === 'error' ? 'alert-error' : 'alert-exito'}`}>
          {mensajeSistema.tipo === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{mensajeSistema.texto}</span>
        </div>
      )}

      {/* Vistas con transición suave */}
      <main key={vistaActiva} className="view-transition">
        {vistaActiva === 'registro' ? (
          <PacienteForm
            onGuardar={guardarPaciente}
            pacienteEditando={pacienteEditando}
            onCancelarEdicion={cancelarEdicion}
          />
        ) : (
          <PacienteList
            pacientes={pacientes}
            onEditar={iniciarEdicion}
            onSolicitarEliminar={(paciente) => setPacienteAEliminar(paciente)}
          />
        )}
      </main>

      {/* Modal de confirmación de eliminación */}
      <ConfirmModal
        isOpen={!!pacienteAEliminar}
        paciente={pacienteAEliminar}
        onConfirm={confirmarEliminacion}
        onCancel={() => setPacienteAEliminar(null)}
      />
    </div>
  );
}

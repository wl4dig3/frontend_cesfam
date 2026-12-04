import { useState } from 'react';
import PacienteForm from './components/PacienteForm';
import PacienteList from './components/PacienteList';
import './App.css';

export default function App() {
  // Datos iniciales simulando el registro de prueba de tu PostgreSQL
  const [pacientes, setPacientes] = useState([
    {
      id: 1,
      rut: '12345678-9',
      nombre: 'Juan',
      apellido: 'Pérez',
      apellido_materno: 'Soto',
      direccion: 'Av. Gran Avenida 8500, La Cisterna',
      telefono: '+56912345678'
    }
  ]);

  const [pacienteEditando, setPacienteEditando] = useState(null);

  const guardarPaciente = (pacienteData) => {
    if (pacienteEditando) {
      setPacientes(
        pacientes.map((p) => (p.id === pacienteEditando.id ? { ...pacienteData, id: p.id } : p))
      );
      setPacienteEditando(null);
    } else {
      const existeRut = pacientes.some((p) => p.rut === pacienteData.rut);
      if (existeRut) {
        alert('Error: Ya existe un paciente registrado con ese RUT.');
        return;
      }
      const nuevoPaciente = { ...pacienteData, id: Date.now() };
      setPacientes([...pacientes, nuevoPaciente]);
    }
  };

  const eliminarPaciente = (id) => {
    if (window.confirm('¿Estás seguro de eliminar este paciente?')) {
      setPacientes(pacientes.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Gestión de Pacientes - CESFAM</h1>
        <p>Sistema de registro y control clínico</p>
      </header>

      <PacienteForm
        onGuardar={guardarPaciente}
        pacienteEditando={pacienteEditando}
        onCancelarEdicion={() => setPacienteEditando(null)}
      />

      <PacienteList
        pacientes={pacientes}
        onEditar={(paciente) => setPacienteEditando(paciente)}
        onEliminar={eliminarPaciente}
      />
    </div>
  );
}

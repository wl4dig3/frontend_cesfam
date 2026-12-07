const API_URL = import.meta.env.PROD
  ? 'https://api-crud-cesfam.onrender.com/api/pacientes'
  : 'http://localhost:8080/api/pacientes';


async function manejarRespuesta(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Ocurrió un error inesperado en el servidor.');
  }
  return data;
}

export const obtenerPacientes = async () => {
  const res = await fetch(API_URL);
  return manejarRespuesta(res);
};

export const crearPaciente = async (paciente) => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(paciente),
  });
  return manejarRespuesta(res);
};

export const actualizarPaciente = async (id, paciente) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(paciente),
  });
  return manejarRespuesta(res);
};

export const eliminarPaciente = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  return manejarRespuesta(res);
};

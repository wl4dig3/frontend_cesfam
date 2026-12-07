# Gestión de Pacientes - CESFAM

Aplicación web desarrollada con React y Vite para registrar, consultar, editar y eliminar pacientes de un CESFAM. Los datos se envían al backend REST y se mantienen en la base de datos administrada por ese servicio.

## ¿Cómo funciona el proyecto?

El flujo general de la aplicación es el siguiente:

1. `main.jsx` inicia React y monta `App.jsx` en la página.
2. `App.jsx` mantiene el estado de la vista activa, la lista de pacientes y las operaciones de edición o eliminación.
3. Cuando la aplicación se abre, solicita al backend la nómina completa de pacientes.
4. El usuario puede registrar un paciente o cambiar a la nómina mediante el menú superior.
5. `PacienteForm.jsx` valida los datos antes de enviarlos.
6. `pacienteService.js` realiza las llamadas HTTP al backend.
7. Las respuestas exitosas actualizan la interfaz; los errores se muestran como notificaciones.

## Tecnologías utilizadas

- React 19
- Vite 8
- JavaScript
- CSS
- Lucide React para los iconos
- Fetch API para consumir el backend REST

## Requisitos previos

Antes de iniciar el frontend, necesitarás:

- Node.js 20 o superior
- npm
- Un backend activo en `http://localhost:8080`
- La API de pacientes disponible en `http://localhost:8080/api/pacientes`

## Instalación

Desde la carpeta raíz del proyecto:

```bash
npm install
```

Esto instala React, Vite, Lucide React y las herramientas de desarrollo declaradas en `package.json`.

## Ejecutar el proyecto

Inicia primero el backend en el puerto `8080` y después ejecuta:

```bash
npm run dev
```

Vite mostrará una dirección local, normalmente `http://localhost:5173`. Abre esa dirección en el navegador.

> El frontend consulta directamente `http://localhost:8080/api/pacientes`; si el backend usa otro puerto o dominio, cambia `API_URL` en `src/services/pacienteService.js`.

## Uso de la aplicación

### Registrar un paciente

1. Selecciona **Registrar Paciente** en el menú.
2. Completa los campos obligatorios: RUT, nombre, apellido paterno, apellido materno y dirección.
3. Opcionalmente, agrega un teléfono en formato chileno.
4. Presiona **Guardar Paciente**.

La interfaz valida el RUT y el teléfono antes de enviar la solicitud `POST`. Si el registro se completa, la lista se recarga automáticamente y aparece una notificación de éxito.

### Consultar la nómina

Selecciona **Nómina de Pacientes**. La aplicación muestra el RUT, nombre completo, dirección, teléfono y acciones disponibles para cada paciente.

### Editar un paciente

1. En la nómina, presiona **Editar** en el paciente correspondiente.
2. Se abrirá el formulario con los datos cargados.
3. Modifica los campos necesarios y presiona **Actualizar Paciente**.

El RUT no se puede editar una vez creada la ficha. La actualización utiliza una solicitud `PUT` con el identificador del paciente.

### Eliminar un paciente

1. Presiona **Eliminar** en la fila correspondiente.
2. Confirma la acción en la ventana emergente.
3. Al confirmar, la aplicación envía una solicitud `DELETE` y vuelve a cargar la nómina.

## Comunicación con el backend

El archivo `src/services/pacienteService.js` contiene todas las operaciones REST:

| Operación | Método | URL |
|---|---|---|
| Obtener pacientes | `GET` | `/api/pacientes` |
| Crear paciente | `POST` | `/api/pacientes` |
| Actualizar paciente | `PUT` | `/api/pacientes/{id}` |
| Eliminar paciente | `DELETE` | `/api/pacientes/{id}` |

Para crear o actualizar un paciente se envía un cuerpo JSON con los campos:

```json
{
  "rut": "12345678-9",
  "nombre": "Juan",
  "apellido": "Pérez",
  "apellido_materno": "Soto",
  "direccion": "Av. Gran Avenida 8500, La Cisterna",
  "telefono": "+56912345678"
}
```

## Validaciones del formulario

- RUT: formato `12345678-9` y dígito verificador válido.
- Nombre, apellido paterno, apellido materno y dirección: obligatorios.
- Teléfono: opcional; acepta formatos como `+56912345678` o `56912345678`.
- RUT: no puede modificarse al editar una ficha.

## Comandos disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Genera la versión de producción en dist/
npm run lint     # Ejecuta ESLint
npm run preview  # Previsualiza la compilación de producción
```

## Estructura principal

```text
src/
├── App.jsx                 # Estado general y navegación de vistas
├── main.jsx                # Punto de entrada de React
├── App.css                 # Estilos principales
├── index.css               # Estilos globales
├── components/
│   ├── PacienteForm.jsx    # Formulario y validaciones
│   ├── PacienteList.jsx    # Tabla de pacientes
│   └── ConfirmModal.jsx    # Confirmación de eliminación
└── services/
    └── pacienteService.js  # Operaciones GET, POST, PUT y DELETE
```

## Producción

Para generar el frontend listo para desplegar:

```bash
npm run build
```

Los archivos se crean en la carpeta `dist/`. También puedes revisar el resultado localmente con:

```bash
npm run preview
```

## Solución de problemas

- **La nómina no carga**: confirma que el backend esté ejecutándose en el puerto `8080` y que permita solicitudes desde el frontend.
- **Error al registrar o actualizar**: verifica el RUT, los campos obligatorios y el formato del teléfono.
- **El puerto 5173 está ocupado**: Vite asignará automáticamente otro puerto disponible.
- **Cambios en la API**: actualiza `API_URL` en `src/services/pacienteService.js`. 

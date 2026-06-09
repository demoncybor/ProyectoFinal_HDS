# ClinicaApp — Frontend React

Sistema Frontend para Gestión Clínica (Proyecto Final ECE FIAD).  
Consume los endpoints REST del backend ASP.NET Core (.NET 9).

## Tecnologías
- **React 18** + React Router 6
- **Axios** — cliente HTTP
- **DM Serif Display / DM Sans** — tipografía
- CSS puro con variables (sin dependencia de framework UI)

## Instalación rápida

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar la URL del backend
cp .env.example .env
# Editar .env y ajustar REACT_APP_API_URL al puerto de tu API

# 3. Iniciar en modo desarrollo
npm start
```

La app se abrirá en http://localhost:3000

## Endpoints consumidos

| Módulo | Método | Endpoint |
|--------|--------|----------|
| Citas | GET | `/api/citas` |
| Citas | GET | `/api/citas/{id}` |
| Citas | POST | `/api/citas` |
| Citas | PUT | `/api/citas/{id}` |
| Citas | DELETE | `/api/citas/{id}` |
| Historial | GET | `/api/historial/paciente/{pacienteId}` |
| Evoluciones | POST | `/api/evoluciones` |
| Pacientes | GET | `/api/pacientes/activos` |
| Doctores | GET | `/api/doctores` |

## Estructura del proyecto

```
src/
├── api/                  # Servicios HTTP por recurso
│   ├── axiosInstance.js  # Instancia Axios + interceptores
│   ├── citasApi.js
│   ├── evolucionesApi.js
│   ├── pacientesApi.js
│   └── doctoresApi.js
├── components/
│   ├── common/           # Modal, ConfirmDialog, Feedback (Spinner/Alert)
│   ├── citas/            # FormularioCita, ListaCitas
│   └── historial/        # ListaEvoluciones, NuevaEvolucion
├── hooks/
│   ├── useCitas.js
│   └── useEvoluciones.js
├── pages/
│   ├── HomePage.jsx
│   ├── CitasPage.jsx
│   └── HistorialPage.jsx
├── utils/
│   └── validaciones.js   # Validaciones C1–H6 del enunciado
├── App.jsx               # Routing + Sidebar
└── index.css             # Design system completo con CSS variables
```

## Requerimientos implementados

### Módulo Citas
- ✅ C1 — Formulario con paciente (select), fecha/hora, motivo, médico, estado
- ✅ C2 — Listado con filtros por fecha, paciente y estado
- ✅ C3 — Edición de cita
- ✅ C4 — Cancelación con confirmación
- ✅ C5 — Detección de cita duplicada (manejo de error 409)
- ✅ C6 — Indicador de carga en todas las operaciones

### Módulo Historial Clínico
- ✅ H1 — Consulta de historial por paciente seleccionado
- ✅ H2 — Muestra fecha, diagnóstico, tratamiento y notas
- ✅ H3 — Ordenado por fecha descendente
- ✅ H4 — Formulario para agregar nueva evolución
- ✅ H5 — Indicador de carga
- ✅ H6 — Validación: fecha de evolución no puede ser futura

## CORS en el backend

Asegúrate de tener CORS habilitado en `Program.cs`:

```csharp
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.WithOrigins("http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

app.UseCors();
```

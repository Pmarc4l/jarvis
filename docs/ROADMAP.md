# Roadmap de J.A.R.V.I.S.

La Fase 0 recuperó el estado del repositorio y la propuesta inicial. Foundation Core llevará esa propuesta a un recorrido verificable en incrementos pequeños. Cada incremento cerrará con una actualización de `PROJECT_STATUS.md`, una explicación de cómo funciona y los resultados de las pruebas ejecutadas.

| Incremento de Foundation Core | Entrega y comprobación |
|---|---|
| 1. Documentación | Visión, arquitectura, seguridad, roadmap y líneas de investigación enlazadas desde el repositorio. OmniRoute evaluado mediante fuentes primarias. |
| 2. Núcleo | Validar el entorno disponible y crear la estructura modular. Probar proyectos, workspaces y permisos, incluida la lectura global explícita. Definir los primeros contratos de inferencia. |
| 3. Memoria | Crear migración SQLite y búsqueda FTS5. Probar reapertura de la base, búsquedas, aislamiento por ámbito e ID, concurrencia y auditoría con datos sintéticos. |
| 4. MCP con Codex | Comprobar el SDK oficial y conectar el adaptador por `stdio`. Guardar una decisión desde Codex y recuperarla en otra sesión. Repetir las consultas desde un segundo workspace y registrar los resultados por sistema operativo. |
| 5. Prueba de inferencia | Probar el contrato independiente con un proveedor simulado sin red. Conservar Foundation Core operativo con coste adicional de 0 €. |

Después del recorrido de Codex, se validará Claude Code mediante el mismo MCP. Los siguientes casos de uso son la continuidad de tareas, la memoria entre dispositivos y Local Bridge, las herramientas y skills con permisos, y la orquestación multiagente. El Command Center y el Live Agent Map dependerán de eventos del orquestador. Mentor y la asistencia proactiva se incorporarán conforme existan casos de uso verificables y controles de supervisión.

JARVIS LLM Lab seguirá una línea paralela y podrá experimentar en CPU con datos sintéticos. OmniRoute queda como candidato opcional para una prueba posterior con un proveedor autorizado a 0 €. [LLM Lab](LLM_RESEARCH.md) · [Evaluación de OmniRoute](OMNIROUTE.md)

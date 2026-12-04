# Visión de J.A.R.V.I.S.

JARVIS es una infraestructura personal de IA que conserva decisiones y contexto bajo una identidad común, con acceso controlado desde agentes, clientes y dispositivos. El primer resultado tangible será recuperar en una sesión nueva de Codex una decisión guardada en el mismo equipo.

| Componente | Objetivo |
|---|---|
| Orquestador multiagente | Delegar tareas a agentes especializados y registrar su ejecución. |
| Memoria persistente compartida | Compartir contexto autorizado entre agentes y sesiones. Extenderlo a dispositivos autenticados cuando exista un mecanismo de sincronización autorizado. |
| Integración mediante MCP | Ofrecer las mismas herramientas de JARVIS a Codex, Claude Code y otros clientes compatibles. |
| Workspaces independientes | Mantener proyectos y datos aislados. Habilitar de forma explícita el acceso a la memoria global. |
| Herramientas, skills y permisos | Dar a cada agente capacidades acordes con su tarea y comprobar los permisos al ejecutarlas. |
| JARVIS Mentor | Explicar componentes y decisiones usando el contexto autorizado del proyecto. |
| Command Center y Live Agent Map | Mostrar agentes animados, tareas y actividad a partir de eventos del orquestador. |
| Asistente personal proactivo | Detectar tareas y sugerir acciones. Aplicar supervisión a las operaciones sensibles. |
| JARVIS LLM Lab | Construir y entrenar modelos propios desde pesos aleatorios con experimentos reproducibles. |
| OmniRoute | Investigar un gateway opcional para usar modelos de varios proveedores mediante interfaces autorizadas y con un coste adicional de 0 €. |

El desarrollo empieza en un MacBook Pro Intel de 2015 con 8 GB de RAM. Cada incremento debe funcionar bajo demanda con un coste adicional de 0 €, conservar la modularidad y poder verificarse en macOS, Windows y Linux. El roadmap indica qué se probará en cada paso. [Roadmap](ROADMAP.md) · [JARVIS LLM Lab](LLM_RESEARCH.md) · [Evaluación de OmniRoute](OMNIROUTE.md)

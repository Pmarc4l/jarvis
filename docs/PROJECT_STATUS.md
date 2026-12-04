# Estado de J.A.R.V.I.S.

## Fase 0 — Recuperación y verificación

El clon recuperado tiene `main` y su referencia local `origin/main` en `fa23181` (`Prepara el repositorio de J.A.R.V.I.S.`). Ese commit contiene `README.md`, `AGENTS.md`, `.gitignore` y `.gitattributes`. El árbol de trabajo estaba limpio al iniciar la revisión. El acceso directo a GitHub desde el entorno de ejecución de Codex falló al resolver `github.com` y `api.github.com`. La referencia local refleja el estado recibido en el clon.

El clon recuperado contenía las reglas de trabajo, la higiene inicial de Git y una propuesta multiplataforma. Al iniciar Foundation Core estaban pendientes la documentación de visión y arquitectura, el código de aplicación, los manifiestos de dependencias, las migraciones y las pruebas.

La documentación preparada en Windows podría estar en commits locales, cambios sin commit o archivos sin seguimiento. Para recuperarla, comparar `C:\Users\ifoa\JARVIS` con `fa23181` e integrar únicamente lo que falte. El historial de conversación de los clientes queda fuera de esta comprobación.

## Decisiones recuperadas y prioridades

- El README propone TypeScript y Node.js, con separación entre núcleo, permisos, SQLite y un adaptador MCP por `stdio`. GitHub conserva el código y la documentación. La base personal queda en el equipo, fuera del repositorio. Mantener el desarrollo inicial compatible con Windows, macOS y Linux y con un presupuesto adicional de 0 €.
- El MVP necesita proyectos y workspaces dinámicos, memoria local persistente, lectura global explícitamente autorizada, control de acceso en el servidor y auditoría básica. Los resultados de memoria son datos. La identidad compartida y la política de acceso pertenecen a JARVIS.
- La continuidad inicial cubre la recuperación de decisiones en sesiones nuevas del mismo equipo. Los resúmenes estructurados, la continuidad de tareas, la sincronización entre equipos y una eventual importación de historiales autorizada quedan como ampliaciones.
- Después del MVP se incorporarán agentes, orquestación, skills, herramientas y proveedores según sus casos de uso. El Command Center y su Live Agent Map se alimentarán de eventos observables. Mentor, Local Bridge, acceso multidispositivo, asistencia personal y automatización supervisada siguen en el alcance futuro.
- LLM Lab es una línea paralela para aprender y entrenar modelos pequeños desde pesos aleatorios. Los primeros experimentos pueden usar CPU y datos sintéticos. Registrar datos y licencia, semilla, configuración, recursos y resultados cuando existan experimentos reproducibles.

## Comprobaciones de Fase 0

`git fsck --full` y `git diff --check` pasaron al inspeccionar la copia. Una prueba independiente con datos sintéticos confirmó que SQLite FTS5 de Node puede recuperar una fila al reabrir la base, buscar texto sin tilde y filtrar por ámbito. La prueba pertenece al entorno macOS. El comportamiento de la aplicación y la compatibilidad con Windows y Linux quedan por comprobar.

## Foundation Core · Incremento 1 · Documentación

El 4 de diciembre de 2026 se completaron la [visión](VISION.md), la [arquitectura](ARCHITECTURE.md), el [roadmap](ROADMAP.md), los criterios de [seguridad](SECURITY.md), la [primera decisión de arquitectura](adr/0001-foundation-core.md) y la guía de [Claude Code](../CLAUDE.md). El [LLM Lab](LLM_RESEARCH.md) conserva su línea independiente de entrenamiento desde pesos aleatorios.

La [evaluación de OmniRoute](OMNIROUTE.md) examina el fork de ChrisCompton, los planes y condiciones de proveedores, la compatibilidad con los clientes, los riesgos y los requisitos de un adaptador independiente. El gateway queda como opción futura. La integración, el consumo y las cuotas de cuentas concretas quedan pendientes de un piloto autorizado. El incremento se hizo sin instalaciones, llamadas de inferencia ni gasto adicional.

Comprobaciones ejecutadas en macOS. Pasaron `git fsck --full`, `git diff --check` y la comprobación de enlaces internos y espacios finales en los 10 documentos del incremento. Se comprobaron 29 enlaces internos.

## Foundation Core · Incremento 2 · Núcleo

El 4 de diciembre de 2026 se implementaron la configuración local validada, el registro de proyectos y workspaces, la resolución de la raíz física, las sesiones y la política para memoria global, personal y de proyecto. La CLI permite comprobar el contexto desde un directorio autorizado. Se añadieron contratos de inferencia para adaptadores futuros. [Arquitectura](ARCHITECTURE.md) · [Decisión sobre workspaces y permisos](adr/0002-workspaces-y-permisos.md)

Comprobaciones ejecutadas en macOS 14.8.7 Intel con Node 26.13.0 LTS:

- `npm ci --offline --ignore-scripts --no-audit --no-fund` con caché local reinstaló las dependencias de desarrollo del lockfile. El runtime usa las APIs de Node.
- `npm test` pasó 12 de 12 pruebas, incluida la CLI, los directorios anidados y enlazados, y los tres ámbitos de autorización. El ejecutor informó aproximadamente 0,82 segundos.
- `npm run typecheck`, `git diff --check` y `git fsck --full` pasaron.
- Una prueba de capacidad en memoria obtuvo una coincidencia en FTS5 de `node:sqlite` al buscar `decision` sobre «decisión sintética». La persistencia de JARVIS se verificará en el siguiente incremento.

Windows y Linux siguen pendientes de ejecución. El incremento costó 0 € y usó datos sintéticos.

## Próximo incremento · Memoria SQLite

Implementar el almacenamiento de decisiones con migración SQLite y búsqueda FTS5. Conectar las consultas al ámbito autorizado y probar persistencia, aislamiento por búsqueda e ID, escrituras de dos procesos y auditoría con datos sintéticos. El servidor MCP seguirá en su propio incremento según el [roadmap](ROADMAP.md).

El criterio de aceptación del primer recorrido es guardar una decisión sintética desde Codex en un repositorio autorizado y recuperarla en otra sesión nueva. Desde un segundo repositorio, el servidor debe entregar la memoria global autorizada y denegar el acceso a la del primer workspace. Se documentará la instalación reproducible y se comprobará el coste adicional de 0 € con la cuota disponible de Codex.

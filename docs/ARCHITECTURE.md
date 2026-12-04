# Arquitectura de J.A.R.V.I.S.

Foundation Core se ejecuta bajo demanda en TypeScript sobre Node 26 LTS. El recorrido previsto para el MVP añade un proceso MCP por sesión y un archivo SQLite compartido en el equipo. El SDK de MCP se seleccionará al probar el adaptador.

| Módulo | Responsabilidad |
|---|---|
| `src/config` | Cargar y validar el archivo de configuración local indicado al arrancar. |
| `src/core` | Definir los contratos de contexto y alcance. Vincular una sesión a la identidad, el proyecto y el workspace. |
| `src/projects` y `src/workspaces` | Registrar proyectos y workspaces a partir de la configuración. Resolver el workspace activo por la raíz física más cercana. |
| `src/permissions` | Decidir si una sesión puede leer o escribir en un ámbito global, personal o de proyecto. |
| Memoria | Definir un contrato para guardar, buscar y recuperar decisiones. SQLite y FTS5 implementarán ese contrato. |
| Adaptador MCP | Traducir las llamadas del cliente a casos de uso. Usar `stdio` para el protocolo y `stderr` para diagnósticos. |
| `src/providers` | Definir el contrato de inferencia para adaptadores futuros con solicitudes, resultados y errores tipados. |

La CLI recibe una ruta explícita a la configuración y usa el directorio de arranque. El núcleo resuelve la raíz física registrada más cercana y la membresía, y conserva ese contexto durante la sesión. Al añadir memoria, cada caso de uso deberá pedir autorización y transmitir al adaptador el ámbito autorizado. Una solicitud por ID deberá filtrar por ámbito al consultar el almacenamiento, igual que una búsqueda de texto. Las escrituras mantendrán la decisión y el índice en una transacción. [Resolución y política de workspace](adr/0002-workspaces-y-permisos.md)

Las rutas de datos se resolverán mediante las APIs de Node y admitirán una ubicación local configurable por equipo. Git transportará código, documentación y ejemplos sintéticos. La sincronización de memoria entre dispositivos será un caso de uso futuro con autenticación por dispositivo, cifrado en tránsito y control de acceso.

La integración con proveedores de modelos será independiente del servidor MCP y de SQLite. Un adaptador futuro podría enviar una solicitud de inferencia autorizada a OmniRoute por HTTP. El orquestador, cuando exista, seguirá teniendo a su cargo las tareas, las herramientas y los permisos. [Decisión de arquitectura](adr/0001-foundation-core.md) · [Evaluación de OmniRoute](OMNIROUTE.md)

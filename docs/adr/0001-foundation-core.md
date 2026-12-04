# 0001. Base local y modular de Foundation Core

**Estado** — enfoque aprobado. Node 26 LTS se probó en macOS para el núcleo. El SDK de MCP y la ejecución del proyecto en Windows y Linux quedan pendientes. [Decisión del incremento 2](0002-workspaces-y-permisos.md)

El primer objetivo es recuperar una decisión técnica en dos sesiones de Codex con aislamiento por workspace y coste adicional de 0 €. El entorno de referencia es un Mac Intel de 8 GB de RAM y el objetivo de compatibilidad cubre también Windows y Linux.

Usaremos TypeScript sobre Node.js, con núcleo, permisos, memoria y adaptador MCP por `stdio` separados. SQLite y FTS5 son la primera opción para persistencia y búsqueda. La prueba local con `node:sqlite` permite continuar con esa opción. Se verificará la versión objetivo y la concurrencia antes de cerrar la elección del runtime.

JSON simplificaría una maqueta, pero requeriría resolver por separado la concurrencia y la búsqueda indexada. Un paquete SQLite nativo es una alternativa si el runtime objetivo presenta una incompatibilidad. Su disponibilidad de binarios por plataforma y sus requisitos de compilación serían parte de la evaluación.

El primer recorrido funcionará sin proveedor de IA adicional. Un contrato de inferencia independiente permitirá evaluar un proveedor directo, un modelo local o un gateway con pruebas separadas.

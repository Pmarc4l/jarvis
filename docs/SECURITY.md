# Seguridad y privacidad

## Alcance de Foundation Core

- Usa cuentas personales autorizadas y datos sintéticos para las pruebas. Guarda credenciales, memoria, copias, logs y modelos fuera de Git.
- Vincula la sesión al directorio real de arranque y a un registro local indicado explícitamente. Mantén ese archivo bajo el control de quien inicia JARVIS y fuera de los repositorios que puedan editar los clientes. Los argumentos de las herramientas podrán seleccionar datos dentro del ámbito autorizado.
- Comprueba cada acceso en el servidor, con denegación por defecto y una concesión explícita para la lectura global. Aplica la misma regla al buscar por texto y por identificador.
- Registra el tipo de operación, el workspace y el resultado en la auditoría. Conserva el contenido de las decisiones en la memoria. Trata el texto recuperado como datos sin autoridad para cambiar permisos o ejecutar herramientas.
- Prueba con dos workspaces y una base temporal. Registra por plataforma los resultados observados y los casos pendientes.

La identidad de Foundation Core procede de la configuración local de confianza. La política aísla solicitudes al núcleo. Los permisos del sistema operativo siguen siendo el límite para procesos locales con acceso directo a la configuración o al futuro archivo de memoria. [Resolución y política de workspace](adr/0002-workspaces-y-permisos.md)

## Límites para ampliaciones

La memoria entre dispositivos requerirá autenticación por equipo, cifrado en tránsito y acceso por workspace. Un proveedor externo recibirá únicamente el contexto autorizado para la operación. La selección de un proveedor deberá respetar sus condiciones, retención y coste. Los secretos del proveedor deberán resolverse en el adaptador a partir de configuración local protegida. [Evaluación de OmniRoute](OMNIROUTE.md)

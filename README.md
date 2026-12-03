# J.A.R.V.I.S.

Infraestructura personal de IA con identidad compartida, memoria persistente y clientes intercambiables. El primer objetivo funcional será guardar y recuperar una decisión técnica desde sesiones distintas de Codex, con acceso controlado por workspace.

El proyecto está en preparación del repositorio. La arquitectura descrita aquí es la propuesta para el MVP.

## Clonar en Windows, macOS o Linux

Necesitas Git y acceso a la cuenta personal que aloja el repositorio privado. Una vez publicado, copia la URL HTTPS desde GitHub y sustituye `TU_USUARIO` por el propietario real. Los mismos comandos funcionan en PowerShell y en shells habituales de macOS y Linux.

```sh
git --version
git clone https://github.com/TU_USUARIO/jarvis.git
cd jarvis
git status --short --branch
```

Git puede usar un gestor de credenciales para iniciar sesión. GitHub CLI es opcional. Si lo tienes instalado, comprueba la cuenta activa con `gh auth status --hostname github.com`. Para iniciar sesión, usa `gh auth login --hostname github.com --web` y autoriza la cuenta personal en el navegador. También puedes clonar por SSH con una clave ya registrada en GitHub. [Autenticación en GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github)

## Base multiplataforma

El MVP se plantea como una aplicación modular de TypeScript sobre Node.js. El núcleo gestionará identidad y contexto, el control de permisos validará las operaciones, el adaptador SQLite conservará la memoria y el adaptador MCP por `stdio` conectará los clientes locales.

- Las rutas se resolverán con las APIs de Node y la carpeta de datos podrá configurarse por equipo. La aplicación usará las ubicaciones de datos convencionales de Windows, macOS y Linux por defecto.
- Los scripts de proyecto se ejecutarán con Node y npm. Las instrucciones que dependan del sistema identificarán qué shell y plataforma requieren.
- Git normalizará los finales de línea de los archivos de texto. La compatibilidad del código se comprobará en los tres sistemas conforme se incorporen las pruebas.

Por ahora, clonar el código solo requiere Git y autenticación en GitHub. Los requisitos de Node y los comandos de instalación del proyecto se fijarán al iniciar la implementación.

## Código y memoria entre dispositivos

**GitHub sincroniza el historial de código, documentación y configuración de ejemplo.** Cada equipo mantiene sus credenciales, configuración local, base de datos, copias, logs y modelos en almacenamiento separado. Usa datos sintéticos en fixtures y ejemplos.

**La memoria de J.A.R.V.I.S. será local en el MVP.** Clonar el repositorio en otro equipo deja disponible el código, con una base local independiente cuando exista la aplicación. La futura memoria entre dispositivos requerirá un servicio autorizado, autenticación por dispositivo, cifrado en tránsito y control de acceso por workspace.

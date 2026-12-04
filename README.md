# J.A.R.V.I.S.

Infraestructura personal de IA con identidad compartida, memoria persistente y clientes intercambiables. El primer objetivo funcional será guardar y recuperar una decisión técnica desde sesiones distintas de Codex, con acceso controlado por workspace.

Foundation Core ya puede identificar un workspace registrado y aplicar las reglas de acceso a memoria. El [estado del proyecto](docs/PROJECT_STATUS.md) recoge los resultados y el siguiente paso.

- [Visión](docs/VISION.md), [arquitectura](docs/ARCHITECTURE.md) y [roadmap](docs/ROADMAP.md).
- [Seguridad y privacidad](docs/SECURITY.md), [decisión de arquitectura inicial](docs/adr/0001-foundation-core.md) y [resolución y permisos de workspace](docs/adr/0002-workspaces-y-permisos.md).
- [JARVIS LLM Lab](docs/LLM_RESEARCH.md) y [evaluación de OmniRoute](docs/OMNIROUTE.md).

## Clonar en Windows, macOS o Linux

Necesitas Git y acceso al repositorio privado con tu cuenta personal de GitHub. Los mismos comandos funcionan en PowerShell y en shells habituales de macOS y Linux.

```sh
git --version
git clone https://github.com/Pmarc4l/jarvis.git
cd jarvis
git status --short --branch
```

Git puede usar un gestor de credenciales para iniciar sesión. GitHub CLI es opcional. Si lo tienes instalado, comprueba la cuenta activa con `gh auth status --hostname github.com`. Para iniciar sesión, usa `gh auth login --hostname github.com --web` y autoriza la cuenta personal en el navegador. También puedes clonar por SSH con una clave ya registrada en GitHub. [Autenticación en GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github)

## Base multiplataforma

El MVP se plantea como una aplicación modular de TypeScript sobre Node.js. El núcleo gestionará identidad y contexto, el control de permisos validará las operaciones, el adaptador SQLite conservará la memoria y el adaptador MCP por `stdio` conectará los clientes locales.

- Las rutas se resolverán con las APIs de Node y la carpeta de datos podrá configurarse por equipo. La aplicación usará las ubicaciones de datos convencionales de Windows, macOS y Linux por defecto.
- Los scripts de proyecto se ejecutarán con Node y npm. Las instrucciones que dependan del sistema identificarán qué shell y plataforma requieren.
- Git normalizará los finales de línea de los archivos de texto. La compatibilidad del código se comprobará en los tres sistemas conforme se incorporen las pruebas.

## Probar Foundation Core

Usa Node 26 LTS, versión 26.13.0 o posterior de esa rama. Node ejecuta TypeScript directamente y proporciona el ejecutor de pruebas. Para ejecutar la CLI y las pruebas basta el runtime. Para verificar también los tipos, instala las dependencias de desarrollo locales. [Versiones de Node](https://nodejs.org/en/about/previous-releases) · [Soporte de TypeScript](https://nodejs.org/api/typescript.html)

```sh
npm test
npm ci --ignore-scripts --no-audit --no-fund
npm run typecheck
```

Para comprobar la resolución manualmente, crea un directorio para un proyecto sintético y un archivo `config.local.json` bajo tu control fuera de los workspaces. Sustituye el valor de `root` por la ruta absoluta de un directorio existente. En Windows puedes usar un formato como `C:/pruebas/jarvis-demo`.

```json
{
  "principalId": "ana",
  "projects": [{"id": "demo", "name": "Proyecto sintético"}],
  "workspaces": [{
    "id": "demo-local",
    "projectId": "demo",
    "root": "/ruta/absoluta/jarvis-demo",
    "memberIds": ["ana"],
    "globalReadMemberIds": []
  }]
}
```

Entra con `cd` en el directorio autorizado o en uno de sus subdirectorios. Ejecuta `node "<ruta a JARVIS/src/cli.ts>" "<ruta absoluta a config.local.json>"` tras sustituir ambas rutas. La CLI devuelve la identidad, el proyecto y el workspace de la sesión en JSON. En un directorio ajeno devuelve un error. La concesión opcional `globalReadMemberIds` habilita lectura global para los miembros indicados de ese workspace.

## Código y memoria entre dispositivos

**GitHub sincroniza el historial de código, documentación y configuración de ejemplo.** Cada equipo mantiene sus credenciales, configuración local, base de datos, copias, logs y modelos en almacenamiento separado. Usa datos sintéticos en fixtures y ejemplos.

**La memoria de J.A.R.V.I.S. será local en el MVP.** Clonar el repositorio en otro equipo deja disponible el código, con una base local independiente cuando exista la aplicación. La futura memoria entre dispositivos requerirá un servicio autorizado, autenticación por dispositivo, cifrado en tránsito y control de acceso por workspace.

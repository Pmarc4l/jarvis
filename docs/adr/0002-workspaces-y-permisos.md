# 0002. Resolución de workspace y ámbitos de memoria

**Estado** — implementado en Foundation Core, incremento 2.

Elegimos Node 26 LTS con un mínimo de 26.13.0, la versión disponible en el Mac Intel. Su soporte nativo permite ejecutar TypeScript y las pruebas sin compilación. Añadimos TypeScript y las declaraciones de Node como dependencias locales de desarrollo para comprobar los tipos por separado. [Calendario de Node](https://nodejs.org/en/about/previous-releases) · [TypeScript en Node](https://nodejs.org/api/typescript.html)

El arranque recibe un archivo de configuración local explícito y toma el directorio de trabajo del proceso. Un registro central identifica proyectos, workspaces, raíces y membresías. Cada raíz se resuelve en el sistema de archivos. Se comparan el identificador de dispositivo y el de directorio para detectar alias y evitar coincidencias por prefijo. La resolución se detiene en el workspace más próximo o en el límite de un repositorio Git no registrado. La membresía se comprueba después de resolver el workspace, por lo que un directorio anidado sin permiso carece de acceso al workspace padre.

Cada sesión conserva su identidad y su workspace. La política usa ese contexto para decidir sobre un ámbito de memoria concreto. Un futuro adaptador debe obtener la identidad y el directorio de fuentes de confianza al iniciar el proceso. La integridad de la configuración y de las rutas registradas depende de los permisos del sistema operativo. Si se mueve una raíz registrada, recarga la configuración al reiniciar JARVIS.

| Ámbito | Lectura | Escritura |
|---|---|---|
| Global | Concesión explícita a esa identidad en el workspace activo. | Denegada por la política del núcleo. |
| Personal | Titular de los datos, desde un workspace donde es miembro. | Titular de los datos, con la misma condición. |
| Proyecto | Miembro del workspace activo, para datos de su proyecto. | Miembro del workspace activo, para datos de su proyecto. |

Un proyecto puede tener varios workspaces registrados y cada uno verifica su propia membresía. En ese caso comparten la memoria de proyecto por diseño. Dos proyectos con identificadores distintos mantienen ámbitos privados distintos.

Los contratos de inferencia son independientes. Definen texto, modelo, límite de salida, uso cuando el proveedor lo comunica y errores comunes. OmniRoute, GroqCloud y OpenRouter siguen siendo candidatos para adaptadores futuros. [Evaluación de OmniRoute](../OMNIROUTE.md)

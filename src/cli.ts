import { loadConfig } from "./config/config.ts";
import { createJarvis } from "./core/jarvis.ts";

try {
  const configPath = process.argv[2];
  if (!configPath || process.argv.length !== 3) {
    throw new Error("Uso: node <ruta a src/cli.ts> <ruta absoluta al archivo de configuración>");
  }
  const session = createJarvis(loadConfig(configPath)).openSession(process.cwd());
  process.stdout.write(`${JSON.stringify(session.context)}\n`);
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : "Error al iniciar JARVIS."}\n`);
  process.exitCode = 1;
}

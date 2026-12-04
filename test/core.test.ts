import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { fileURLToPath } from "node:url";
import { loadConfig, parseConfig } from "../src/config/config.ts";
import { createJarvis } from "../src/core/jarvis.ts";

function fixture(t: TestContext) {
  const directory = mkdtempSync(join(tmpdir(), "jarvis-core-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const alpha = join(directory, "alpha");
  const beta = join(directory, "alpha-other");
  const nested = join(alpha, "nested");
  mkdirSync(nested, { recursive: true });
  mkdirSync(beta);

  const config = {
    principalId: "ana",
    projects: [
      { id: "p-alpha", name: "Proyecto Alfa" },
      { id: "p-beta", name: "Proyecto Beta" },
    ],
    workspaces: [
      { id: "alpha", projectId: "p-alpha", root: alpha, memberIds: ["ana", "leo"] },
      {
        id: "beta",
        projectId: "p-beta",
        root: beta,
        memberIds: ["ana", "leo"],
        globalReadMemberIds: ["ana"],
      },
    ],
  };
  return { directory, alpha, beta, nested, config };
}

test("resuelve el workspace desde un subdirectorio y distingue rutas de prefijo común", (t) => {
  const { config, nested, beta } = fixture(t);
  const jarvis = createJarvis(parseConfig(config));
  assert.equal(jarvis.openSession(nested).context.project.id, "p-alpha");
  assert.equal(jarvis.openSession(beta).context.workspace.id, "beta");
});

test("rechaza directorios fuera del registro, rutas relativas y archivos", (t) => {
  const { config, directory } = fixture(t);
  const jarvis = createJarvis(parseConfig(config));
  const file = join(directory, "archivo.txt");
  writeFileSync(file, "contenido sintético");
  assert.throws(() => jarvis.openSession(directory), /carece de un workspace/);
  assert.throws(() => jarvis.openSession("alpha"), /debe ser absoluto/);
  assert.throws(() => jarvis.openSession(file), /debe ser un directorio/);
});

test("un repositorio anidado sin registrar constituye un límite de workspace", (t) => {
  const { config, nested } = fixture(t);
  writeFileSync(join(nested, ".git"), "gitdir: ruta-sintetica");
  const jarvis = createJarvis(parseConfig(config));
  assert.throws(() => jarvis.openSession(nested), /repositorio activo carece/);
});

test("deniega el workspace registrado más específico si falta membresía", (t) => {
  const { config, alpha, nested } = fixture(t);
  config.workspaces.push({
    id: "nested",
    projectId: "p-beta",
    root: nested,
    memberIds: ["leo"],
  });
  const jarvis = createJarvis(parseConfig(config));
  assert.equal(jarvis.openSession(alpha).context.workspace.id, "alpha");
  assert.throws(() => jarvis.openSession(nested), /carece de acceso/);
});

test("un enlace de directorio al workspace vecino conserva sus permisos", (t) => {
  const { config, alpha, beta } = fixture(t);
  config.workspaces[1].memberIds = ["leo"];
  config.workspaces[1].globalReadMemberIds = [];
  const alias = join(alpha, "alias-beta");
  symlinkSync(beta, alias, process.platform === "win32" ? "junction" : "dir");
  const jarvis = createJarvis(parseConfig(config));
  assert.throws(() => jarvis.openSession(alias), /carece de acceso/);
});

test("valida duplicados de proyectos, workspaces y raíces y referencias desconocidas", (t) => {
  const { config, alpha, directory } = fixture(t);
  const first = config.workspaces[0];
  const alias = join(directory, "alias-alpha");
  symlinkSync(alpha, alias, process.platform === "win32" ? "junction" : "dir");
  const build = (value: unknown) => createJarvis(parseConfig(value));
  assert.throws(
    () => build({ ...config, projects: [...config.projects, config.projects[0]] }),
    /proyecto duplicado/,
  );
  assert.throws(() => build({ ...config, workspaces: [...config.workspaces, first] }), /workspace duplicado/);
  assert.throws(
    () => build({ ...config, workspaces: [...config.workspaces, { ...first, id: "alias", root: alias }] }),
    /misma raíz física/,
  );
  assert.throws(
    () => build({ ...config, workspaces: [{ ...first, projectId: "ausente" }] }),
    /proyecto desconocido/,
  );
});

test("la memoria de proyecto queda limitada al proyecto activo", (t) => {
  const { config, alpha, beta, nested } = fixture(t);
  config.workspaces.push({
    id: "alpha-extra",
    projectId: "p-alpha",
    root: nested,
    memberIds: ["ana"],
  });
  const jarvis = createJarvis(parseConfig(config));
  const target = { kind: "project", projectId: "p-alpha" } as const;
  for (const action of ["read", "write"] as const) {
    assert.equal(jarvis.openSession(alpha).authorizeMemory(action, target), true);
    assert.equal(jarvis.openSession(nested).authorizeMemory(action, target), true);
    assert.equal(jarvis.openSession(beta).authorizeMemory(action, target), false);
  }
});

test("la memoria personal sigue a su titular entre workspaces autorizados", (t) => {
  const { config, alpha, beta } = fixture(t);
  const jarvis = createJarvis(parseConfig(config));
  for (const directory of [alpha, beta]) {
    const session = jarvis.openSession(directory);
    for (const action of ["read", "write"] as const) {
      assert.equal(session.authorizeMemory(action, { kind: "personal", ownerId: "ana" }), true);
      assert.equal(session.authorizeMemory(action, { kind: "personal", ownerId: "leo" }), false);
    }
  }
});

test("la memoria global requiere concesión para cada identidad y workspace", (t) => {
  const { config, alpha, beta } = fixture(t);
  const jarvis = createJarvis(parseConfig(config));
  const target = { kind: "global" } as const;
  assert.equal(jarvis.openSession(alpha).authorizeMemory("read", target), false);
  assert.equal(jarvis.openSession(beta).authorizeMemory("read", target), true);
  assert.equal(jarvis.openSession(beta).authorizeMemory("write", target), false);
  const leo = createJarvis(parseConfig({ ...config, principalId: "leo" }));
  assert.equal(leo.openSession(beta).authorizeMemory("read", target), false);
});

test("rechaza configuraciones inválidas antes de iniciar una sesión", (t) => {
  const { config } = fixture(t);
  const workspace = config.workspaces[0];
  assert.throws(() => parseConfig({ ...config, principalId: "" }), /principalId/);
  assert.throws(() => parseConfig({ ...config, projects: null }), /projects/);
  assert.throws(() => parseConfig({ ...config, workspaces: [{ ...workspace, root: "." }] }), /absoluta/);
  assert.throws(
    () => parseConfig({ ...config, workspaces: [{ ...workspace, globalReadMemberIds: ["otra"] }] }),
    /solo puede concederse a miembros/,
  );
});

test("la configuración que cambia después de arrancar no altera una sesión", (t) => {
  const { config, alpha } = fixture(t);
  const memberIds = ["ana"];
  const localConfig = { ...parseConfig(config), workspaces: [{ ...config.workspaces[0], memberIds, globalReadMemberIds: [] }] };
  const jarvis = createJarvis(localConfig);
  const session = jarvis.openSession(alpha);
  localConfig.principalId = "leo";
  memberIds.length = 0;
  assert.equal(jarvis.openSession(alpha).context.principalId, "ana");
  assert.equal(session.authorizeMemory("read", { kind: "personal", ownerId: "ana" }), true);
});

test("la CLI lee el archivo explícito y usa el directorio real de arranque", (t) => {
  const { config, directory, nested } = fixture(t);
  const file = join(directory, "config.local.json");
  writeFileSync(file, `\uFEFF${JSON.stringify(config)}`);
  assert.equal(loadConfig(file).principalId, "ana");
  assert.throws(() => loadConfig("config.local.json"), /ruta absoluta/);
  const cli = fileURLToPath(new URL("../src/cli.ts", import.meta.url));
  const run = (cwd: string) => spawnSync(process.execPath, [cli, file], { cwd, encoding: "utf8" });
  const allowed = run(nested);
  assert.equal(allowed.status, 0, allowed.stderr);
  assert.equal(JSON.parse(allowed.stdout).workspace.id, "alpha");
  const denied = run(directory);
  assert.equal(denied.status, 1);
  assert.equal(denied.stdout, "");
  assert.match(denied.stderr, /carece de un workspace/);
});

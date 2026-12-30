# Examples — config global instalable

Ejemplos mínimos y autocontenidos para activar este hub en cualquier proyecto.
`<HUB>` = ruta absoluta de tu clon de este repo: reemplazala en todos los archivos
de `examples/` (y en `push-reviewer.md` / `skill-smith.md` del hub, ver README raíz).

## Qué copiar a dónde

| Archivo de este repo | Destino | Qué ajustar |
|---|---|---|
| `examples/plugins/safety.ts` | `~/.config/opencode/plugins/safety.ts` | `<HUB>` en `HUB_REPORTS` (ruta de `<HUB>/reports`) |
| `examples/opencode.global.jsonc` | Fusionar en `~/.config/opencode/opencode.jsonc` (no pisar tu config a ciegas) | `<HUB>` en `worktree.directory`, `instructions`, MCP `memory`, permisos del hub; `default_agent` si aplica |

Después de copiar/editar el plugin, reinicia OpenCode para que la sesión nueva
cargue la versión nueva. Los cambios de config global recargan solos (o `/reload`).

## Prerrequisitos

- OpenCode (el binario no viene en este repo).
- git y python3 (el validador de skills es solo stdlib).
- Opcionales: `gh` (flujo de PRs de la skill `git-workflow`; sin gh ese paso se
  detiene y se reporta), `jq`, y el MCP server-memory
  (`@modelcontextprotocol/server-memory`, vía `npx -y`) con
  `MEMORY_FILE_PATH=<HUB>/memory/graph/memory.jsonl`.

## Qué trae el ejemplo global

- `default_agent: autonomous` y `worktree.directory: <HUB>/worktrees`.
- `instructions` con `memory/global/MEMORY.md` y `profile.md` del hub.
- MCP `memory` (server-memory local con `MEMORY_FILE_PATH` en `<HUB>/memory/graph/`).
- `permissions`: lectura/edición libres salvo secretos (`.env`, claves SSH, `*.pem`),
  `external_directory` en ask salvo el hub, shell libre por defecto dentro del
  proyecto con frenos al final (push, clean, merge de PR y rm simple en ask;
  secretos vía shell y curl con datos en deny).
- `policies` (`tool.use`): deny duro — sudo, rm recursivo, dd/mkfs, chmod 777,
  push --force o a main/master, reset --hard, DROP/TRUNCATE, docker rm, terraform
  destroy, kubectl delete, y leer/editar `.env`/claves/`*.pem` (excepción:
  leer `.env.example`).

Es un piso, no un techo: amplialo a gusto (modelos por agente, más MCPs, una
allowlist de shell más fina que el `shell: * allow` por defecto, plugins extra).

## Lo que este repo NO trae

- El binario de OpenCode ni su instalación/actualización.
- El server MCP (`@modelcontextprotocol/server-memory`): se descarga con `npx -y`
  al arrancar OpenCode si tu red lo permite; el grafo `memory.jsonl` lo crea el
  server en el primer uso y es runtime local (no commitear).
- `gh` (opcional) ni credenciales de ningún servicio.

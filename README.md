# Agente autónomo de código — hub `<HUB>`

`<HUB>` es la raíz de este repo ya clonado: reemplazá `<HUB>` por la ruta donde lo
clonaste (ver `AGENTS.md`).

Seteo de un agente que trabaja solo con frenos: lee/escribe memoria en este folder,
crea un **worktree por tarea** en cualquier proyecto, delega en subagentes y te
deja el avance revisable en el worktree + un reporte en `reports/`.

## Piezas

| Qué | Dónde |
|---|---|
| Agente principal `autonomous` (default) | `<HUB>/.opencode/agents/autonomous.md` |
| Subagentes `explorer`, `researcher`, `implementer`, `tester`, `reviewer`, `push-reviewer`, `skill-smith` | `<HUB>/.opencode/agents/` |
| Protocolo paso a paso | Skill `autonomous-work` (`<HUB>/.opencode/skills/autonomous-work/`, canónica en este repo) |
| Permisos con frenos + policies deny | Ejemplo en `examples/opencode.global.jsonc` → tu config global de OpenCode |
| Plugin guard (`execute.before` sobre shell) | Ejemplo en `examples/plugins/safety.ts` → tu config global de OpenCode |
| Memoria L3 | `memory/global/MEMORY.md` + `profile.md` + grafo MCP `memory/graph/memory.jsonl` (runtime local, no commiteado) |
| Memoria L2 por proyecto | `memory/projects/<slug>/` (desde `_template/`) |
| Reportes de tarea (L1) | `reports/<slug>/<worktree>.md` |
| Worktrees de proyectos | `<HUB>/worktrees/<slug>-<tarea>` (config global `worktree.directory`) |

> La config global completa **no** vive en este repo ni en un repo de dotfiles del
> lector: viene como ejemplo instalable en `examples/` (ver «Instalación desde cero»).
> Este hub sí es un repo (git) para versionar memoria y plantilla.

## Instalación desde cero

**Prerrequisitos:** OpenCode, git y python3. Opcionales: `gh` y `jq` (flujo de PRs /
comandos útiles), y el MCP `server-memory` (`@modelcontextprotocol/server-memory`) con
`MEMORY_FILE_PATH=<HUB>/memory/graph/memory.jsonl`.

1. Cloná este repo donde quieras que viva tu hub; esa ruta absoluta es tu `<HUB>`
   (ej.: `git clone <url-de-este-repo> <HUB>`).
2. En `<HUB>/.opencode/agents/push-reviewer.md` y `<HUB>/.opencode/agents/skill-smith.md`
   reemplazá `<HUB>` por la ruta absoluta de tu clon (son patrones de permiso:
   `<HUB>/reports/*/.review-stamp.json` y `<HUB>/skill-drafts/**`).
3. Copiá `examples/plugins/safety.ts` a tu `~/.config/opencode/plugins/`, ajustá
   `<HUB>` por la ruta absoluta de tu clon (constante de la ruta de reportes), y
   adaptá `examples/opencode.global.jsonc` a tu `~/.config/opencode/opencode.jsonc`
   (fusioná, no pises tu config existente): reemplazá `<HUB>` en `worktree.directory`,
   `instructions`, el MCP `memory` (`MEMORY_FILE_PATH=<HUB>/memory/graph/memory.jsonl`)
   y los permisos `external_directory`/`read`/`edit` del hub.
4. Abrí OpenCode: entra con el agente `autonomous` por defecto (si fijaste
   `default_agent` en tu config global). Detalle en `examples/README.md`.

## Modos: basic y extreme

| | `autonomous` (BASIC, default) | `autonomous-extreme` (EXTREME) |
|---|---|---|
| Shell en el proyecto | libre | libre |
| Push / merge PR / `git clean` / `rm` | **ask** (push además gated) | directo (push sigue gated por `push-reviewer`) |
| Fuera del proyecto (`external_directory`) | ask (excepto este hub) | libre (contención: no destruir fuera del worktree) |
| Preguntas al usuario | cuando hace falta | solo ambigüedad irreversible / decisión de producto |
| Piso duro (policies + plugin + secretos) | ✅ | ✅ idéntico, ningún agente lo levanta |

Cambio de modo en la TUI: selector de agentes (Tab) o `/modo-extremo` / `/modo-basic`
(opcionalmente con tarea detrás: `/modo-extremo arregla X`).

## Uso

```sh
# En cualquier proyecto, solo abre OpenCode: entra con el agente autonomous
cd <ruta-a-tu-proyecto> && opencode
```

En la sesión:

- `/autonomo <tarea>` — delega la tarea completa (memoria → worktree → subagentes → tests → reporte).
- `/memoria <hecho>` — guarda/recuerda sin codear.
- `/reporte` — genera el reporte del worktree actual.
- `/revisar` — revisión del diff con el subagente `reviewer`.
- En lenguaje natural también funciona: *"avanza el proyecto X con …"* dispara el mismo protocolo.

Sin interfaz (headless): `opencode run --auto --agent autonomous "/autonomo <tarea>"`
(`--auto` aprueba lo que no esté denegado; los deny duros siguen mandando).

## Qué hace con otro proyecto

1. Lee tu memoria global + L2 del proyecto (la crea si falta).
2. Crea el worktree en `<HUB>/worktrees/<slug>-<tarea>` y mueve ahí la sesión. Tu checkout queda intacto.
3. Delega: explorer localiza, implementer codea, tester ejecuta build/tests, reviewer revisa el diff.
4. Deja `reports/<slug>/<worktree>.md` con estado, verificación exacta y siguiente paso.
5. Al cerrar, actualiza `PROJECT.md`/`DECISIONS.md` del proyecto y el grafo si el hecho es estable.

Revisar/entregar: `git -C <HUB>/worktrees/<slug>-<tarea> diff --stat`, mergeas tú, borras el worktree con `git worktree remove`.

## Guards (3 capas)

1. **Policies** (`tool.use`, deny duro, ni proyecto ni "Allow always" los levantan):
   sudo, rm recursivo, dd/mkfs, chmod 777, push --force o a main/master, reset --hard,
   DROP/TRUNCATE, leer/editar `.env`/claves/`*.pem`.
2. **Plugin safety.ts**: mismas reglas por regex sobre el comando completo (pipes incluidos).
3. **Permisos con frenos**: ask en push normal (además gated), `git clean`, mergear un PR,
   rm simple, y acceso fuera del proyecto (excepto este hub — así un `cp`/`mv` con archivos
   ajenos pregunta). Dentro del proyecto el shell corre **por defecto sin preguntar**
   (scripts, `.venv/bin/*`, `npx`, `bash ./x.sh`: lo crítico lo cortan policies/plugin/deny
   de secretos). El ejemplo mínimo trae shell libre dentro del proyecto
   (`shell: * allow`) con esos frenos y el deny duro; no trae una allowlist
   explícita de comandos. Con ese shell libre corren sin preguntar lo habitual
   (git local completo, `gh pr` crear/consultar/`checks`, unix típico, curl/wget
   de lectura y tests/build), salvo los frenos citados. Una allowlist de shell
   más fina es una opción que el lector puede agregar sobre ese piso (ver
   `examples/README.md`).

**Gate pre-push:** ningún `git push` del agente sale sin el sello del subagente
escéptico `push-reviewer` (no cree al implementador; falsifica contra el diff y
corre los tests él mismo): `<HUB>/reports/<worktree>/.review-stamp.json` con
`verdict=approved` ligado al HEAD exacto (<24 h). El plugin `safety.ts` bloquea
el push si el sello falta, no aprobó, es de otro HEAD o expiró.

La lista canónica vive en `memory/global/profile.md`. Para cambiarla: edita ese archivo,
luego `policies`/`permissions` en tu config global (ver `examples/opencode.global.jsonc`)
y `examples/plugins/safety.ts` (tu copia instalada en tu config global).
Tras instalar o editar el plugin `safety.ts`, reinicia OpenCode para que la sesión
nueva cargue la versión nueva; los cambios de config global recargan solos (o `/reload`).

## Framework de skills (`skill-creator`)

Las skills nuevas siguen un patrón fijo verificable mecánicamente
(`<HUB>/.opencode/skills/skill-creator/scripts/validate_skill.py`):

- **Estructura**: `<id-kebab>/SKILL.md` (frontmatter con disparadores + 9 secciones
  obligatorias, ≤400 líneas) + detalle en `references/` + ejecutables probados en `scripts/`.
- **Cristalización desde memoria**: al cerrar una tarea, si el procedimiento ya apareció
  en reportes/L2 previos (≥2 evidencias citables) y es repetido/estable/verificable/
  generalizable, el subagente `skill-smith` deja el borrador. Si no alcanza, queda
  como candidata en `memory/global/SKILLS.md`.
- **A pedido**: `/skill <idea>` redacta directo (salta el umbral de repetición, no el patrón).
- **Puerta humana**: todo nace en `skill-drafts/` (invisible para el modelo); se activa
  solo con tu OK → canónico en `<HUB>/.opencode/skills/<id>/` + registro en
  `memory/global/SKILLS.md` (y enlace desde tu config global de skills si tu instalación
  lo requiere).
- Inventario en cualquier momento: `/skills` (lista y valida activas del hub y borradores).

## Memoria en 4 niveles (+ sesión)

Detalle en `memory/README.md`. Resumen: L0 sesión · L1 tarea (worktree + reporte) ·
L2 proyecto (`memory/projects/<slug>/`) · L3 semántico (`memory/global/` + grafo MCP) ·
L4 procedural (skill `autonomous-work`). Sin secretos nunca en memoria.

## Modelos

Ningún agente fija modelo: heredan el de la sesión. Para fijar uno por agente,
añade `model: proveedor/modelo#variante` en el frontmatter de tu copia global del agente
(p. ej. uno barato/rápido en `explorer`/`researcher`/`tester`).

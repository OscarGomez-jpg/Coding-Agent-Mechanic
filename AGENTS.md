# Hub del agente autónomo — `<HUB>`

`<HUB>` es la raíz de este repo ya clonado: en todos los archivos de esta plantilla
reemplazá `<HUB>` por la ruta donde clonaste el hub (en patrones de permisos y en
`examples/`, por su ruta absoluta). Desde la raíz del hub también podés usar rutas
relativas (`memory/…`, `reports/…`, `.opencode/…`) cuando sean inequívocas.

Este folder es el cerebro del agente: **memoria, reportes y worktrees de todos los proyectos**.
La configuración que lo activa en cualquier proyecto es la global de OpenCode de cada
usuario (ver el README de este folder y `examples/`); un `AGENTS.md` global propio en esa
configuración es opcional y de cada quien.

## Estructura

- `memory/global/` — L3 semántico: `MEMORY.md` (hechos estables, se carga siempre) y `profile.md` (preferencias + guards, fuente de verdad).
- `memory/graph/` — grafo del MCP `memory` (entidades/relaciones del usuario y proyectos); el `.jsonl` es runtime local, no se commitea (ver `memory/graph/README.md`).
- `memory/projects/<slug>/` — L2 por proyecto: `PROJECT.md`, `DECISIONS.md`. Empieza copiando `_template/`.
- `memory/episodic/` — notas sueltas por sesión larga (opcional).
- `reports/<slug>/<worktree>.md` — L1: reporte de avance de cada tarea delegada.
- `worktrees/` — worktrees git de todos los proyectos (config global `worktree.directory`). No versionar (`.gitignore`).
- `.opencode/agents|commands|skills/` — agentes, comandos y skills del hub: para las skills la canónica es este repo (`.opencode/skills/`).

## Regla de trabajo

Proyecto ajeno ⇒ worktree aquí + reporte en `reports/` + memoria L2 actualizada al cerrar.
Nunca secretos en memoria. Guards y autonomía (con frenos) en `memory/global/profile.md`.

# Memoria semántica global (se carga siempre)

Hub: `<HUB>/` — memoria, reportes y worktrees de todos los proyectos.
`<HUB>` es la raíz de este repo ya clonado (ver `AGENTS.md`).

## Niveles de memoria

- **L0 Sesión:** contexto de la sesión de OpenCode (con compaction automática).
- **L1 Tarea:** el worktree del proyecto + `reports/<slug>/<worktree>.md` en el hub. Aquí vive el avance en curso.
- **L2 Proyecto (episódico curado):** `memory/projects/<slug>/PROJECT.md` y `DECISIONS.md`.
- **L3 Semántico:** este archivo + el grafo del MCP `memory`
  (`memory/graph/memory.jsonl`): quién es el usuario, proyectos, preferencias y guards.
- **L4 Procedural:** skill `autonomous-work` (`.opencode/skills/` en el hub).

## Hechos estables

- Privacidad reforzada: nunca persistir datos sensibles ni personales (teléfonos, emails, direcciones, claves) en repos, reportes ni memoria. Antes de commit/push, escanear el diff en busca de datos personales.
- Autonomía con frenos: sin preguntar en lo rutinario; ask en push/deploy/borrados/secretos; deny duro en lo destructivo (ver `memory/global/profile.md`).
- Todo proyecto ajeno se trabaja en un worktree bajo `<HUB>/worktrees/`, nunca directo en su checkout principal para tareas delegadas.
- Reporte de avance obligatorio por tarea: `<HUB>/reports/<slug>/<worktree>.md`.
- Todo push pasa antes por `push-reviewer` (escéptico: no cree al implementador, corre tests él mismo) y su sello `reports/<worktree>/.review-stamp.json`; el plugin bloquea pushes sin sello aprobado del HEAD actual.
- Skills nuevas = framework `skill-creator` (patrón fijo + validador). Cristalizan desde memoria cuando un procedimiento se repite (≥2 evidencias) y cumple los 4 criterios, o a pedido (`/skill`); siempre como borrador en `skill-drafts/` hasta tu OK. Catálogo: `memory/global/SKILLS.md`.
- Delegación por defecto en batches paralelos (varias llamadas `subagent` por turno; corren en background): explorers por área + researcher al abrir, tester+reviewer juntos al verificar. Secuencial solo con dependencia real y nombrándola — nada de "lanzo uno, espero, lanzo otro".
- Dos modos: `autonomous` (**basic**, default, con frenos/asks) y `autonomous-extreme` (**extreme**, sin asks; mismo piso duro y mismo gate pre-push). Cambio de modo: selector de agentes o `/modo-extremo` · `/modo-basic`. Detalle en `profile.md` (sección «Dos modos de agente»).

<!-- Tus hechos estables van acá abajo: quién sos, idioma, preferencias, proyectos. Completá esta lista; no subas datos sensibles. -->

## Proyectos (índice)

- `_template/`: plantilla para proyectos nuevos. Copiar a `memory/projects/<slug>/` la primera vez que se trabaja en un repo.

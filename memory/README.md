# Memoria — 4 niveles + sesión

| Nivel | Qué es | Dónde | Quién lo escribe |
|---|---|---|---|
| L0 | Sesión en curso (contexto + compaction) | DB de OpenCode (`~/.local/share/opencode/`) | OpenCode |
| L1 | Avance de la tarea actual | Worktree del proyecto (`worktrees/<nombre>/`) + `reports/<slug>/<worktree>.md` | Agente `autonomous` y subagentes |
| L2 | Memoria por proyecto | `memory/projects/<slug>/PROJECT.md`, `DECISIONS.md`, `reports/` | Agente, al cerrar cada tarea |
| L3 | Semántica global | `memory/global/MEMORY.md`, `profile.md` y grafo MCP `memory/graph/memory.jsonl` | Agente, solo hechos estables |
| L4 | Procedural (cómo trabajar) | Skill `autonomous-work` | Solo cambios manuales revisados |

Reglas:

- Al **empezar** una tarea: leer L3 (ya viene cargado) + L2 del proyecto si existe + buscar en el grafo MCP.
- Al **cerrar**: actualizar L1 (reporte), L2 (qué cambió y por qué) y L3 solo si el hecho sobrevivirá a este proyecto.
- Nada de secretos en memoria: ni tokens, ni `.env`, ni claves. Si un comando/dato es secreto, no se guarda.
- El grafo MCP (`server-memory`) usa `MEMORY_FILE_PATH=<HUB>/memory/graph/memory.jsonl` (config global).

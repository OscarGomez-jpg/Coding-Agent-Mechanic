---
description: Delega una tarea completa al agente autonomous (memoria → worktree → subagentes → verificación → reporte)
agent: autonomous
---

Trabaja de forma autónoma sobre esta tarea: $ARGUMENTS

Aplica el protocolo completo de la skill `autonomous-work`:
1. Lee la memoria (grafo MCP `memory` + `<HUB>/memory/projects/<slug>/`).
2. Si es otro proyecto, crea worktree `<slug>-<tarea>` en `<HUB>/worktrees/` y trabaja ahí.
3. Delega: explorer → implementer → tester → reviewer (researcher solo si hace falta web).
4. Verifica con ejecución real y escribe el reporte en `<HUB>/reports/<slug>/<worktree>.md`.
5. Al cerrar, actualiza la memoria del proyecto. Sin secretos.
6. Si hay push: antes, gate con `push-reviewer` (no cree al implementador; falsifica contra el diff y corre tests él mismo). Sin su sello `approved` ligado al HEAD, no hay push — el plugin lo bloquea.

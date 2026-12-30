---
description: Genera/actualiza el reporte de avance del worktree actual en el hub
agent: autonomous
---

Escribe o actualiza el reporte de avance en `<HUB>/reports/<slug>/<worktree>.md`
(slug = nombre del repo; worktree = nombre de este worktree o "principal" si no hay).

Debe contener: tarea, ruta del worktree, estado, qué se hizo, verificación exacta
(comando + resultado), riesgos/guards activados y siguiente paso. Si me das foco ($ARGUMENTS), úsalo.

Termina en el chat con: ruta del reporte, ruta del worktree y `git diff --stat`.

# Worktrees

Aquí crea OpenCode los worktrees de todos los proyectos
(`worktree.directory` global apunta a esta carpeta).

- Un worktree por tarea delegada sobre un proyecto ajeno; nombre `<slug>-<tarea>`.
- El checkout principal de cada proyecto nunca se toca para trabajo delegado.
- Borrar un worktree acabado no afecta a la rama base: `git worktree remove <ruta>`.
- Esta carpeta está en `.gitignore` del hub: no se versiona.

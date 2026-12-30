# Catálogo de skills (L4 procedural)

Framework: skill `skill-creator` (patrón + plantilla + validador en
`<HUB>/.opencode/skills/skill-creator/scripts/validate_skill.py`).
Toda skill nueva nace como borrador en `<HUB>/skill-drafts/`
y solo se activa con OK explícito del usuario.

Este catálogo se llena a medida que promovés skills propias: al promover,
registrá una fila en la tabla correspondiente (nombre, qué hace, validación).
Las skills de terceros viven en la config global de cada usuario (p. ej.
`~/.config/opencode/skills/` del usuario) y no se catalogan acá salvo que
decidas registrarlas como legacy.

## Activas

| Skill | Qué hace | Validación framework |
|---|---|---|
| `agent-factory` | Crea un agente autónomo nuevo en otra área desde el molde `agent-area` | PASS `--strict` |
| `autonomous-work` | Protocolo de trabajo autónomo con memoria, worktree por proyecto, delegación en subagentes y reporte en el hub | Legacy (fuera del patrón `--strict`) |
| `git-workflow` | Flujo único de commit/push con escaneo de privacidad, tests, gate `push-reviewer` y un único ask en el push (modo basic) | PASS `--strict` |
| `skill-creator` | Crea skills nuevas siguiendo el patrón fijo y el validador mecánico; nacen como borrador hasta aprobación | PASS `--strict` |

## Borradores en skill-drafts/

| Skill | Qué hace | Validación | Estado |
|---|---|---|---|
| `brainstorming` | Convierte una idea en un diseño aprobado antes de construir, con memoria primero, una pregunta por vez y builder-check | PASS `--strict` | borrador |

## Candidatas (memoria sugiere, aún no redactadas)

| Skill | Evidencia | Qué falta |
|---|---|---|
| | | |

---
name: skill-creator
description: "Crea skills nuevas del hub siguiendo el patrón fijo y el validador mecánico: cristaliza un procedimiento repetido en la memoria (reportes/L2/grafo) o lo redacta a pedido del usuario, como borrador en skill-drafts hasta su aprobación. Úsala cuando el usuario pida 'crea una skill', cuando al cerrar una tarea el mismo procedimiento aparezca por segunda vez, o cuando se vaya a promover/validar una skill."
---

# Skill Creator (framework de skills)

## Cuándo usarla

- Disparadores: "crea una skill de X", "esto lo hacemos siempre, déjalo como skill",
  `/skill <idea>`, o al cerrar una tarea cuyo procedimiento ya existe en reportes previos.
- NO usarla para: documentar un solo proyecto (eso va a su L2), ni para reescribir skills
  legacy de terceros (graphify/guided-lab/no-ai-slop): el patrón rige skills **nuevas del hub**.

## Entradas

- Vía de disparo: memoria (≥2 ocurrencias citables) o petición explícita — ver `references/criterios-cristalizacion.md`.
- Evidencia: rutas en `reports/`, `memory/projects/*/`, `memory/episodic/` y entidades del grafo MCP `memory`.
- El patrón y la plantilla: `references/patron.md` y `references/plantilla-skill.md` (léelos siempre antes de redactar).

## Procedimiento

1. Reúne la evidencia y evalúa los 4 criterios (repetida, estable, verificable, generalizable) con `references/criterios-cristalizacion.md`. Si falta verificable/generalizable: registra candidata en `<HUB>/memory/global/SKILLS.md` y para.
2. En vía memoria (sin petición): presenta la propuesta corta (nombre, evidencia, criterios). En vía petición: redacta directo.
3. Redacta el borrador en `<HUB>/skill-drafts/<id-kebab>/` copiando `references/plantilla-skill.md`: lo específico de un proyecto entra por `## Entradas`, nunca hardcodeado.
4. Detalle largo a `references/` de la skill nueva; ejecutables a `scripts/` (solo probados).
5. Valida: `python3 <HUB>/.opencode/skills/skill-creator/scripts/validate_skill.py <HUB>/skill-drafts/<id>`. PASS obligatorio para presentar; FAIL se corrige en el acto (máx. 2 rondas, luego se escala con el detalle).
6. Presenta al usuario: evidencia, resultado del validador y la ruta del borrador. **No promuevas sin su OK.**
7. Promoción (solo con OK explícito): mueve el borrador a `<HUB>/.opencode/skills/<id>/` (canónico en este repo) y, si tu instalación lo requiere, enlazalo desde tu config global de skills; registra en `<HUB>/memory/global/SKILLS.md` y guarda el hecho en el grafo MCP.

## Criterios de aceptación

- `python3 scripts/validate_skill.py <skill-dir>` → `PASS` sin FAIL (en esta skill misma: PASS sobre sí misma).
- El borrador existe en `skill-drafts/<id>/` y su `## Origen (memoria)` cita rutas reales.
- Nada quedó promocionado sin OK: no existe `<id>` en tu config global de skills ni en `<HUB>/.opencode/skills/` hasta la aprobación.
- El reporte final lista evidencia + salida del validador (comando exacto).

## Guards y límites

- Nunca: promover sin OK, inventar evidencia de memoria, meter secretos, ni crear skills de un solo uso sin segunda ocurrencia (salvo petición explícita).
- Escalar al usuario cuando: el validador no pasa en 2 rondas, la evidencia es ambigua, o el patrón toca guards/memoria L3.
- Memoria que toca: lee L1/L2/L3; escribe solo el borrador en `skill-drafts/` y, tras promoción aprobada, `SKILLS.md` + grafo.

## Ejemplo

Cristalización del gate pre-push (2026-12-16): el procedimiento "revisar escéptico antes de publicar" se repitió como exigencia del usuario y quedó como subagente `push-reviewer` con sello `reports/<worktree>/.review-stamp.json` — patrón que esta skill generaliza: evidencia en `memory/global/profile.md` §Gate pre-push y en `reports/` de cada worktree revisado; verificación ejecutable = el plugin bloquea/libera el push. Una skill hija seguiría la plantilla y el validador de esta misma forma.

## Errores comunes

- Redactar en `.opencode/skills/` directo → queda activa sin aprobación. Diagnóstico: si nadie la aprobó, va en `skill-drafts/`.
- ID ≠ carpeta o `name` distinto → el validador FAIL; renombrar carpeta, no el frontmatter.
- Descripción sin disparadores ("útil para X") → el modelo no la descubre; reescribir con frases literales del usuario en `## Cuándo usarla` y la description.
- Citar un archivo de references/ sin crearlo → FAIL del validador; crear el archivo o quitar la cita.
- Skill de un solo proyecto con rutas fijas → no generalizable: mover lo específico a `## Entradas` con default "leer de PROJECT.md".

## Origen (memoria)

Framework pedido por el usuario el 2026-12-16 ("que sigan un patrón definido siempre… concretadas cuando los agentes recojan la memoria suficiente… o por si yo solicito crear una skill"). Se apoya en: `memory/global/profile.md` (L4/procedural y flujo por proyecto), `memory/README.md` (niveles de memoria), la skill `autonomous-work` (protocolo de cierre) y el formato oficial de skills de OpenCode (docs/skills: ID kebab-case por path, description como disparador, `references/` y `scripts/` junto a SKILL.md).

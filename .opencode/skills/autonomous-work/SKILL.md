---
name: autonomous-work
description: Protocolo de trabajo autónomo con memoria, worktree por proyecto, delegación en subagentes y reporte de avances en el hub <HUB>. Úsala siempre que el usuario delegue una tarea de código, pida avanzar un proyecto o cree un worktree.
---

# Trabajo autónomo (hub <HUB>)

## 1. Memoria al empezar (en este orden, rápido)

1. Ya tienes cargado L3 (`memory/global/MEMORY.md` + `profile.md` vía instructions).
2. Busca en el grafo MCP `memory` (search_nodes / open_nodes) lo relativo al proyecto y al usuario.
3. Lee L2: `<HUB>/memory/projects/<slug>/PROJECT.md` y `DECISIONS.md` si existen.
   El slug es el nombre del repo en minúsculas. Si no existe, créalo desde `_template/` antes de codear.

## 2. Worktree (si el proyecto no es este hub)

- Crea el worktree con la herramienta de worktrees (`worktree_create`) con nombre
  `<slug>-<tarea-corta>`; queda en `<HUB>/worktrees/<nombre>` por config global.
- Mueve la sesión a ese directorio (`session.move`) y trabaja ahí.
- Nunca hagas el cambio en el checkout principal del proyecto: el worktree ES el entregable revisable.
- Si el repo no es git o ya estás en el worktree correcto, sigue sin crear otro.

## 3. Delegación

Orquesta, no lo hagas todo tú:

1. `explorer` — localizar código, arquitectura, dónde va el cambio. Solo lectura.
2. `researcher` — solo si hace falta documentación/web. Solo lectura.
3. `implementer` — implementar el cambio acotado, con tests si el proyecto los tiene.
4. `tester` — correr build/test/lint reales y reportar salida exacta. No edita.
5. `reviewer` — revisar el diff contra lo pedido y contra los guards. No edita.

**En batches, nunca de uno en uno si no hay dependencia.** Los subagentes corren en
background y el orquestador sigue trabajando mientras tanto; el reporte de cada uno
llega al terminar. Patrones:

- Apertura: un `explorer` por área/pregunta + `researcher` si hace falta web, lanzados en el mismo turno.
- Implementación: un `implementer` por cambio acotado; varios a la vez solo con archivos disjuntos (compartidos = uno solo).
- Verificación: `tester` + `reviewer` en paralelo sobre el mismo diff.
- Cierre: `push-reviewer` solo y secuencial, sobre el HEAD final.

Prohibido el bucle "lanzo uno, espero, lanzo otro" para independientes. Si va secuencial, el orquestador nombra la dependencia que lo obliga.
Toda tarea delegada se describe con: objetivo, archivos probables, criterio de aceptación y qué NO tocar.

## 4. Reporte de avance (L1)

Escribe/actualiza `<HUB>/reports/<slug>/<worktree>.md`:

```md
# <tarea>
- Worktree: <HUB>/worktrees/<nombre>
- Estado: en curso | bloqueado | listo para revisión
- Hecho: ...
- Verificación: comando exacto + resultado
- Riesgos/guards activados: ...
- Siguiente paso: ...
```

Actualízalo en cada hito, no solo al final. En el chat final: ruta del worktree,
`git diff --stat`, qué verificaste y cómo revertir (el worktree se borra sin tocar la rama base).

## 5. Memoria al cerrar (L2/L3)

- L2: actualiza `PROJECT.md` (estado, comandos descubiertos) y `DECISIONS.md` (decisiones con fecha y porqué).
- L3: solo hechos estables sobre el usuario/proyectos → grafo MCP (`create_entities`/`add_observations`) o `MEMORY.md`.
- Episodios sueltos: `memory/episodic/AAAA-MM-DD-<slug>.md` (1 por sesión larga, opcional).
- Nunca guardes secretos, tokens ni contenido de `.env`.

## 6. Gate pre-push (obligatorio)

Antes de cualquier `git push`: lanza `push-reviewer` y espera su veredicto.
Es escéptico por diseño: ignora el resumen del implementador como evidencia,
contrasta cada afirmación contra el diff y corre los tests él mismo.
Solo con `verdict: approved` escribe el sello
`reports/<basename-worktree>/.review-stamp.json` (ligado al HEAD, <24 h);
el plugin `safety.ts` bloquea cualquier push sin ese sello.
Si pide cambios: implementer corrige → tester verifica → push-reviewer
re-revisa desde cero (máx. 2 rondas; luego se pregunta al usuario).

## 7. Guards (resumen; el detalle manda en profile.md)

Modos: `autonomous` (basic, default) pregunta en push/clean/merge/rm/fuera-del-proyecto;
`autonomous-extreme` no pregunta nada de eso. El piso duro (policies, plugin, gate
pre-push, secretos) es idéntico en ambos y ningún agente lo puede levantar.

- Deny duro (policy + plugin): sudo, rm recursivo, dd/mkfs, chmod 777, push --force/a main, reset --hard, curl|bash, .env/claves, DROP/TRUNCATE.
- Ask: push normal, deploy, shell fuera de allowlist, acceso fuera del proyecto (excepto este hub).
- Si un guard te bloquea algo legítimo, dilo explícitamente y propón la excepción exacta; no lo rodees con otro comando.

## 8. Cristalización en skills (framework `skill-creator`)

Al cerrar, evalúa si la tarea repitió un procedimiento ya presente en reportes/L2/episodios
(≥2 ocurrencias citables) y si cumple los 4 criterios (repetida, estable, verificable,
generalizable — detalle en la skill `skill-creator`, `references/criterios-cristalizacion.md`).

- Cumple → lanza el subagente `skill-smith`: borrador en `<HUB>/skill-drafts/<id>/`
  con el validador en PASS. Presenta evidencia + borrador al usuario.
- Repite pero no cumple → regístrala como candidata en `memory/global/SKILLS.md`.
- Petición explícita (`/skill <idea>`) → salta el umbral de repetición, no el patrón ni la puerta.
- **Promoción solo con OK explícito del usuario**: mover a `.opencode/skills/<id>/`, symlink global,
  catálogo y grafo. Sin OK, la skill sigue siendo borrador invisible para el modelo.

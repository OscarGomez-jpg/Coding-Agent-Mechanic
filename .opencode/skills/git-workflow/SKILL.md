---
name: git-workflow
description: "Flujo oficial único de commit y push: pre-check, stageo por ruta, escaneo de privacidad, tests, commit, gate push-reviewer con sello y un único ask en el push (modo basic; el merge de PR conserva el suyo). Úsala cuando el usuario pida 'commiteá esto', 'hacé push', 'subilo', 'prepará un PR', 'revisá antes de pushear', 'git workflow' o 'flujo de commit/push'. Garantiza: sello approved sobre el HEAD exacto y el remoto coincidiendo con HEAD tras el push."
---

# Git workflow — commit y push con un único ask en el push

## Cuándo usarla

- Disparadores: "commiteá esto", "hacé push", "subilo", "prepará un PR",
  "revisá antes de pushear", "git workflow", "flujo de commit/push", o
  cualquier pedido de cerrar una tarea con commit/push.
- Objetivo: UN solo punto de fricción controlado en el commit/push.
  El git local ya está permitido sin preguntar; en modo basic hay
  un único ask, al final, para el push, con toda la evidencia junta
  (nada de approve comando por comando); el merge de PR conserva su
  propio ask en basic (paso 9). En modo extreme, directo con el
  mismo gate.
- Complementa a autonomous-work: en lo referido a commit/push/PR manda
  esta skill; el gate §6 de aquella queda detallado acá y en
  references/gate-pre-push.md, la referencia de esta skill.
- NO usarla cuando: solo hay que leer estado (git status/log/diff sin
  commit ni push) → alcanza el comando directo; ni para reescribir
  historia, revertir commits pusheados o forzar ramas → eso se escala
  al usuario (ver Guards), no se improvisa acá.

## Entradas

Todo lo específico de un proyecto entra por acá, nunca hardcodeado;
default: leer de memory/projects/<slug>/PROJECT.md (L2 del proyecto).

- Repo/worktree (toplevel): "git rev-parse --show-toplevel". En tareas
  delegadas es el worktree asignado, nunca el checkout principal.
- Rama base y rama destino: de L2/PROJECT.md; destino jamás
  main/master (deny duro). El nombre del remoto sale de
  "git remote -v" (default habitual: origin).
- Modo: basic (agente autonomous, default, con asks) o extreme
  (agente autonomous-extreme, sin asks); mismo piso duro y mismo gate.
- ¿Hay remote? Verificar con "git remote -v". Sin remote: se commitea
  local y se reporta "sin push posible", sin inventar un push.
- ¿Hay gh? Verificar con "gh --version" y, si está instalado, con
  "gh auth status". Si falta gh o autenticación: detenerse antes del paso
  PR, dejar rama y commits listos, y avisar; nunca inventar que el PR
  se creó.
- Estilo de commits del repo: leer "git log --oneline -8" primero y
  seguir el patrón observado. Si el repo usa conventional-commits, se
  usa ese; si no, el patrón por defecto de esta skill es
  "<ámbito>: <resumen en español, minúscula inicial, sin punto final>".
- Comando exacto de tests del repo: de L2/PROJECT.md; si no consta,
  lo determina el tester y queda registrado en el reporte L1.
- Memoria a consultar antes: L2 del proyecto, memory/global/profile.md
  (modos, guards, gate), el reporte L1 de la tarea y, si existe, el
  sello previo en <HUB>/reports/<basename-toplevel>/.review-stamp.json (ruta absoluta bajo el hub).

## Procedimiento

El orden es canónico y no se permuta: un commit nuevo invalida el
sello, por eso el commit va ANTES del gate y el push es lo último.

1. Pre-check en el worktree asignado (nunca sobre el checkout principal
   en tareas delegadas): "git status --porcelain -b",
   "git branch --show-current", "git diff --stat", "git remote -v".
   Verificación: rama y destino claros, sin main/master como destino.
2. Alcance: stagear SOLO archivos de la tarea, por ruta explícita
   ("git add <ruta> <ruta>"). Prohibido "git add -A" / "git add ." a
   ciegas: el hub compartido tiene archivos sucios de sesiones
   paralelas (se ve en el git status del paso 1). Archivos ajenos
   sucios: no tocarlos, no hacer stash sin pedirlo.
   Verificación: "git diff --cached --stat" solo contiene la tarea.
3. Escaneo de privacidad/secretos ANTES de commitear, sobre
   "git diff --cached": lee references/escaneo-privacidad.md y corre
   sus 4 conteos; todos deben dar 0. Si hay hit: sacar el archivo del
   commit ("git restore --staged <ruta>"), corregir y parar — caso real
   en el Ejemplo. Nunca commitear un hit "para revisar después".
4. Tests antes del commit: el subagente tester ejecuta el comando
   exacto del repo y reporta comando + salida; en paralelo, el
   subagente reviewer revisa diff y guards. Ojo: reviewer no es el
   gate (es revisión general, sin sello). Sin tests verdes no hay
   commit "listo para push".
5. Commit: lo ejecuta el orquestador (agente primario del modo), no
   el implementer —este deja el árbol listo; el orquestador commitea
   tras la evidencia de los pasos 3-4—. Mensaje según el estilo leído
   primero); un commit por unidad lógica; cuerpo solo si el repo lo
   acostumbra. Verificación: "git log -1 --oneline" muestra el mensaje
   esperado y no quedan cambios de la tarea sin stagear (los archivos
   ajenos sucios del paso 2 siguen ahí, intactos).
6. Gate: lanzar el subagente push-reviewer SOLO, sobre el HEAD final
   ya commiteado. Él falsifica las afirmaciones contra el diff, corre
   los tests él mismo, repite el escaneo de privacidad sobre
   "git diff <base>..HEAD" y escribe el sello
   <HUB>/reports/<basename-toplevel>/.review-stamp.json
   (bajo el hub, no junto al toplevel; es el único archivo que
   push-reviewer puede editar, el resto de edit le está denegado).
   Lee references/gate-pre-push.md para el esquema del sello y la
   recuperación. Nunca approved por fe: si no pudo verificar algo,
   su verdict es blocked, no un sí cortés.
7. Push: SOLO el orquestador (agente primario del modo: autonomous
   en basic, autonomous-extreme en extreme), tras approved, con el
   patrón "git push <remoto> HEAD:<rama>" (nunca a main/master,
   nunca --force/-f). Modo basic: UN único ask acá, presentando
   junto: "git diff --stat" contra la base, salida de tests (tester y
   push-reviewer), verdict y HEAD del sello, rama destino y resultado
   del escaneo (0). Modo extreme: directo, sin ask.
   implementer/tester/reviewer/push-reviewer NUNCA pushean
   (deny de push en sus permisos).
8. Verificación post-push: "git ls-remote <remoto> <rama>" debe coincidir
   con "git rev-parse HEAD" (hash completo). Actualizar el reporte L1
   (reports/<slug>/<worktree>.md) con el resultado. La limpieza del
   worktree ("git worktree remove") ocurre solo cuando el usuario
   mergea o lo indica; nunca automática y destructiva.
9. PR (solo si el repo trabaja por PR y hay gh, ver Entradas): tras
   pushear la rama, "gh pr create" (allow), "gh pr view" /
   "gh pr checks" (allow). Merge: en basic = ask; en extreme =
   directo pero solo con checks verdes. Sin gh: no se crea nada, se
   deja la rama lista y se avisa (ver Entradas).
10. Cierre: reporte L1 actualizado con estado, verificación exacta,
    riesgos y siguiente paso; resumen en chat con ruta del worktree y
    "git diff --stat". Si el push quedó blocked, el cierre lo dice
    así, con el motivo del sello.

## Criterios de aceptación

- Escaneo de privacidad en 0 en ambas etapas: los 4 conteos de
  references/escaneo-privacidad.md sobre "git diff --cached" (antes
  del commit) y sobre "git diff <base>..HEAD" (antes del push) → 0.
- "git log -1 --oneline" → mensaje en el estilo del repo, una unidad
  lógica por commit.
- Existe <HUB>/reports/<basename-toplevel>/.review-stamp.json con
  verdict approved, head == "git rev-parse HEAD", worktree ==
  toplevel y timestamp a menos de 24 h (esquema completo en
  references/gate-pre-push.md).
- "git ls-remote <remoto> <rama>" (hash completo) ==
  "git rev-parse HEAD".
- Tests verdes corridos dos veces con evidencia: por tester (antes
  del commit) y por push-reviewer (en el sello).
- Si algo no se pudo ejecutar (sin remote, sin gh para el PR, sello
  changes_requested/blocked tras 2 rondas), la skill termina en
  blocked reportado con rama/commits listos — nunca en "pusheado" o
  "PR creado" declarado sin evidencia.

## Guards y límites

- Deny duro irrevocable (policies + plugin safety.ts, ni con sello
  ni en extreme; lista no exhaustiva, detalle en
  memory/global/profile.md): "git push --force"/-f/+HEAD:, push a
  main/master, "git reset --hard", rm recursivo, sudo, curl a bash,
  leer/editar .env/claves. Único camino ante un bloqueo legítimo: explicarle el
  bloqueo al usuario y proponerle la excepción exacta; jamás rodearlo
  con otro comando (ni reintentos tras un bloqueo del plugin sin nueva
  revisión, ver references/gate-pre-push.md).
- .env, claves y datos personales (teléfonos, emails, direcciones,
  documentos) fuera de todo commit. Los scripts interiores no los
  escanea el permiso de shell: por eso el escaneo va sobre el diff
  (paso 3), no sobre los comandos.
- Nunca: "git add -A"/"git add ." a ciegas en repo compartido; pushear
  desde subagentes que no son el orquestador; commitear después del
  sello sin re-revisar; borrar worktrees sin que el usuario lo indique;
  stash de cambios ajenos sin pedirlo.
- Escalar al usuario cuando: el sello pide cambios dos veces; un hit
  de privacidad no se puede retirar sin romper la tarea; el destino
  pedido es main/master; el repo exige PR y no hay gh; no hay
  remote configurado.
- Memoria que toca: lee L2/L3 y reportes previos; escribe el reporte
  L1 de la tarea y (vía push-reviewer) el sello en reports/. No
  escribe L3 salvo hecho estable que decida el orquestador al cerrar.

## Ejemplo

Trabajado sobre `<proyecto>` (reportes en `reports/<slug>/`):

- Push 1 (`reports/<slug>/<worktree>.md`): push-reviewer approved
  sobre el HEAD final (tests corridos por el revisor, escaneo limpio) →
  `git push origin HEAD:<rama>` → verificado con
  `git ls-remote origin <rama>` = hash completo de HEAD.
- Push 2: push sobre un HEAD posterior tras una ronda 1
  `changes_requested` (una afirmación del resumen no coincidía con el
  diff, corregida) y ronda 2 `approved` con los tests corridos por el
  revisor; verificado con `git ls-remote`. En un commit intermedio un
  dato personal fue retirado antes de commitear: nunca se pusheó y se
  verificó por grep que no está en HEAD (el dato en sí no se reproduce
  acá).
- Estilo de commits del repo: leer `git log --oneline -8` y seguir el
  patrón observado; si es `<ámbito>: <resumen en español, minúscula
  inicial, sin punto final>`, ese es el patrón a usar.

## Errores comunes

- Pushear antes de commitear (o commitear tras el sello) → el sello es
  de otro HEAD y el plugin bloquea ("el sello es de otro commit").
  Arreglo: commit primero, gate después, siempre; commit nuevo =
  re-revisión desde cero.
- Pedir approve comando por comando en modo basic → fricción sin
  control. Arreglo: todo el git local corre sin preguntar; el único
  ask es el push, con el bundle de evidencia del paso 7.
- "git add -A" en repo compartido → entran archivos ajenos de sesiones
  paralelas. Arreglo: stageo por ruta explícita y
  "git diff --cached --stat" antes de escanear.
- Asumir que gh existe → el paso PR falla o, peor, se inventa un PR
  creado. Arreglo: "gh --version" en Entradas; sin gh, rama lista y
  aviso.
- Reintentar el push tras un bloqueo del plugin safety.ts →
  insistir no cambia el verdict. Arreglo: leer el motivo, corregir,
  commit nuevo si aplica y re-lanzar push-reviewer
  (references/gate-pre-push.md).
- Confundir reviewer con push-reviewer → el primero revisa diff y
  guards en paralelo antes del commit, sin sello; el segundo es el
  gate único, solo, sobre el HEAD final, y escribe el sello.
- Escanear solo antes del push → un secreto commiteado ya ensució la
  historia local. Arreglo: escanear dos veces, "git diff --cached"
  antes del commit y "git diff <base>..HEAD" antes del push.

## Origen (memoria)

Cristalizada a partir de una petición explícita de un flujo oficial
único de commit/push, sin approve comando por comando — vía petición,
salta el umbral de repetición; la evidencia es el patrón repetido de
pushes con escaneo, sello del gate y verificación remota en
`reports/<slug>/`:

- `reports/<slug>/<worktree>.md` — pushes reales con el mismo patrón
  (escaneo limpio → sello approved → `git push origin HEAD:<rama>` →
  `git ls-remote` verificado; un dato personal fue retirado antes de
  commitear en un commit intermedio).
- `memory/global/profile.md` — sección «Dos modos de agente» (modos
  basic/extreme y piso común); sección «Modo de trabajo elegido»
  (datos personales = sensibles, escanear antes de commit/push);
  sección «Guards duros»; sección «Guards por defecto» (shell libre por
  defecto, git local completo permitido, asks restantes); sección
  «Gate pre-push» (sello ligado a HEAD).
- `memory/global/MEMORY.md` — sección «Hechos estables» (privacidad
  reforzada y escaneo del diff; todo push pasa por push-reviewer y su
  sello; dos modos con mismo piso duro y mismo gate).
- `.opencode/skills/autonomous-work/SKILL.md` — §6 Gate pre-push
  (esta skill detalla ese §6).
- En la config global de ejemplo, ver `examples/` — asks (push, clean,
  merge de PR, rm), deny de force/main/master/reset --hard y allow de
  `gh pr create/view/list/checks/status/diff`; y
  `examples/plugins/safety.ts` — condiciones del sello que bloquean el
  push (verdict, HEAD exacto, worktree, <24 h).
- `git log --oneline -8` del repo — estilo de commits a seguir (p. ej.
  `<ámbito>: <resumen>` si ese es el patrón observado).
- Verificación de entorno: `gh --version`; si falta gh, el paso PR se
  detiene sin gh.

Los 4 criterios: repetida (pushes reales con el mismo patrón
en `reports/<slug>/` + petición explícita), estable (los pasos no
cambiaron entre ocurrencias; lo variable entra por Entradas),
verificable (`git ls-remote` == HEAD, sello approved ligado
al HEAD, escaneos en 0) y generalizable (repo, ramas, modo,
tests y estilo de commits son parámetros de Entradas, sin rutas de
un solo proyecto hardcodeadas).

# Perfil del usuario y guards

Fuente de verdad de preferencias y límites. Si algo aquí cambia, hay que
reflejarlo también en tu config global de OpenCode, `opencode.jsonc` (policies +
permissions; ver `examples/`), en el plugin `safety.ts` y en el MCP graph.

## Usuario

<!-- Completá con tus datos: sin secretos ni datos sensibles. -->
- Nombre: `<TU_NOMBRE>`
- Rol: `<tu rol>`
- Idioma de trabajo: `<tu idioma>`
- Prefiere delegar y revisar en worktree, no vigilar cada comando.

## Dos modos de agente

- **`autonomous` = BASIC (default):** el de los frenos. Pregunta en push, `git clean`,
  merge de PR, `rm` simple y acceso fuera del proyecto. Shell dentro del proyecto libre.
- **`autonomous-extreme` = EXTREME:** sin asks (push con gate, merge, clean, rm y fuera
  del workspace liberados; contención propia: no destruir fuera del proyecto). Se activa
  con el selector de agentes en la TUI o `/modo-extremo`; se vuelve con `/modo-basic`.
- **El piso es el mismo en ambos** y no lo levanta ningún agente (vive en policies +
  plugin + deny de secretos): sudo, rm recursivo, dd/mkfs, chmod 777, push --force/a
  main, reset --hard, curl|bash y curl con datos, DROP, docker rm, terraform destroy,
  kubectl delete, `.env`/claves. El gate `push-reviewer` también aplica en extreme.

## Modo de trabajo elegido

- **Autonomía: con frenos.** El agente edita, ejecuta tests/build y comandos
  rutinarios sin preguntar. Pregunta (ask) en: push normal, deploy, borrar
  fuera del worktree, tocar `.env`/secretos directamente, red externa nueva,
  y los movimientos críticos definidos en «Guards por defecto».
- **Memoria en este hub:** `<HUB>/` guarda memoria, reportes y worktrees de
  todos los proyectos. La config/agentes/comandos que lo activan en cualquier
  proyecto son los de tu config global de OpenCode (ver `examples/`).

- **Datos personales = sensibles**: teléfonos, emails, direcciones y documentos se tratan como secretos: nunca van a repos, reportes, memoria ni artefactos commiteables (pedido explícito). Antes de commit/push, escanear el diff en busca de datos personales.

## Guards duros (deny siempre, ni preguntando)

Aplicados en 3 capas: `policies` (tool.use) en opencode.jsonc > plugin
`safety.ts` > permisos por agente.

- `sudo`, `rm -rf/-fr/-r`, `dd`, `mkfs*`, `chmod 777` (incl. -R)
- `git push --force` / `-f`, push a `main`/`master`, `git reset --hard`
- `curl|wget` pipe a `bash|sh|zsh`
- Leer/editar `.env`, `*.env.*` (excepto `.env.example` al leer), claves
  SSH (`~/.ssh`, `id_rsa`, `id_ed25519`), `*.pem`
- SQL destructivo vía shell: `DROP TABLE/DATABASE`, `TRUNCATE`
- `shutdown`, `reboot`, `poweroff`, fork bomb

## Guards por defecto (ask)

- Shell dentro del proyecto: **libre por defecto** (default invertido):
  scripts chiquitos de implementación (`.venv/bin/*`, `npx`, `bash ./x.sh`, `node -e`…)
  corren sin preguntar mientras no haya movimiento crítico, que lo cortan las policies,
  los deny de secretos/curl-datos y el plugin. El ejemplo mínimo
  (`examples/opencode.global.jsonc`) trae shell libre dentro del proyecto
  (`shell: * allow`) con frenos al final y el deny duro; no trae una allowlist
  explícita. Lo habitual —git local completo (init/clone/checkout/commit/fetch/
  merge/tag/reset no-hard…), `gh pr` crear/consultar/`checks`, unix típico dentro
  del proyecto (`grep`, `cp`, `mv`, `cat/head/tail`, `mkdir`, `chmod` no-777, `tar`,
  `jq`…) y curl/wget de lectura (subir datos con curl = deny)— corre sin preguntar
  por ese shell libre, salvo los frenos. Una allowlist de shell más fina es una
  opción que el lector puede agregar sobre ese piso (ver `examples/README.md`).
  Fuera del proyecto sigue mandando `external_directory: ask`, así que `cp`/`mv`
  con archivos ajenos preguntan. Siguen en ask: push (gated), `git clean`,
  `gh pr merge`, `rm` simple. Detalle en el bloque `permissions` de tu config
  global (ver `examples/opencode.global.jsonc`).
- Acceso fuera del proyecto (`external_directory`), excepto este hub
  (`<HUB>/*`, permitido para leer/escribir memoria).
- Push normal a ramas distintas de main/master.

## Gate pre-push

Ningún `git push` del agente sale sin pasar por el subagente `push-reviewer`,
que no cree el resumen del implementador: falsifica cada afirmación contra
el diff, corre los tests él mismo y emite un sello
(`reports/<worktree>/.review-stamp.json`) con verdict + HEAD + evidencia.
El plugin `safety.ts` bloquea el push si el sello falta, no es `approved`,
es de otro HEAD/worktree o tiene >24 h. Veredicto negativo → implementar
corrige y se re-revisa (máx. 2 rondas, luego se pregunta). Push a
main/master y --force siguen en deny duro aunque haya sello.

## Skills: framework de cristalización

Toda skill nueva sigue el patrón fijo de la skill `skill-creator`
(frontmatter con disparadores, secciones obligatorias, ≤400 líneas,
detalle en `references/`, validador mecánico `scripts/validate_skill.py`).

- **Se concretan desde la memoria**: si al cerrar una tarea el procedimiento
  aparece por 2ª vez con evidencia citable y cumple repetida/estable/
  verificable/generalizable, el subagente `skill-smith` deja el borrador en
  `skill-drafts/`; si no alcanza, queda como candidata en
  `memory/global/SKILLS.md`. A pedido explícito (`/skill`), se redacta directo.
- **Puerta humana**: sin OK explícito del usuario no hay skill activa,
  aunque el validador dé PASS. Catálogo en `memory/global/SKILLS.md`.

## Bug conocido del harness: `steps` + tool_choice

Los subagentes custom llevaban `steps:`. Al agotarlos, el paso final de
resumen usa `tool_choice=none` y algunos providers lo rechazan
(`only "auto" is supported for tool_choice`) → la sesión muere en `failed` **con
el trabajo hecho pero sin reporte**. Fix: ningún subagente del hub define
`steps:` — no volver a ponerlo sin verificar que el provider acepte
`tool_choice=none`. Si una sesión larga "falla instantánea" al volver al padre,
sospechar esto antes que al agente.

## Flujo por proyecto

1. Leer memoria: global (este archivo + MEMORY.md + grafo MCP) y
   `memory/projects/<slug>/PROJECT.md`.
2. Si el trabajo es sobre otro proyecto: crear worktree en
   `<HUB>/worktrees/<nombre>` y mover la sesión ahí.
   Nunca trabajar sobre el checkout principal si hay tarea que delegar.
3. Delegar: explorer (buscar) → implementer (código) → tester (verificar)
   → reviewer (revisar), orquestado por el agente `autonomous`.
4. Reportar avance en `<HUB>/reports/<slug>/<worktree>.md`
   y resumen final en chat con ruta del worktree + `git diff --stat`.
5. Guardar memoria nueva: PROJECT.md/DECISIONS.md del proyecto y, si es
   un hecho estable sobre el usuario, en el grafo MCP / MEMORY.md.

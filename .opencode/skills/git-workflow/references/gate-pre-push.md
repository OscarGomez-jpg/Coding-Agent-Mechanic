# Gate pre-push: sello de push-reviewer y recuperación

El gate es parte obligatoria del flujo (paso 6 de git-workflow):
SOLO el subagente push-reviewer, SOLO sobre el HEAD final ya
commiteado. Falsifica cada afirmación del resumen contra el diff,
corre los tests él mismo y repite el escaneo de privacidad. Si no
pudo verificar algo, su verdict es blocked: nunca approved por fe.

## Sello: ruta y esquema completo

Ruta: <HUB>/reports/<basename-toplevel>/.review-stamp.json
(absoluta, bajo el hub —no junto al toplevel del repo—;
<basename-toplevel> es el basename de "git rev-parse --show-toplevel").

    {
      "verdict": "approved",
      "worktree": "<toplevel exacto>",
      "head": "<hash completo del HEAD>",
      "reviewer": "push-reviewer",
      "timestamp": "<ISO 8601>",
      "checks": ["<afirmación contrastada> -> <comando exacto y salida>"],
      "findings": []
    }

Valores posibles de verdict: approved, changes_requested, blocked.
Ejemplo: `<HUB>/reports/<basename-toplevel>/.review-stamp.json`
(checks con comando + salida por afirmación, findings vacío).

Contenido mínimo esperado de checks: HEAD y árbol limpios de la
tarea, alcance del diff contra la base, tests corridos por el
revisor con salida, conteos del escaneo de privacidad en 0
(references/escaneo-privacidad.md) y ausencia de .env/claves.

## Qué exige el plugin (bloquea el push si falta)

El plugin safety.ts (ver `examples/plugins/safety.ts`) deja pasar el push solo si:
existe el archivo y parsea como JSON; verdict == approved;
head == "git rev-parse HEAD" exacto; worktree == toplevel exacto;
y timestamp válido con antigüedad entre 0 y 24 h. Cualquier desvío
bloquea con un mensaje que nombra la causa; ese mensaje es el
diagnóstico, no un obstáculo para rodear.

## Recuperación

- Falta el sello → no se lanzó el gate sobre este HEAD: lanzar
  push-reviewer (paso 6). No pushear "para probar".
- Expirado (>24 h, o timestamp inválido/futuro) → re-lanzar
  push-reviewer sobre el mismo HEAD si nada cambió; sello nuevo.
- HEAD movido (commit nuevo tras el sello) → el sello quedó viejo:
  correcciones → commit nuevo → push-reviewer re-revisa desde cero
  y emite un sello nuevo que reemplaza al anterior.
- Worktree distinto → el sello es de otro toplevel (p. ej. se trabajó
  en el checkout principal): re-lanzar desde el toplevel correcto
  ("git rev-parse --show-toplevel") y verificar la ruta del sello.
- verdict changes_requested o blocked → leer findings; implementer
  corrige, tester re-verifica, commit nuevo, push-reviewer
  re-revisa desde cero. Máx. 2 rondas; luego se pregunta al usuario.
- Tras un bloqueo del plugin: NO reintentar el push sin nueva
  revisión, aunque la causa parezca menor. La re-revisión es la
  única vía de vuelta.

## Ejemplo de ronda real

En `<proyecto>` (`reports/<slug>/<worktree>.md`): ronda 1
`changes_requested` por una afirmación del resumen que no coincidía
con el diff → corrección acotada → commit nuevo → ronda 2 `approved`
(tests corridos por el revisor, escaneo limpio) → push verificado con
`git ls-remote`. La ronda 2 re-verificó todo desde cero, no solo el
delta.

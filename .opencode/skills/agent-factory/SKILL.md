---
name: agent-factory
description: "Guía la creación de un agente autónomo nuevo en otra área desde el molde agent-area (checklist de decisiones, deny list, verificación, aislamiento, MCP solo-lectura y piloto tabletop). Úsala cuando el usuario pida 'crea un agente autónomo para X', 'nuevo agente para otra área', 'haz un SRE autónomo' o 'estrena un área con el molde'. Garantiza: borrador sin placeholders, sin steps:, con piso duro y piloto sin efectos reales, sin promover sin OK."
---

# Agent Factory — fábrica de agentes autónomos por área

## Cuándo usarla

- Disparadores: "crea un agente autónomo para X", "nuevo agente para otra área",
  "haz un SRE autónomo", "estrena un área con el molde `agent-area`", o al
  instanciar `templates/agent-area/` para un dominio nuevo (código → otro).
- NO usarla cuando: ya existe el agente del área y solo hay que ejecutar una
  tarea en él → usar ese agente/`autonomous-work`; ni para crear una skill
  suelta → skill `skill-creator`; ni para documentar un solo proyecto → su L2.

## Entradas

- `{{AREA}}` (id kebab del área) y `{{AREA_TITLE}}`: los decide el usuario;
  nunca se inventan si faltan — se preguntan.
- `{{DOMAIN_OBJECT}}`: sobre qué trabaja el área (repo, sistema, dataset…).
  Default: leer de `memory/projects/<slug>/PROJECT.md` (o la ficha que haga
  de equivalente en el dominio, p. ej. `SYSTEM.md` en SRE).
- `{{WORKSPACE_UNIT}}`: unidad aislada por encargo (worktree git, carpeta del
  encargo, entorno de réplica…). Default: decisión de la checklist, paso 3.
- `{{DENY_VERBS}}`: verbos destructivos del dominio que jamás se ejecutan.
- `{{VERIFY_CMDS}}`: señal/comando que prueba "quedó bien" sin la palabra del ejecutor.
- `{{HUB}}`: raíz del repo hub clonado, ruta absoluta (donde vive
  `templates/agent-area/`); se reemplaza en el `opencode.jsonc` del molde.
- Molde: `<HUB>/templates/agent-area/` (su `README.md` es la fuente).
- Memoria a consultar antes: `<HUB>/README.md` (modos basic/extreme,
  guards 3 capas, gate pre-push), `memory/global/profile.md` y
  `memory/global/MEMORY.md` (modos, gate, skills/cristalización, bug `steps`),
  la skill `autonomous-work` y la flota en `~/.config/opencode/agents/`.
- Decisión de modo (basic/extreme), herramientas/MCP disponibles (solo-lectura
  primero) y criterio del piloto: salen de la checklist de `references/checklist-decisiones.md`.

## Procedimiento

1. **Confirma el encargo y el freno**: área nueva + objeto + que NO toca
   producción/sistemas reales hasta pasar el piloto. Si falta el área, el
   objeto o el título: pregunta, no rellenes por tu cuenta.
   Verificación: frase del usuario citada en el reporte del borrador.
2. **Lee la evidencia del hub** antes de copiar nada:
   `test -f <HUB>/templates/agent-area/README.md <HUB>/memory/global/profile.md <HUB>/.opencode/skills/autonomous-work/SKILL.md`
   y el `README.md` del molde. De ahí salen modos, guards y la regla de oro.
3. **Completa la checklist de decisiones ANTES de copiar** — lee
   `references/checklist-decisiones.md` y rellena sus 6 decisiones:
   autonomía basic/extreme, deny list del dominio, verificación, unidad de
   aislamiento, herramientas/MCP solo-lectura primero, piloto tabletop.
   Sin deny list ni verificación definidos: PARA y escala; no se instancia.
   Verificación: tabla de decisiones escrita en el borrador (6/6).
4. **Mapea la flota genérica a roles del área** — lee
   `references/mapeo-flota.md` y produce la tabla área→rol (orquestador,
   especialista solo-lectura, ejecutor, verificador, revisor escéptico).
   Verificación: cada rol genérico tiene exactamente un rol del área (o se
   declara fusionado con motivo, como `reviewer`+`push-reviewer` en SRE).
5. **Instancia el molde en staging, nunca activo**:
   `cp -R <HUB>/templates/agent-area <destino-concepto>` y
   reemplaza TODOS los placeholders (`{{AREA}}`, `{{AREA_TITLE}}`,
   `{{DOMAIN_OBJECT}}`, `{{WORKSPACE_UNIT}}`, `{{DENY_VERBS}}`, `{{VERIFY_CMDS}}`,
   `{{HUB}}`).
   Verificación: `grep -Rn '{{' <destino-concepto>` → sin resultados (fuera del molde origen).
6. **Escribe los agentes del área** desde `templates/agent-area/agents/`
   (primary, specialist-readonly, executor, verifier, reviewer) con el mapeo
   del paso 4: descriptions con disparadores, `mode` correcto, permissions
   mínimas (solo-lectura niega `edit`; nadie lanza subagentes salvo el primary).
   **Regla de oro: ningún agente define `steps:`** — bug `tool_choice=none`
   (ver Errores comunes). Verificación:
   `grep -Rn '^steps:' <destino-concepto>/agents/` → sin resultados.
7. **Fija los guards en 3 capas, fusionando (no pisando) la config global**:
   policies (piso duro del dominio + secretos), plugin `safety.ts` y permisos
   por agente; el snippet `opencode.jsonc` del molde se fusiona, jamás reemplaza
   el global. Basic pregunta en efectos externos; extreme no pregunta — **el
   piso duro es idéntico y no lo levanta ningún agente**. MCP y credenciales:
   solo-lectura primero, credenciales por `{env:NOMBRE}`/OAuth, nunca en
   archivos del agente. Verificación: deny list presente en las 3 capas y
   checklist §Guards de `references/checklist-decisiones.md` marcada.
8. **Crea la memoria del área**: `AGENTS.md` (protocolo siempre cargado),
   `memory/projects/_template/` con la ficha del objeto (`PROJECT.md` o su
   equivalente) + plantilla de reporte de entrega, y grafo/entidad del área
   solo si se promueve. Sin secretos ni datos personales en ningún archivo.
9. **Piloto tabletop sin efectos reales** (obligatorio antes de producción):
   tareas sintéticas en la unidad aislada con criterio de aceptación acordado;
   progresión solo-lectura/shadow → asistido → autónomo acotado, cada salto
   con evidencia del anterior. El verificador corre la verificación él mismo
   y el revisor escéptico firma; la palabra del ejecutor no vale.
   Verificación: reporte del piloto con comandos/señales y salida exacta.
10. **Entrega como borrador y presenta**: paquete completo (decisiones,
    mapeo, agentes, guards, memoria, reporte del piloto) + evidencia + qué
    falta para producción. **Promoción solo con OK explícito del usuario**:
    recién entonces va a `~/.config/opencode/agents/`, se fusiona la config
    y se registra en memoria/grafo. Sin OK: queda en staging/`examples/`.

## Criterios de aceptación

- `V=<HUB>/.opencode/skills/skill-creator/scripts; python3 $V/validate_skill.py <HUB>/skill-drafts/agent-factory` → `PASS`.
- `grep -Rn '{{' <destino-concepto>` → sin placeholders sin reemplazar.
- `grep -Rn '^steps:' <destino-concepto>/agents/` → sin resultados (bug `tool_choice`).
- Existe la tabla de las 6 decisiones + el mapeo flota→roles + la deny list del dominio en las 3 capas (policies/plugin/permisos).
- Existe el reporte del piloto tabletop: tarea sintética sin efectos reales, verificación ejecutada por el verifier y veredicto del revisor escéptico.
- Sin OK del usuario NO existe el agente nuevo en `~/.config/opencode/agents/` ni la skill en `~/.config/opencode/skills/`.
- Si algo no se pudo ejecutar, la skill termina en `blocked` reportado, nunca en "listo" declarado.

## Guards y límites

- Nunca: promover/registrar un agente sin OK explícito; levanta el piso duro
  en modo extreme; poner credenciales en archivos; saltar del tabletop a
  producción; rodear un deny con otro comando (se reporta bloqueo y se
  propone la excepción exacta); definir `steps:` en ningún agente.
- Reglas de oro: sin `steps:` (bug `tool_choice`), piso duro no negociable,
  piloto sin efectos reales antes de producción, promoción solo con OK.
- Escalar al usuario cuando: faltan decisiones de la checklist (deny list,
  verificación, aislamiento), el piloto falla, una acción exige un verbo
  deny, o hay ambigüedad irreversible sobre el objeto real.
- Memoria que toca: lee L1/L2/L3 y el molde; escribe solo el staging/borrador
  y, tras promoción aprobada, la memoria del área. Esta skill (como borrador)
  no guarda memoria L3.

## Ejemplo

Sintético/concepto, trabajado el 2026-12-17 sobre el área **SRE**
(`templates/agent-area/examples/sre-concept/`, estado CONCEPTO: no registrado
en `~/.config/opencode/agents/`, sin credenciales, sin tocar sistemas reales):
entradas `{{AREA}}=sre`, `{{DOMAIN_OBJECT}}`=sistema/servicio,
`{{WORKSPACE_UNIT}}`=entorno de réplica/tabletop, `{{VERIFY_CMDS}}`=healthchecks/SLOs
→ mapeo de la flota: `autonomous`→`sre-lead`, `explorer`→`sre-diagnoser` (solo
lectura), `implementer`→`sre-recoverer` (solo allowlist reversible),
`tester`→`sre-verifier`, `reviewer`+`push-reviewer`→`sre-postmortem-reviewer`
→ guards en `guards-sre.md` (deny duro, ask en basic, solo-lectura por default)
→ entrega `INCIDENT.md` con las 3 respuestas: por qué falló / si volverá / si
ya está corregido, cada una falsada → criterio: piloto tabletop propuesto
(2-3 incidentes sintéticos) antes de shadow/real. Es el segundo ejemplo del
molde tras el área de código del hub.

## Errores comunes

- Agente con `steps: 30-60` → al agotarlos, el paso final usa `tool_choice=none`,
  el provider lo rechaza y la sesión muere `failed` con el trabajo hecho pero
  sin reporte (bug documentado 2026-12-17) → quitar `steps:` de todo agente nuevo.
- Copiar el molde y registrarlo directo en `~/.config/opencode/agents/` contra
  producción → falta el piloto; la confianza en el dominio se gana pilotando, no con la copia.
- Reemplazar `opencode.jsonc` global en vez de fusionar el snippet → se pierden
  policies/plugin del hub; el snippet dice "fusionar, no pisar".
- Extreme entendido como "sin piso duro" → los modos cambian los asks, jamás las
  policies deny ni el gate; si un verbo está en deny, ni extreme lo ejecuta.
- Verificador que repite la salida del ejecutor → no verificó nada; tiene que
  correr él mismo `{{VERIFY_CMDS}}` y el revisor escéptico falsificarlo.
- Placeholders `{{...}}` olvidados tras copiar → agente que habla de "{{AREA}}";
  diagnóstico: el grep del paso 5 antes de presentar.
- Credencial/MCP con escritura desde el día 1 → superficie real sin piloto;
  regla: solo-lectura primero, `{env:NOMBRE}`/OAuth, nunca en archivos.
- Promover sin OK porque "el validador dio PASS" → el validador es necesario,
  no suficiente; sin OK explícito no hay agente activo.

## Origen (memoria)

Cristalizada desde la petición explícita del usuario (2026-12-17): "crear la
skill agent-factory del framework skill-creator… la skill debe guiar crear un
agente autónomo nuevo en otra área desde el molde: checklist de decisiones…,
mapeo de la flota genérica a roles del área, reglas de oro (sin steps por el
bug tool_choice, piso duro no negociable, piloto sin efectos reales antes de
produccion, promocion solo con OK)". Vía petición: salta el umbral de
repetición, no el patrón ni el validador. Evidencia de las ≥2 ocurrencias
(instanciaciones del mismo molde: área de código y SRE en concepto):

- `README.md` (2026-12-16) — seteo del hub: modos basic/extreme, guards en 3
  capas, gate pre-push con sello, framework de skills y puerta humana.
- `memory/global/profile.md` (2026-12-16/17) — §Dos modos (piso duro idéntico),
  §Gate pre-push, §Skills/cristalización y §Bug `steps`+`tool_choice` (2026-12-17).
- `memory/global/MEMORY.md` (2026-12-17) — hechos estables: modos, gate
  `push-reviewer`, skills como borrador hasta OK.
- `~/.config/opencode/agents/` (2026-12-16/17) — flota genérica real:
  `autonomous`, `autonomous-extreme`, `explorer`, `researcher`, `implementer`,
  `tester`, `reviewer`, `push-reviewer` (ninguno define `steps:`).
- `.opencode/skills/autonomous-work/SKILL.md` (2026-12-16) — protocolo L4 del
  que el molde generaliza memoria/worktree/delegación/reporte.
- `templates/agent-area/README.md` (2026-12-17) — el molde, sus placeholders,
  la estructura que se copia y la checklist de 6 decisiones previas.
- `templates/agent-area/examples/sre-concept/README.md` + `guards-sre.md` +
  `agents/sre-*.md` (2026-12-17) — segunda instanciación (SRE autónomo en
  concepto): mapeo código→SRE, deny conceptual, piloto tabletop→shadow→asistido,
  entrega por qué falló / si volverá / si ya está corregido.

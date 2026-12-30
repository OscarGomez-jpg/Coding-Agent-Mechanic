# Criterios de cristalización: cuándo la memoria alcanza para una skill

Una skill se **concreta** (se redacta el borrador) cuando se cumple al menos una vía
y los cuatro criterios de calidad. La promoción a skill activa es otra puerta (§Promoción).

## Vías de disparo

1. **Por memoria (automática al cerrar tarea).** Al guardar la memoria L2/L1 de una
   tarea, el orquestador revisa: ¿este procedimiento ya apareció antes?
   Busca evidencia en `reports/` del hub, `memory/projects/*/`, `memory/episodic/`
   y el grafo MCP. Si el patrón aparece en **≥2 tareas** (o ≥2 proyectos), se propone
   cristalizar. La evidencia se cita; sin citas, no hay propuesta.
2. **Por petición explícita.** El usuario pide crear una skill (`/skill <idea>` o en
   lenguaje natural). Salta el umbral de repetición, pero **no** el patrón,
   el validador ni la puerta de promoción.

## Criterios de calidad (los 4, o no se redacta)

1. **Repetida:** ≥2 ocurrencias reales documentadas (o petición explícita).
2. **Estable:** los pasos son sustancialmente iguales entre ocurrencias; lo que cambia
   es parametrizable en `## Entradas`.
3. **Verificable:** existe criterio de aceptación ejecutable (un comando y su salida,
   o artefactos comprobables). Lo no verificable se marca heurística, no procedimiento.
4. **Generalizable:** sin rutas, nombres ni datos de un solo proyecto hardcodeados;
   lo específico entra por Entradas con default "leer de `PROJECT.md`".

Si cumple 1 pero no 3 o 4: se registra como **candidata** en
`memory/global/SKILLS.md` con la evidencia y lo que falta — no se redacta todavía.

## Propuesta (antes de redactar, en trabajo autónomo)

El orquestador presenta, en ≤8 líneas: nombre propuesto, evidencia (rutas+fechas),
los 4 criterios (cumple/no), y qué cubriría la skill. En modo `/skill` a pedido,
esta propuesta se omite y se redacta directo.

## Promoción (puerta humana, siempre)

1. El subagente `skill-smith` redacta SOLO en `<HUB>/skill-drafts/<id>/`
   (no descubierto por OpenCode) y corre el validador. Resultado visible en su reporte.
2. El usuario revisa el borrador. Recién con su OK se promueve:
   mover a `<HUB>/.opencode/skills/<id>/` (canónico en este repo) y, si tu
   instalación lo requiere, enlazarlo desde tu config global de skills;
   registrar en `memory/global/SKILLS.md`
   y guardar el hecho en el grafo MCP.
3. Sin OK explícito no hay promoción, aunque el validador dé PASS. El validador es
   necesario, no suficiente.

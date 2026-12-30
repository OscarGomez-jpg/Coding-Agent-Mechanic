# Checklist de decisiones (antes de copiar el molde)

Rellenar las 6 decisiones ANTES de instanciar templates/agent-area/.
Fuente: templates/agent-area/README.md §"Decisiones que se toman ANTES de
copiar" (2026-12-17). Sin deny list ni verificación: parar y escalar.

## 1. Autonomía: basic o extreme

- BASIC (default): autónomo en lo rutinario dentro del aislamiento; pregunta
  antes de efectos fuera de él, acciones irreversibles y credenciales.
- EXTREME: sin asks; solo pregunta ante ambigüedad irreversible/decisión de producto.
- En ambos: **el piso duro es idéntico** (policies + plugin + deny de secretos)
  y ningún agente lo levanta. Cambio de modo: selector de agentes o
  /modo-extremo · /modo-basic.
- Decisión a escribir: basic | extreme | basic primero, extreme tras piloto.

## 2. Deny list del dominio

- Verbos que JAMÁS, ni preguntando (piso duro en policies): en código, push
  forzado o a main/master, reset destructivo, DROP/TRUNCATE, leer/editar
  .env/claves; en SRE (concepto), borrar datos, parar críticos sin
  aprobación, tocar credenciales, saltar de la réplica al sistema real.
- Verbos que PREGUNTAN en basic (y en extreme se liberan por agente, salvo el gate).
- La deny list vive en 3 capas: policies (tool.use), plugin safety.ts y
  permisos por agente. Si falta en una capa, no está.
- Regla: si una acción exige un verbo deny, se reporta bloqueo y se propone
  la excepción exacta; jamás se rodea con otro comando.

## 3. Verificación

- Comando/señal exacta que prueba "quedó bien" ({{VERIFY_CMDS}}), ejecutada
  por el verificador, no por el ejecutor: tests/build en código;
  healthchecks/SLOs + prueba de no-recurrencia en SRE.
- Sin verificación independiente no hay "listo"/"corregido" declarado.
- Si el fallo parece preexistente, el verificador lo demuestra (base/anterior).

## 4. Unidad de aislamiento

- Qué separa cada encargo del objeto real ({{WORKSPACE_UNIT}}): worktree git
  (código), carpeta por encargo, entorno de réplica/tabletop, namespace…
- Regla: el objeto real no se toca directo; todo trabajo ocurre aislado y
  solo lo ensayado ahí puede pasar al real (y solo lo de la allowlist, si aplica).

## 5. Herramientas / MCP (solo-lectura primero)

- Al principio: MCPs y accesos en solo lectura; escritura solo tras el piloto.
- Credenciales: nunca en archivos del agente ni en la config commiteable;
  {env:NOMBRE} u OAuth vía /mcps.
- Declarar por herramienta: lectura/escritura, a qué aplica, qué deny la corta.

## 6. Piloto tabletop (sin efectos reales)

- Primera tarea sintética en la unidad aislada, con criterio de aceptación
  acordado por adelantado. Progresión (la del ejemplo SRE):
  1. Tabletop: casos sintéticos completos en réplica, entrega auditada.
  2. Shadow: diagnóstico solo-lectura sobre algo no crítico; humano ejecuta.
  3. Asistido: acciones reversibles con aprobación humana por acción.
  4. Autónomo acotado: allowlist reversible + verificación + revisor, con
     kill-switch humano.
- Cada salto exige evidencia ejecutable del anterior. Sin piloto aprobado,
  no hay producción — la confianza en el dominio se gana pilotando.

## Guards (resumen de cierre)

- Sin steps: en ningún agente (bug tool_choice=none, 2026-12-17).
- Piso duro no negociable en basic y en extreme.
- Snippet opencode.jsonc del molde: fusionar, no pisar la config global.
- Sin secretos ni datos personales en agentes, memoria, repos ni reportes;
  escanear el diff antes de entregar.
- Promoción/registro solo con OK explícito del usuario.

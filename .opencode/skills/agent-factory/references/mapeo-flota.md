# Mapeo de la flota genérica a roles del área

La flota genérica del hub (~/.config/opencode/agents/, 2026-12-16/17) es el
punto de partida; el molde templates/agent-area/agents/ ya la trae
generalizada (primary, specialist-readonly, executor, verifier, reviewer).
Se mapea rol por rol — nunca se copia la flota tal cual a otro dominio.

## Tabla de mapeo

| Rol genérico (hub) | Rol en el molde | Qué hace en un área nueva |
|---|---|---|
| autonomous (BASIC, default) | primary | Orquestador: memoria → aísla el encargo → delega en batches paralelos → verifica con evidencia → reporte. Pregunta en efectos externos. |
| autonomous-extreme (EXTREME) | primary variante extreme (si la decisión lo pide) | Mismo orquestador sin asks; mismo piso duro y mismo gate. |
| explorer (+ researcher) | specialist-readonly (uno por frente, en paralelo) | Diagnóstico/lectura sin efectos: evidencia con rutas/señales, hecho vs hipótesis, qué falsaría cada hipótesis. |
| implementer | executor | Ejecuta el cambio/recuperación acotado y reversible ordenado por el primary; no se autoaprueba. |
| tester | verifier | Corre él mismo {{VERIFY_CMDS}} y reporta la salida exacta; no edita. |
| reviewer | reviewer | Escéptico: falsifica al ejecutor durante el desarrollo; solo lectura. |
| push-reviewer | reviewer con gate mecánico (si el área publica) | Escéptico final: no cree el resumen, verifica contra la evidencia y sella o bloquea |

## Ejemplo trabajado: código → SRE en concepto (2026-12-17)

Fuente: templates/agent-area/examples/sre-concept/README.md y sus
agents/sre-*.md. Estado: CONCEPTO, sin registro ni credenciales.

| Código (hub) | SRE (concepto) | Rol |
|---|---|---|
| autonomous / autonomous-extreme | sre-lead | orquesta el incidente |
| explorer | sre-diagnoser | lee logs, métricas, deploys, cambios; línea de tiempo |
| implementer | sre-recoverer | ejecuta recuperación **reversible** de runbook |
| tester | sre-verifier | corre healthchecks/SLOs y prueba recurrencia |
| reviewer + push-reviewer | sre-postmortem-reviewer | falsifica causa y fix; firma las 3 respuestas |

En SRE, el "worktree" es el entorno de réplica/tabletop: primero se ensaya
ahí; contra el sistema real solo van acciones de la allowlist reversible (la
del SYSTEM.md de cada sistema), y en modo basic con aprobación humana por
incidente. reviewer y push-reviewer se fusionan en un solo revisor
porque no hay push: hay firma de postmortem. Esa fusión se declara, no se oculta.

## Reglas del mapeo

- Cada rol genérico aterriza en exactamente un rol del área; si dos roles se
  fusionan o uno se omite, se escribe el motivo en la tabla.
- El especialista de lectura SOLO lee: niega edit, no lanza subagentes.
- El ejecutor recibe objetivo + alcance + qué NO tocar + criterio, y solo
  dentro del aislamiento; su palabra no es evidencia.
- Verificador y revisor corren en paralelo sobre el mismo resultado; el
  revisor es escéptico por mandato (trata el resumen del ejecutor como hipótesis).
- Ningún rol define steps: (bug tool_choice, ver SKILL.md §Errores comunes).
- El primary delega en batches paralelos; secuencial solo con dependencia
  real y nombrada (el ejecutor necesita el diagnóstico; el revisor, el resultado).

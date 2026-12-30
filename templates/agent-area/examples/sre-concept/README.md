# Ejemplo instanciado: SRE autónomo (CONCEPTO)

> Estado: **CONCEPTO**. No está registrado en `~/.config/opencode/agents/`, no tiene
> credenciales, no toca ningún sistema real. Es el molde `agent-area` rellenado con el
> dominio "estudiar fallos, recuperar sistemas y entregar por qué falló / si volverá /
> si ya está corregido". Sirve como segundo ejemplo junto al área de código y como
> guion de un piloto tabletop futuro.

## La idea en una frase

Ante un fallo detectado (alerta, síntoma o reporte humano), el sistema: diagnostica con
evidencia → recupera con acciones reversibles de runbook → verifica que el síntoma cedió
→ y entrega un postmortem con las tres respuestas, falsadas por un revisor escéptico.

## Mapeo desde el área de código

| Código (hub) | SRE (concepto) | Rol |
|---|---|---|
| `autonomous` / `autonomous-extreme` | `sre-lead` | orquesta el incidente |
| `explorer` | `sre-diagnoser` | lee logs, métricas, deploys, cambios; línea de tiempo |
| `implementer` | `sre-recoverer` | ejecuta recuperación **reversible** de runbook |
| `tester` | `sre-verifier` | corre healthchecks/SLOs y prueba recurrencia |
| `reviewer` + `push-reviewer` | `sre-postmortem-reviewer` | falsifica causa y fix; firma las 3 respuestas |

El "worktree" del SRE es el **entorno de réplica/tabletop**: primero se ensaya la
recuperación ahí; contra el sistema real solo van acciones de la allowlist reversible,
y en modo basic, con aprobación humana por incidente hasta ganar confianza.

## Promesa de entrega (las 3 preguntas, siempre)

1. **¿Por qué falló?** causa raíz con evidencia (timeline, señal que lo prueba, qué la falsaría).
2. **¿Va a volver a pasar?** riesgo de recurrencia: qué condición lo re-dispara y qué prevención quedó (o por qué no hay).
3. **¿Ya está corregido?** acción de recuperación ejecutada + verificación independiente posterior (no la palabra del ejecutor).

La plantilla vive en `memory/projects/_template/INCIDENT.md`.

## Guards del concepto (detalle en `guards-sre.md`)

- Default: **solo lectura** contra sistemas reales (logs/métricas/estado en modo `ro`).
- Recuperación: solo allowlist reversible por sistema, declarada en su ficha (`SYSTEM.md`).
- Deny duro conceptual: borrar datos, DROP/TRUNCATE/migraciones destructivas, parar
  servicios críticos sin aprobación, tocar credenciales, saltar al sistema real desde el tabletop.
- Sin sello del revisor escéptico no hay "corregido" declarado.

## Piloto propuesto (cuando se decida, no ahora)

1. Tabletop: 2-3 incidentes sintéticos completos (réplica local) con las 3 respuestas auditadas.
2. Shadow mode: diagnóstico en solo lectura sobre un sistema no crítico, humano ejecuta.
3. Asistido: recuperación reversible con aprobación humana por acción.
4. Autónomo acotado: allowlist reversible + verificación + postmortem, con kill-switch humano.

Cada salto exige evidencia del anterior. Nada de esto está implementado: es el diseño.

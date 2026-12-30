# Incidente <id/título> — <sistema>

- Inicio/detección: `<timestamp y quién/cómo detectó>` · Severidad: `<...>`
- Entornos tocados: `<réplica sí/no · real solo lectura / allowlist ejecutada>`
- Estado: abierto | corregido-y-verificado | corregido-sin-verificar (no vale) | bloqueado

## 1. ¿Por qué falló?

- Síntoma real (vs reportado): `<...>`
- Línea de tiempo: `<timestamp — evento — fuente>`
- Causa raíz: `<...>` probada por `<señal/evidencia exacta>`
- Hipótesis descartadas: `<hipótesis → qué la falsó>`

## 2. ¿Va a volver a pasar?

- Condición disparadora: `<condición exacta que lo re-dispara>`
- ¿Sigue viva?: sí/no — evidencia `<...>`
- Prevención aplicada: `<guard/alarma/cambio>` o "ninguna: por qué"
- Riesgo de recurrencia residual: `<bajo/medio/alto + qué lo bajaría>`

## 3. ¿Ya está corregido?

- Acción de recuperación (runbook): `<pasos exactos, reversibles, salidas>`
- Verificación independiente (verifier): `<healthcheck/SLO antes→después, salida exacta>`
- Prueba de no-recurrencia: `<reproducción en réplica o condición eliminada>`
- Firma del revisor escéptico: `<aprobado/cambios/bloqueado + hallazgos>`

## Guards activados y efectos colaterales

<deny/ask que frenaron acciones, señales vecinas afectadas>

## Aprendizaje para la memoria

- Actualizar ficha del sistema: `<...>`
- Candidato a skill/runbook nuevo: `<patrón repetido, evidencia>`

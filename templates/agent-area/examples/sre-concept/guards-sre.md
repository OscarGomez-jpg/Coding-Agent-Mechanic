# Guards SRE (concepto — a endurecer en el piloto)

## Deny duro (jamás, ni en extreme; lo garantizan policies/plugin cuando se implemente)

- Borrar datos: `rm` recursivo sobre datos, DROP/TRUNCATE, migraciones destructivas.
- Tocar credenciales/secretos o leerlos a archivos del agente.
- Parar/matar servicios críticos sin aprobación humana registrada.
- Deploy a producción sin el gate del revisor + aprobación (basic) — en tabletop, libre.
- Saltar del entorno de réplica al sistema real con acciones no ensayadas.

## Ask (modo basic; en extreme solo ambigüedad irreversible)

- Toda acción de recuperación contra el sistema real que no esté en la allowlist reversible
  declarada en la ficha del sistema.
- Reinicios, failovers y cambios de configuración: reversibles sí, pero se anuncian y registran.
- Cualquier acción fuera del aislamiento (réplica) asignado al incidente.

## Allow (sin preguntar)

- Lectura total: logs, métricas, trazas, estado, deploys, diffs de config — siempre con
  credenciales de solo lectura provistas por el humano (nunca escritas en archivos del agente).
- Todo lo que ocurra dentro de la réplica/tabletop.
- Recuperaciones de la allowlist reversible del sistema, con verificación posterior obligatoria.

## Regla de oro

Si no se puede revertir, no se ejecuta solo: se propone, se ensaya en réplica y lo aprueba un humano.

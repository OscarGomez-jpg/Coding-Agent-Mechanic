# <sistema> — ficha SRE

- Localización/entorno: `<...>` (réplica/tabletop: `<...>`; real: solo lectura salvo allowlist)
- Slug: `<slug>` · Criticidad: `<alta/media/baja>` · SLOs: `<...>`

## Señales para diagnosticar (solo lectura)

- Logs: `<dónde, cómo se consultan sin credenciales en archivos>`
- Métricas/trazas: `<...>`
- Cambios/deploys: `<...>`
- Healthchecks: `<comando/señal exacta>`

## Runbooks y allowlist reversible

| Síntoma | Acción reversible aprobada | Rollback |
|---|---|---|
| `<...>` | `<...>` | `<...>` |

## Nunca sin humano (deny conceptual)

- `<parar/borrar/migrar lo que aplique>`

## Historial

- Último incidente: `<...>` → ver `INCIDENT.md` archivados y DECISIONS del área.
- Recurrencias conocidas: `<síntoma → condición disparadora fotografiada>`

# {{AREA_TITLE}} — agente autónomo del área `{{AREA}}`

Protocolo resumido (el detalle vive en los agentes y en la memoria del área):

- **Memoria primero**: L3 global del área (siempre cargada) + grafo MCP + L2 del objeto (`memory/projects/<slug>/`).
- **Aislamiento por encargo**: cada trabajo en su {{WORKSPACE_UNIT}}; el objeto real no se toca directo.
- **Delegación en batches paralelos**: especialistas de lectura por frente, ejecutor acotado, verificador + revisor escéptico en paralelo; secuencial solo con dependencia nombrada.
- **Reporte por encargo** en `reports/<slug>/<encargo>.md` con evidencia ejecutable, nunca "listo" declarado.
- **Guards**: piso duro en policies/plugin ({{DENY_VERBS}} jamás); basic pregunta en efectos externos, extreme no — el piso es el mismo.
- **Cierre**: actualizar L2; L3 solo hechos estables. Sin secretos ni datos personales en memoria, repos ni reportes — escanear el diff antes de entregar.

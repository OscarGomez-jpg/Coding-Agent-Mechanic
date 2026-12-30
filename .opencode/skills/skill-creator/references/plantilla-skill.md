---
name: <id-kebab-case>
description: "<qué hace, en una frase>. Úsala cuando <disparador 1>, <disparador 2> o <disparador 3>. Garantiza: <criterio verificable al terminar>."
---

# <Título legible>

## Cuándo usarla

- Disparadores: "<frase típica del usuario>", "<otra frase>", al <situación>.
- NO usarla cuando: <caso parecido pero fuera de alcance> → en su lugar <qué hacer>.

## Entradas

- `<archivo/parámetro>`: de dónde sale (default: `memory/projects/<slug>/PROJECT.md`).
- Memoria a consultar antes: <L2/grafo/reportes concretos>.

## Procedimiento

1. <Paso con verbo: comando exacto si aplica>. Verificación: <cómo sabes que salió bien>.
2. Lee `references/<tema>.md` solo para <paso que lo necesita>.
3. Ejecuta `scripts/<script>` para <qué>; esperado: <salida>.
4. …
5. Cierre: <artefacto/reporte/memoria que se actualiza>.

## Criterios de aceptación

- `<comando exacto>` → <salida/resultado esperado>.
- Existe <artefacto> con <contenido mínimo verificable>.
- Si algo no se pudo ejecutar, la skill termina en `blocked` reportado, nunca en "listo" declarado.

## Guards y límites

- Nunca: <acciones prohibidas>.
- Escalar al usuario cuando: <condición>.
- Memoria que toca: <L1/L2/L3, o ninguna>.

## Ejemplo

Trabajado el AAAA-MM-DD sobre <proyecto/tarea real, con rutas>: <entrada real → pasos
ejecutados → salida real → criterio cumplido>. (Si es sintético, decirlo en la primera línea.)

## Errores comunes

- <Síntoma> → causa típica → <diagnóstico/arreglo concreto>.
- …

## Origen (memoria)

Cristalizada desde:

- `reports/<slug>/<tarea>.md` (AAAA-MM-DD) — <qué patrón se repitió>.
- `memory/projects/<slug>/DECISIONS.md` (AAAA-MM-DD) — <decisión relevante>.
- Grafo MCP: entidad `<entidad>` — <observación>.
- O petición explícita del usuario (AAAA-MM-DD): "<frase>".

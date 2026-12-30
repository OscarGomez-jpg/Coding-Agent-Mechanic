# Patrón de skills del hub (canónico)

Toda skill nueva del framework sigue exactamente esta forma. El validador
(`scripts/validate_skill.py`) la verifica mecánicamente; si no pasa, no se promueve.

## Estructura de archivos

```text
<id-kebab-case>/
├── SKILL.md            # obligatoria, ≤400 líneas, patrón completo
├── references/         # detalle bajo demanda (el agente lee solo si la skill lo manda)
│   └── <tema>.md
├── scripts/            # solo ejecutables probados, referenciados desde Procedimiento
│   └── <script>
└── assets/             # plantillas/salidas ejemplo (opcional)
```

- El **ID** es el nombre de la carpeta: `^[a-z0-9]+(-[a-z0-9]+)*$`, ≤64 caracteres.
- Rutas dentro de la skill: relativas a su carpeta (`references/x.md`, `scripts/y.py`).
- Nada de secretos (tokens, claves, valores de `.env`) ni en SKILL.md ni en references.

## Frontmatter obligatorio

```yaml
---
name: <mismo id que la carpeta>
description: "<qué hace> Úsala cuando <disparadores textuales del usuario>. <garantía verificable>."
---
```

- `name` = ID exacto (más estricto que OpenCode, que solo usa el path: aquí coinciden siempre).
- `description` entre 40 y 1024 caracteres, en español, con los disparadores literales
  que diría el usuario (es lo que el modelo ve para decidir cargar la skill).
- Sin `metadata.opencode/autoinvoke: false` salvo skill interna de apoyo (documentar por qué).

## Secciones obligatorias de SKILL.md (en este orden)

1. `# <Título legible>` — H1 con el nombre humano.
2. `## Cuándo usarla` — disparadores, ejemplos de frases del usuario, y cuándo NO usarla.
3. `## Entradas` — qué necesita antes de empezar (archivos, memoria, parámetros con default
  "leer de `PROJECT.md`"), y de dónde sale cada una. Nada hardcodeado de un solo proyecto.
4. `## Procedimiento` — pasos numerados; los ejecutables/commands van tal cual; cada paso
  con su verificación inmediata cuando aplica. Si un paso referencia `scripts/` o
  `references/`, el archivo debe existir.
5. `## Criterios de aceptación` — cómo se sabe que terminó bien: comandos exactos y salida
  esperada, o artefactos que deben existir. Sin criterio ejecutable, el paso es heurística
  y se marca como tal.
6. `## Guards y límites` — qué nunca hace, qué escala al usuario, qué memoria toca.
7. `## Ejemplo` — un ejemplo trabajado completo, con datos reales de la memoria de origen
  (nunca inventado: si no hay ejemplo real, decirlo y marcarlo sintético).
8. `## Errores comunes` — fallos típicos al aplicarla y cómo diagnosticarlos.
9. `## Origen (memoria)` — evidencia: rutas de reportes/L2/episodios/grafo de donde se
  cristalizó, con fechas. Una skill sin origen trazable no se promueve.

## Reglas de contenido

- Detalle largo → `references/`; SKILL.md es el esqueleto ejecutable, no una enciclopedia.
- Progresivo: cada referencia se lee solo cuando el paso que la cita lo necesita.
- Español, directo, sin floritura. Comandos y rutas exactos, no pseudocódigo vago.
- Si la skill supersede una parte de otra, decirlo en Cuándo usarla y enlazarla.
- `scripts/` solo con código ejecutado al menos una vez (decirlo en el Ejemplo o en el
  header del script). Nada de scripts "decorativos".

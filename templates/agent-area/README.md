# Molde `agent-area` — fábrica de agentes autónomos por área

Esto es el **molde** del que salió el sistema de este hub (código), generalizado.
Para estrenar un área nueva: copia esta carpeta, reemplaza los `{{PLACEHOLDERS}}`,
adapta la lista deny y la verificación al dominio, y pilota con una tarea sin
efectos reales antes de darle trabajo de verdad. La skill `agent-factory`
(activa en el hub) guía el proceso paso a paso con su checklist.

## Placeholders

| Placeholder | Significado | Ejemplo código | Ejemplo SRE |
|---|---|---|---|
| `{{AREA}}` | id kebab del área | `coding` | `sre` |
| `{{AREA_TITLE}}` | nombre legible | Agente de código | SRE autónomo |
| `{{DOMAIN_OBJECT}}` | sobre qué trabaja | repo/proyecto | sistema/servicio |
| `{{WORKSPACE_UNIT}}` | unidad aislada por encargo | worktree git | carpeta del incidente / entorno de réplica |
| `{{DENY_VERBS}}` | verbos destructivos del dominio | `git push --force`, DROP… | parar producción, borrar datos… |
| `{{VERIFY_CMDS}}` | cómo se prueba que quedó bien | tests/build | healthchecks, métricas, SLO |
| `{{HUB}}` | raíz del repo hub clonado, ruta absoluta | `<ruta-absoluta-del-hub>` | `<ruta-absoluta-del-hub>` |

## Estructura que se copia

```text
<area>/
├── AGENTS.md              # protocolo del área (resumen siempre cargado)
├── opencode.jsonc         # snippet: permissions + policies del área (fusionar, no pisar globals)
├── agents/
│   ├── primary.md         # orquestador (modos basic/extreme según decisión)
│   ├── specialist-readonly.md   # diagnóstico/lectura, sin efectos
│   ├── executor.md        # ejecuta cambios acotados y reversibles
│   ├── verifier.md        # ejecuta la verificación y reporta salida exacta
│   └── reviewer.md        # escéptico: falsifica al ejecutor; en áreas con push, gate mecánico
├── memory/
│   ├── global/            # MEMORY.md + profile.md del área (equivalente a L3)
│   ├── graph/             # grafo MCP del área (o compartir el del hub con entidad propia)
│   └── projects/_template/  # PROJECT.md = ficha del objeto + REPORT.md = plantilla de entrega
├── reports/_template.md   # plantilla de reporte por encargo (L1)
└── skills/                # skills del área: solo vía framework skill-creator (borrador→OK)
```

## Decisiones que se toman ANTES de copiar (checklist `agent-factory`)

1. **Autonomía**: ¿basic (pregunta en efectos externos) o extreme (sin asks)? El piso duro no se negocia.
2. **Deny list del dominio**: ¿qué verbos jamás, ni preguntando? ¿qué verbos preguntan?
3. **Verificación**: ¿qué comando/señal prueba "quedó bien" sin depender de la palabra del ejecutor?
4. **Unidad de aislamiento**: ¿worktree git, carpeta por encargo, entorno de réplica, namespace?
5. **Herramientas/MCPs**: ¿solo lectura al principio? ¿qué credenciales (nunca en archivos del agente)?
6. **Piloto**: primera tarea sintética/tabletop, sin efectos reales, con criterio de aceptación acordado.

## Regla de oro heredada del hub

Ninguna área nueva toca producción ni sistemas reales hasta pasar el piloto en
concepto/tabletop. El molde es confianza en la *estructura*; la confianza en el
*dominio* se gana pilotando.

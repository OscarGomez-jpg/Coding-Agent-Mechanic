# skill-drafts — borradores de skills (no activos)

OpenCode NO descubre skills desde esta carpeta a propósito: un borrador no se
publica al modelo hasta que el usuario lo aprueba.

Ciclo de vida de una skill del framework (`skill-creator`):

1. **Nace aquí**: el subagente `skill-smith` redacta en `skill-drafts/<id>/` siguiendo
   `references/plantilla-skill.md` y pasa `scripts/validate_skill.py` (PASS obligatorio).
2. **Revisión tuya**: lees el borrador y su evidencia de memoria.
3. **Promoción (tu OK explícito)**: se mueve a `.opencode/skills/<id>/` del hub
   (canónico en este repo) y, si tu instalación lo requiere, se enlaza desde tu
   config global de skills; más registro en `memory/global/SKILLS.md` + hecho en
   el grafo MCP.
4. **Mantenimiento**: editarla = editar el canónico del hub; revalidar tras cada cambio
   y actualizar la fecha en el catálogo.

Borrar un borrador nunca pasó nada: no está referenciado por ningún agente.

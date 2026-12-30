---
description: Inventario de skills: activas, borradores y candidatas, con validación del framework
agent: autonomous
---

Inventario de skills, sin tocar código:

1. Lee el catálogo `<HUB>/memory/global/SKILLS.md`.
2. Lista: activas (en `~/.config/opencode/skills/` y en `<HUB>/.opencode/skills/`), borradores en `<HUB>/skill-drafts/`, candidatas registradas.
3. Corre el validador del framework sobre las activas **del hub** y sobre cada borrador:
   `python3 <HUB>/.opencode/skills/skill-creator/scripts/validate_skill.py <dir>`
   (las legacy de terceros —graphify, guided-lab, no-ai-slop— se listan sin validar).
4. Resume en español, corto: qué hay, qué pasa/falla validación y qué borradores esperan tu OK para promoverse.

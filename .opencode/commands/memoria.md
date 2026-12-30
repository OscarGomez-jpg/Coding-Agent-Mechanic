---
description: Muestra y sincroniza la memoria (L2 del proyecto actual + L3 global/grafo) sin trabajar código
agent: autonomous
---

Gestiona la memoria, sin tocar código:

1. Lee `<HUB>/memory/global/MEMORY.md` y `profile.md`.
2. Busca en el grafo MCP `memory` lo relativo al proyecto actual y al usuario.
3. Lee `<HUB>/memory/projects/<slug>/PROJECT.md` y `DECISIONS.md` si existen.
4. Si me pasas texto ($ARGUMENTS), guárdalo donde corresponda: hecho estable del usuario → grafo MCP/MEMORY.md; decisión o estado de proyecto → L2 del proyecto. Nunca secretos.
5. Resume en español, corto: qué se recuerda del proyecto y qué quedó guardado.

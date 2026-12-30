# Escaneo de privacidad/secretos sobre el diff

Se corre DOS veces en el flujo de git-workflow: antes del commit sobre
"git diff --cached" y antes del push sobre "git diff <base>..HEAD"
(esta segunda también la repite push-reviewer dentro del sello).
Va sobre el diff, no sobre los comandos: el permiso de shell no
escanea lo que corren los scripts interiores del proyecto.

## Comandos (conteo; todos deben dar 0)

Etapa 1 — antes del commit, sobre lo stageado:

    git diff --cached | grep -Ec 'AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{20,}|xox[baprs]-[A-Za-z0-9-]{10,}|BEGIN [A-Z ]*PRIVATE KEY' || true
    git diff --cached | grep -Eci '(password|api_key|token|secret)[[:space:]]*[:=]' || true
    git diff --cached | grep -Ec '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' || true
    git diff --cached | grep -Ec '\+[1-9][0-9 ]{7,}[0-9]' || true

Etapa 2 — antes del push: los mismos 4 comandos reemplazando
"git diff --cached" por "git diff <base>..HEAD".

Notas de lectura: "grep -c" imprime el conteo y sale con código 1
cuando es 0; el "|| true" evita que eso corte el paso — el criterio
es el número impreso, no el exit code. Esperado: 0, 0, 0, 0.

Estos 4 conteos son un piso mecánico, no una prueba exhaustiva:
teléfonos locales sin +, direcciones y documentos quedan para la
inspección completa del diff (reviewer en el paso 4 y push-reviewer
en el paso 6 de git-workflow).
Comandos probados contra un diff vacío (conteos en 0) y contra una
línea sintética de teléfono internacional (conteo 1), sin persistir
dato alguno.

## Si un conteo da > 0

1. Parar. No commitear (etapa 1) ni pushear (etapa 2) con el hit.
2. Localizar la línea: repetir el patrón que dio > 0 con -En sobre
   el mismo diff para ver archivo y línea exacta.
3. Si el hit está stageado: sacarlo del commit con
   "git restore --staged <ruta>", corregir la fuente (quitar el dato
   o reemplazarlo por un placeholder/variable de entorno), re-stagear
   por ruta explícita y re-escanear hasta 0.
4. Si el hit ya está en el rango commiteado <base>..HEAD: no pushear
   y escalar al usuario/orquestador; reescribir historia local lo
   decide el usuario, nunca este flujo solo.
5. Falso positivo (fixture, ejemplo documentado): con conteo > 0 NO
   se avanza jamás amparado en una justificación. O se ajusta la
   fixture para que no matchee y se re-escanea en 0, o se escala y
   el flujo queda bloqueado (registrado en reporte L1 y, si aplica,
   en los findings del sello) hasta retirar el dato. Nunca silencio.

## Caso real (por qué existe la etapa 1)

En una tarea anterior (`reports/<slug>/<worktree>.md`) un dato personal
fue retirado antes de commitear, a tiempo de un commit intermedio:
nunca se pusheó y se verificó por grep que no está en HEAD. La
verificación equivalente hoy es el conteo 0 de la etapa 2 sobre
`git diff <base>..HEAD` (con la rama base que corresponda), sin
reproducir el dato en ningún artefacto.

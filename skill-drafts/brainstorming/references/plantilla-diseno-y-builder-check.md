# Plantilla de documento de diseño y prompt builder-check

Lee este archivo solo en los pasos 9 y 10 de SKILL.md: primero para
escribir el documento de diseño, después para despachar el builder-check.

## Plantilla corta (tamaño pequeño)

Una o dos líneas por punto, con lo ya cubierto junto al usuario:

# Diseño: <tema> (<AAAA-MM-DD>)

## Intención

<Qué se quiere, para quién y por qué, en palabras del usuario.>

## Metas y no-metas

<Metas (incl. anti-metas: qué sería fracasar aunque "funcione") y no-metas.>

## Enfoques

<Los 2-3 caminos del mensaje propio, qué tradea cada uno, cuál se eligió y por qué.>

## Decisiones

<Decisiones de cómo tal como se tomaron, y qué queda para el constructor.>

## Plantilla completa (tamaño proyecto)

La corta, expandida — un constructor competente debe poder planificar
desde el documento sin volver al usuario:

# Diseño: <tema> (<AAAA-MM-DD>)

## Intención

<Qué es, qué lo hace especial, por qué ahora y cómo se ve el éxito.>

## Metas, no-metas y anti-metas

<Metas; no-metas explícitas; anti-metas (qué contaría como fracaso aunque
técnicamente funcione).>

## Restricciones

<Lo que el proyecto, la memoria o lo encontrado imponen: material
existente a respetar, límites, lo ya decidido.>

## Enfoques

<Los 2-3 caminos reales considerados, con tradeoffs concretos anclados en
el proyecto; cuál se eligió, por quién y por qué. Si hubo un solo camino
sensato, por qué los otros no encajaban.>

## Decisiones

<Las decisiones de cómo que se tomaron, tal como se tomaron (las del
usuario como suyas; los defaults del agente marcados "decisión mía: …"
con su motivo). La salida del builder-check: las respuestas ya presentes
se integran aquí; las menores decididas por el agente se marcan como
decisión del agente; las del usuario, con su respuesta.>

## Qué queda para el constructor

<Lo que un constructor competente resuelve sin cambiar lo que se
construye: implementación, orden, detalles menores ya señalados.>

## Prompt builder-check (subagente fresco, solo-lectura)

Despacha este prompt, con la ruta del documento ya escrito, a un
subagente fresco solo-lectura (reviewer o general). No edita nada: su
salida es una lista numerada de preguntas, y el autor del documento la
clasifica en las tres pilas del paso 10.

    Eres un constructor competente que va a implementar el diseño de
    <ruta-del-documento> en este proyecto. Léelo completo, junto con el
    material que cita (PROJECT.md/DECISIONS.md y lo que el documento
    referencie). No edites ningún archivo.

    Lista todo lo que aún preguntarías antes de construir, ordenado de
    mayor a menor impacto sobre lo que se va a construir. Por cada
    pregunta: enúnciala en una línea, di qué sección del documento no la
    resuelve (o que ninguna la cubre), y qué cambiaría si la respuesta
    fuera distinta de lo que el documento sugiere.

    Si no te queda nada que preguntar, dilo en una línea y cierra.
    No resumas el documento: solo preguntas.

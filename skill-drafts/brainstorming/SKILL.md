---
name: brainstorming
description: "Convierte una idea en un diseño aprobado antes de construir, con memoria primero, una pregunta por vez y builder-check. Úsala cuando el usuario pida 'brainstorming', 'hagamos una lluvia de ideas', 'diseñemos X antes de construir' o proponga algo nuevo no trivial. Garantiza: documento de diseño escrito y aprobado por el usuario antes de implementar, y transición a autonomous-work."
---

# Brainstorming — diseño antes de construir

## Cuándo usarla

- Disparadores: "brainstorming", "hagamos una lluvia de ideas sobre X",
  "diseñemos X antes de construirlo", "tengo una idea: …" cuando falta algo
  no trivial para construir bien, o una petición detallada que conviene
  confirmar antes de ejecutar sobre ella.
- NO usarla cuando: todo lo que importa ya está en la petición (un cambio
  puntual y claro) se hace y se dice qué se hizo; ni cuando el trabajo
  ya está diseñado y aprobado, va directo a la skill autonomous-work
  (comando /autonomo); ni para crear una skill, va a skill-creator.
- Si el usuario pide saltarse las preguntas ("solo constrúyelo"), esta
  skill termina ahí: se declara en una línea cualquier decisión importante
  de cómo se hará y se sigue por el flujo normal (ver Guards).

## Entradas

- La idea del usuario, en sus palabras: qué quiere, para quién y por qué,
  en la medida en que ya lo haya dicho. Lo que no dijo se descubre
  preguntando, no se inventa.
- <slug> del proyecto (id kebab) y su L2: default leer de
  memory/projects/<slug>/PROJECT.md y DECISIONS.md si existen.
- Memoria a consultar antes de preguntar nada: grafo MCP memory
  (entidades del usuario, del proyecto y del agente), L2 del proyecto,
  <HUB>/memory/global/MEMORY.md y profile.md si la idea
  toca modos/guards/skills, reportes previos en
  <HUB>/reports/<slug>/, y el material que el usuario
  haya citado (spec, plan, archivos, conversación previa).
- Destino del documento de diseño: si el repo tiene docs/design/, va ahí;
  si no, <HUB>/reports/<slug>/. La preferencia del usuario
  manda sobre ambos.
- Tamaño provisional: rápido / pequeño / proyecto (se confirma en el paso
  8; el usuario puede pisarlo).
- Entorno visual disponible (sí/no, verificable): solo condiciona la oferta
  del paso 5; sin capacidad visual real se trabaja con sketches de texto.

## Procedimiento

1. Memoria primero: mira antes de preguntar. Antes del primer mensaje,
   lee el grafo MCP, el L2 y los reportes, y sigue leyendo el material
   citado hasta poder explicar cómo funciona hoy lo relevante y qué tocaría
   el cambio. Jamás preguntes lo que la petición, el proyecto o la memoria
   ya responden, ni reabras lo ya decidido sin decir que lo reabres.
   Verificación: cada hallazgo del primer mensaje se puede enunciar como
   "qué significa para lo que pediste", sin pedir datos que ya constan.
2. Primera clasificación. Si todo lo que importa está en la petición,
   o el cambio entero cabe en un mensaje (las líneas reales a agregar o
   tocar): muéstralo entero, di por qué así, y pide el sí (paso 11); con
   el sí se implementa, test-first donde haya comportamiento que probar,
   sin documento de diseño. Si falta algo no trivial: sigue la conversación.
3. Primer mensaje (playback inicial, ~200 palabras). Repite en tus
   palabras lo pedido: qué se quiere, para quién y por qué, según lo
   dicho. Agrega lo encontrado que incide (cómo funciona hoy, qué tocaría);
   si el usuario usó términos del código (archivo, función, comando),
   poné el origen entre paréntesis; si no, nombra la parte como él la ve
   (la pantalla, el listado), sin nombres de código. Una sola línea para
   cada límite o camino más barato que haya aparecido. Cierra invitando
   correcciones. Si el porqué no está dicho pero se infiere, dilo en una
   línea que empiece "Creo que es para…", corregible; si no se infiere,
   pregunta por la parte que no ves, una sola pregunta, en sus términos,
   diciendo qué cambiaría con la respuesta. Si el usuario pidió
   brainstorming, termina ahí: quiere esta conversación. Si no lo pidió,
   agrega el diseño que construirías si decidieras tú ("Si diseñara esto
   yo, haría…", lo que se vería/haría y las reglas que importan, ≤200-300
   palabras) y cierra con: si suena bien, que lo diga y avanzas. Su "sí"
   aprueba enfoque y diseño: se escribe el documento corto tal como se
   enunció y se va al paso 11.
4. Conversación: una pregunta por vez. Pregunta solo cuando la
   respuesta cambie lo que se va a construir y ni la petición ni el
   proyecto la respondan; si no, enuncia tu decisión y tu motivo como
   propuesta corregible y avanza. Cuando la decisión tenga opciones
   nombrables, usa la herramienta question con esas opciones (una por
   vez); para el porqué, pregunta abierto y sin opciones pegadas: las
   palabras del usuario cargan intención que un menú no deja ver. Nunca
   ofrezcas un menú de lo que podría querer antes de que lo describa.
   Cada pregunta es específica: nace de su última respuesta o de un
   hallazgo, y si el motivo no es obvio di qué esperas aprender o qué
   cambiaría. Terreno a cubrir (nunca como cuestionario leído en voz
   alta): qué es y qué lo hace especial; por qué ahora y cómo se ve el
   éxito; metas, no-metas y anti-metas (qué sería fracasar aunque
   "funcione"); antecedentes que amó/odió; estado actual y qué ya intentó;
   los detalles que le importan. Cuando mirar más ayude, haz recon
   (código, sus archivos, web) y di qué buscaste y qué encontraste. Las
   decisiones de proceso (dónde va cada cosa, escribir, seguir mirando)
   son tuyas: hazlas y dilas. Si la incertidumbre es de esas que solo un
   prototipo desechable resuelve, ofrece un spike descartable: sin tests o
   mínimos, etiquetado como descartable; quedarse con lo que produjo es
   una petición nueva que vuelve por esta puerta (paso 11).
5. Mostrar, no solo decir; oferta visual oportuna. Cuando ver ayude
   más que leer, una pantalla, un layout, un flujo, opciones que se
   verían distintas, una estructura más fácil de ver que de leer
   (diagrama, línea de tiempo, mapa), esboza en texto. La oferta del
   companion visual va solo la primera vez que ese momento aparece, en
   mensaje propio y sin nada más: "Creo que esto se entiende mejor
   viéndolo. ¿Quieres que te abra un mockup o diagrama en el navegador?"
   Solo si el entorno actual expone una capacidad visual real (herramienta
   de navegador/mockups disponible); si no, quédate en sketch de texto y
   no prometas navegador. No se copian scripts ni servidores de terceros:
   si acepta, se usa la herramienta visual disponible según sus propias
   instrucciones. Los requisitos, el alcance y los tradeoffs quedan en
   texto aunque el tema sea visual. Si declina, sigue en texto y no
   vuelvas a ofrecerlo salvo que él lo traiga.
6. Playback en bloques (~200-300 palabras). En cuanto una parte se
   entiende lo suficiente para describirla (para qué sirve y a quién, o
   cómo se comporta una pieza), devuélvela en un bloque de unas 200-300
   palabras y vuelve a preguntar por la siguiente parte; playback y
   preguntas se alternan hasta que el último bloque cubre el resto. Solo
   lo que él dijo va como suyo; lo que completaste va como propuesta tuya
   con su motivo. Cierra cada bloque con qué está mal o falta. Antes de
   enviar un bloque: si describe algo que se mira (pantalla, papel,
   agenda), acompáñalo con un sketch de texto; si el aspecto lo decide él
   y aún no hubo oferta visual, envía primero la oferta (paso 5, mensaje
   propio) y guarda el bloque para el siguiente mensaje.
7. Enfoques: 2-3 en mensaje propio. Cuando ya se entiende qué quiere
   (y antes de escribir nada): propón en un mensaje de suyo las maneras
   reales de construirlo. Descarta las débiles, las que van contra el
   porqué y las que el trabajo existente ya descarta. Esboza las 2-3 que
   quedan con lo bastante concreto para imaginarlas, ancladas en el
   proyecto real (no genéricas), con qué tradea cada una. Recomienda una
   y di por qué; pregunta cuál toma (herramienta question si las opciones
   son nombrables). Esto es sobre cómo se construye: para qué se quiere,
   primero que describa. Si hay genuinamente un solo camino sensato, dilo
   en ese mensaje propio explicando por qué los otros no encajan; el
   diseño va en el siguiente.
8. Dimensiona el trabajo, en palabras llanas. Con el enfoque elegido,
   di qué tamaño es (el usuario puede pisarlo): rápido, el cambio mostrado
   entero ES el diseño, sin documento; pequeño, documento corto con lo ya
   cubierto junto al usuario; proyecto, documento completo (paso 9) con
   builder-check (paso 10). Corto o completo, el documento lleva parte de
   Enfoques: los 2-3 caminos, qué tradea cada uno, cuál eligió y por qué
   (la elección va en la conversación, antes de escribir). Si el trabajo
   crece en el camino, para, dilo y sube un tamaño. Si son varios proyectos
   independientes, dilo, acuerden un orden y brainstorméalos de a uno.
9. Escribe el documento de diseño. Lee
   references/plantilla-diseno-y-builder-check.md ahora (solo para este
   paso y el siguiente). Debe poder leerlo un constructor competente del
   dominio y planificar sin volver al usuario. Cubre: intención y porqué;
   metas, no-metas y anti-metas; restricciones; enfoques (paso 7);
   las decisiones de cómo que se tomaron, tal como se tomaron; y qué
   queda para el constructor. En tamaño pequeño, lo mismo en una o dos
   líneas por punto. Destino: si existe docs/design/ en el repo,
   docs/design/AAAA-MM-DD-<tema>-design.md; si no,
   <HUB>/reports/<slug>/AAAA-MM-DD-<tema>-design.md.
   Di al usuario dónde quedó. Verificación: el archivo existe en la ruta
   anunciada y contiene las secciones de la plantilla.
10. Builder-check (solo tamaño proyecto). Antes de entregar el
    documento, despacha un subagente fresco y solo-lectura (reviewer o
    general) con el prompt de references/plantilla-diseno-y-builder-check.md:
    debe listar lo que un constructor competente aún preguntaría, sin
    editar nada. Al decirle al usuario que lo escribes, avísale que un
    revisor lo leerá primero y que puedes volver una vez con algunas
    preguntas. No entregues hasta que el check vuelva. Clasifica en tres
    pilas: (a) ya respondidas por la conversación o el proyecto, pon la
    respuesta en el documento; (b) menores, un constructor sensato las
    resuelve sin cambiar lo que se construye, resuélvelas tú y márcalas
    en el documento como decisión tuya; (c) del usuario, solo él puede
    responderlas y cambian lo que se construye, tráelas en una sola
    ronda, la más importante primero, de a una pregunta por vez
    (herramienta question cuando aplique), actualizando el documento con
    cada respuesta. Entrega con una lista corta de las decisiones tuyas
    (pila b) para que las controle al leer. Sin herramienta de subagentes,
    lee el documento tú mismo como ese constructor y marca el resultado
    como heurística, no como check independiente.
11. Aprobación y transición (puerta dura). Nada se construye hasta que
    el usuario apruebe el diseño: el cambio mostrado (rápido), el
    documento corto (pequeño) o el completo (proyecto), ya actualizado con
    el builder-check si hubo. Construir incluye código de producto,
    scaffolding, instalar dependencias, crear proyectos e invocar una
    skill de implementación; leer y explorar está bien. Excepciones: el
    opt-out del usuario apaga la puerta junto con la skill; un spike
    aceptado puede construirse, siempre etiquetado descartable. Un "suena
    bien" a la idea NO aprueba un documento que aún no leyó. Con la
    aprobación: la siguiente acción es cargar la skill autonomous-work /
    comando /autonomo con la ruta del documento, el enfoque elegido y la
    lista de decisiones del constructor. Sin aprobación: se itera el
    documento, no se transiciona.

## Criterios de aceptación

- Para tamaño rápido: el cambio se mostró entero con su porqué y hubo un
  "sí" explícito del usuario antes de tocar código.
- Para pequeño/proyecto: test -f <ruta-del-diseno> existe en la ruta
  anunciada (docs/design/… si el repo lo tiene, si no
  <HUB>/reports/<slug>/… según Entradas).
- grep -E '^## (Intención|Enfoques|Decisiones)' <ruta-del-diseno> muestra
  al menos esas tres secciones, con la parte de Enfoques citando los 2-3
  caminos, el elegido y por qué.
- Para proyecto: existe registro del builder-check (salida del subagente
  fresco solo-lectura) con sus preguntas clasificadas en las tres pilas, y
  el documento entregado incorpora (a) y (b) y las respuestas de (c).
- Ninguna pregunta hecha al usuario estaba ya respondida en la petición,
  el grafo MCP, el L2 (PROJECT.md/DECISIONS.md) o los reportes.
- La transición ocurrió solo tras aprobación explícita y fue a cargar la
  skill autonomous-work / comando /autonomo con la ruta del documento;
  sin aprobación no hubo implementación, scaffolding ni instalación.
- Si algo no se pudo ejecutar (sin subagentes para el check, sin entorno
  visual, destino ambiguo), la skill termina en blocked o heurística
  marcada, nunca en "listo" declarado.

## Guards y límites

- Nunca: construir, scaffoldear, instalar ni invocar la implementación
  antes de la aprobación (salvo spike aceptado y descartable, o el opt-out
  explícito); preguntar lo que memoria/proyecto ya responden; rellenar
  huecos en silencio (todo default va enunciado como propuesta); ofrecer
  un menú de "qué podrías querer" antes de que describa el porqué; copiar
  scripts o servidores ajenos para el visual companion; prometer navegador
  si el entorno no lo soporta.
- Escalar al usuario cuando: la pila (c) del builder-check cambia el
  alcance; lo encontrado contradice lo pedido (pedir de nuevo o notar el
  límite, según afecte al porqué o solo al margen); el trabajo resulta
  ser varios proyectos independientes; el tamaño crece a mitad de camino;
  o el destino del documento es ambiguo entre repo y hub.
- Memoria que toca: lee grafo MCP + L2 + L3 + reportes; escribe solo el
  documento de diseño en el destino de Entradas. Esta skill no guarda
  memoria L3 ni actualiza el L2 por sí misma: eso le toca al flujo
  receptor (autonomous-work) tras la aprobación. Nunca secretos ni datos
  personales en el documento.

## Ejemplo

Trabajado a partir de una idea real (una
fábrica de agentes por área, con un SRE autónomo como segundo dominio):
delante de la idea suelta, la conversación se resolvió por decisiones
preguntadas y confirmadas antes de construir, modos basic/extreme
con el mismo piso duro ante lo destructivo, gate escéptico pre-push,
unidad de aislamiento por encargo, MCPs solo-lectura al principio y
piloto tabletop sin efectos reales, y esa salida quedó registrada en
el hub original. El documento de diseño resultante es el molde
templates/agent-area/README.md (checklist de 6 decisiones antes de
copiar) con su segunda instanciación en
templates/agent-area/examples/sre-concept/README.md (SRE en concepto:
mapeo código→SRE, deny conceptual, progresión tabletop→shadow→asistido).
Procedencia histórica: adaptada a partir del método de trabajo del hub
original; la evidencia de uso quedó en el hub privado, no en esta
plantilla.
Nada de eso se construyó contra sistemas reales antes de estar decidido:
el SRE quedó en concepto, sin registrar y sin credenciales, la puerta del
paso 11 aplicada a un dominio nuevo.

## Errores comunes

- Preguntar lo que el L2/grafo ya respondía: releer PROJECT.md,
  DECISIONS.md y el grafo antes del primer mensaje (paso 1); el síntoma
  es que el usuario responde "eso ya está decidido".
- Ofrecer opciones antes de saber el porqué: las opciones guían; primero
  preguntas abiertas hasta conocer el porqué, recién ahí opciones concretas
  con tradeoffs (pasos 4 y 7).
- Defaults sensatos nunca enunciados: un default que nunca se oyó es uno
  que no se pudo rechazar; enunciarlo como decisión propia con su motivo.
- Ir directo al documento sin pasar por los enfoques: falta la elección
  previa del usuario; enfoques en mensaje propio (paso 7), documento
  después (paso 9), salvo el caso de un solo camino sensato declarado.
- Tomar un "suena bien" a la idea como aprobación del documento: la
  aprobación cubre lo mostrado; sin documento leído no hay aprobación
  (paso 11). Iterar el documento, no transicionar.
- Quedarse construyendo sobre el spike que "funcionó": lo producido por
  un spike aceptado es descartable; conservarlo es una petición nueva que
  vuelve por la puerta de aprobación.
- Oferta visual prematura o permanente: solo junto al primer momento en
  que ver ayude más que leer, en mensaje propio, y solo con capacidad
  visual real; sin ella, sketch de texto (paso 5).
- Builder-check hecho por quien escribió el documento: no falsifica
  nada; subagente fresco solo-lectura, y si no hay, se marca heurística
  (paso 10).
- Salto directo a implementar tras diseñar: el paso siguiente a la
  aprobación es cargar autonomous-work / /autonomo con la ruta del
  documento, no escribir código en esta misma conversación.

## Origen (memoria)

Cristalizada por petición explícita del usuario (2026-12-19): "dejar
instalada una skill de brainstorming en el hub", adaptando el método de la
skill brainstorming de obra/superpowers (licencia MIT; texto leído en
https://raw.githubusercontent.com/obra/superpowers/main/skills/brainstorming/SKILL.md).
Atribución: método adaptado de obra/superpowers, skill brainstorming
(https://github.com/obra/superpowers), bajo licencia MIT; se adapta el
método al ecosistema del hub; no se copian sus scripts ni su servidor de
visual companion. Vía petición: salta el umbral de repetición, no el
patrón ni el validador. Evidencia de las ocurrencias reales del mismo
procedimiento (idea, preguntas, diseño escrito, construcción recién
aprobada):

- memory/global/profile.md (2026-12-16/17): §Dos modos de agente
  (basic/extreme decididos antes de operar) y §Skills, cristalización
  desde memoria repetida o a pedido.
- memory/global/MEMORY.md (2026-12-17): hechos estables, dos modos con
  piso duro común, gate push-reviewer, skills como borrador hasta OK.
- Procedencia histórica: adaptada a partir del método de trabajo del hub
  original; la evidencia de uso quedó en el hub privado, no en esta plantilla.
- templates/agent-area/README.md (2026-12-17): el molde y su checklist
  de 6 decisiones tomadas ANTES de copiar (autonomía, deny list,
  verificación, aislamiento, herramientas solo-lectura, piloto).
- templates/agent-area/examples/sre-concept/README.md (2026-12-17):
  segunda instanciación del molde, la idea "SRE autónomo" llevada a diseño
  en concepto (sin registrar, sin credenciales, piloto tabletop) antes de
  cualquier construcción real.

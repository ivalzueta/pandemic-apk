# Spec: guía paso a paso («Turno»)

## Problema

Pandemic tiene un flujo de partida fijo: preparar, y luego repetir turnos de robar dos cartas de jugador y robar cartas de infección, con epidemias intercaladas. La app obliga hoy al jugador a saltar entre las pestañas Partida, Jugadores, Tablero y Mapa para registrar cada cosa, y a acordarse de qué toca después. El usuario quiere lo contrario: que la app le vaya pidiendo lo que pasa, en orden, y que él solo conteste.

## Solución

Una nueva pestaña **Turno**, la primera de la barra, con una guía paso a paso. La app arranca en ella (también tras «Nueva partida»). Las demás pestañas se mantienen tal cual para consultar o corregir.

- **Preparación guiada.** Número de jugadores y nombre de cada uno (en orden de turno); número de epidemias (4, 5 o 6); modo (Sin apuntar o Apuntando); si se incluyen eventos; mano inicial de cada jugador, jugador por jugador y en los dos modos; preparación del mazo de jugadores con las epidemias (montones, los mayores arriba); e infección inicial: las 9 cartas en orden, con los cubos que se ponen en cada una (3 ciudades con 3 cubos, 3 con 2 y 3 con 1).
- **Turnos con nombre.** «Turno de Ana». Los turnos rotan solo en el orden dado. Cada turno empieza directamente en robar: no hay paso de acciones.
- **Robar 2 cartas de jugador.** En Sin apuntar, por cada carta: «¿Es epidemia? Sí / No». En Apuntando: «¿Qué carta salió?» con la lista de cartas pendientes.
- **Epidemia en tres pasos.** 1) «Sube la tasa de infección a X» (la app lo hace sola). 2) «Roba la carta del fondo del mazo de infección: ¿qué ciudad?» (se ponen 3 cubos). 3) «Baraja el descarte y ponlo encima», con un botón «Hecho». Después continúa el robo que quedaba pendiente.
- **Infección.** «Infecta N ciudades», con N igual a la tasa actual. Una lista de ciudades por probabilidad (las más probables primero, el resto debajo) con filtro de color. Se toca la que salió, una por una.
- **Deshacer.** El botón Deshacer de siempre anula lo último y la guía vuelve al paso anterior con su pregunta. No hay botón «Atrás» propio.
- **Partidas guardadas antiguas.** Si hay una partida empezada sin datos de guía, la guía pide solo los nombres y a quién le toca, y sigue desde el robo. La partida no se pierde.

## Historias de usuario

### Pestaña Turno y arranque
1. Como jugador, quiero una pestaña «Turno» como primera de la barra, para encontrar la guía sin buscarla.
2. Como jugador, quiero que la app arranque siempre en Turno, para que lo primero que vea sea lo que toca hacer.
3. Como jugador, quiero que «Nueva partida» me lleve a Turno y pida confirmación como ahora, para no borrar la partida por error.
4. Como jugador, quiero que las pestañas Partida, Jugadores, Tablero y Mapa sigan como están, para consultar y corregir cuando lo necesite.
5. Como jugador, quiero ver en cada momento un solo paso con una sola pregunta, para no tener que decidir dónde registrar.
6. Como jugador, quiero ver quién tiene el turno y en qué fase está (robar, infectar), para saber dónde estamos sin pensar.

### Preparación: jugadores y configuración
7. Como jugador, quiero indicar cuántos jugadores somos (de 2 a 4), para que la app ajuste las manos y los montones.
8. Como jugador, quiero escribir el nombre de cada jugador en orden de turno, para que la guía me hable por nombre.
9. Como jugador, quiero que cada campo de nombre diga a qué jugador corresponde («Jugador 1», «Jugador 2»…), para no mezclar el orden.
10. Como jugador, quiero poder dejar un nombre sin escribir y que la guía use «Jugador N», para no quedarme bloqueado.
11. Como jugador, quiero elegir 4, 5 o 6 epidemias, para fijar la dificultad.
12. Como jugador, quiero elegir el modo Sin apuntar o Apuntando, para registrar con el detalle que quiera.
13. Como jugador, quiero elegir si se incluyen las cartas de evento, para que el mazo cuadre con mi caja.
14. Como jugador, quiero que la guía avance al siguiente paso de preparación en cuanto confirme el actual, para no tocar «Siguiente» sin necesidad de más pantallas.
15. Como jugador, quiero ver un resumen de la configuración antes de repartir, para detectar un error de número de jugadores o epidemias.
16. Como jugador, quiero que el modo no se pueda cambiar a mitad de partida, para no estropear el seguimiento (regla ya vigente).

### Preparación: mano inicial
17. Como jugador, quiero que la guía me pida la mano inicial de cada jugador, uno por uno y por su nombre, para registrar quién tiene qué desde el principio.
18. Como jugador, quiero que la mano inicial se pida también en Sin apuntar, para que la partida parta del mismo punto en los dos modos.
19. Como jugador, quiero que el número de cartas de cada mano sea el que corresponde a los jugadores que somos (4, 3 o 2 cartas), para no contarlas yo.
20. Como jugador, quiero poder elegir las cartas de la mano con filtro de color y ver las eventos aparte, para encontrarlas rápido.
21. Como jugador, quiero que una carta ya asignada a otro jugador no se pueda elegir otra vez, para no duplicarla.
22. Como jugador, quiero que las cartas de las manos queden descontadas de las pendientes en Apuntando, para que la lista de pendientes sea exacta.

### Preparación: mazo de jugadores
23. Como jugador, quiero que la guía me diga cuántos montones hay y cuántas cartas lleva cada uno, para barajar las epidemias en el mazo correctamente.
24. Como jugador, quiero que me indique que los montones mayores van arriba, para montar el mazo igual que la app.
25. Como jugador, quiero confirmar con un botón «Hecho» que el mazo está preparado, para que la guía pase a la infección inicial.
26. Como jugador, quiero que al confirmar se creen los montones de jugadores en la app, para que Jugadores y su riesgo de epidemia funcionen desde ya.

### Preparación: infección inicial
27. Como jugador, quiero que la guía me pida las 9 cartas de infección inicial una por una, en orden, para registrar el arranque sin saltar al Tablero.
28. Como jugador, quiero que para cada carta me diga cuántos cubos poner (3, 3, 3, 2, 2, 2, 1, 1, 1), para no equivocarme.
29. Como jugador, quiero ver cuántas cartas llevo de las 9 («Carta 4 de 9»), para saber cuánto falta.
30. Como jugador, quiero elegir cada ciudad de una lista con filtro de color, para registrarla rápido.
31. Como jugador, quiero que una ciudad ya robada en la infección inicial no se pueda elegir otra vez, para no registrar dos veces la misma.
32. Como jugador, quiero que al terminar la novena carta la guía pase directamente al primer turno, para empezar a jugar sin pasos vacíos.

### Turnos
33. Como jugador, quiero ver «Turno de Ana» con el nombre del jugador en grande, para saber a quién le toca.
34. Como jugador, quiero que el turno empiece directamente en robar cartas de jugador, para no pasar por un paso de acciones que no registro.
35. Como jugador, quiero que los turnos rotan solo en el orden de los nombres dados, para que nunca se salte ni se repita a nadie.
36. Como jugador, quiero ver «Carta 1 de 2» y «Carta 2 de 2» durante el robo, para saber cuántas llevo.
37. Como jugador, quiero ver, durante el turno, cuántas cartas de infección me tocan, para anticiparme.
38. Como jugador, quiero que al terminar la infección la guía pase sola al turno del siguiente jugador, para no tocar nada más.

### Robar cartas de jugador: Sin apuntar
39. Como jugador en modo Sin apuntar, quiero responder «¿Es epidemia? Sí / No» por cada carta, para registrar el robo sin tener que decir qué carta fue.
40. Como jugador en modo Sin apuntar, quiero que «No» cuente la carta como robada del montón actual, para que el riesgo de epidemia se actualice.
41. Como jugador en modo Sin apuntar, quiero que «Sí» lance la epidemia guiada, para no olvidar ningún paso.
42. Como jugador, quiero que los botones Sí y No midan al menos 44 px y estén separados, para no confundirlos al pulsar con prisa.

### Robar cartas de jugador: Apuntando
43. Como jugador en modo Apuntando, quiero que la guía me pregunte «¿Qué carta salió?» con la lista de cartas pendientes, para apuntar exactamente cuál fue.
44. Como jugador en modo Apuntando, quiero filtrar esa lista por color y ver las eventos aparte, para encontrar la carta rápido.
45. Como jugador en modo Apuntando, quiero poder indicar que la carta fue una epidemia desde esa misma pregunta, para no cambiar de pantalla.
46. Como jugador en modo Apuntando, quiero que una carta ya salida o ya repartida no aparezca como pendiente, para no apuntarla dos veces.

### Epidemia guiada
47. Como jugador, quiero que el paso 1 diga «Sube la tasa de infección a X» y que la app suba la tasa sola, para no tener que registrarlo.
48. Como jugador, quiero que el paso 1 me muestre la tasa nueva y la antigua, para entender el cambio.
49. Como jugador, quiero que el paso 2 diga «Roba la carta del fondo del mazo de infección: ¿qué ciudad?», para saber de dónde sale la carta.
50. Como jugador, quiero que el paso 2 me recuerde poner 3 cubos en esa ciudad, para no olvidarlo.
51. Como jugador, quiero elegir la ciudad de la epidemia de una lista con filtro de color, para registrarla sin buscar.
52. Como jugador, quiero que el paso 3 diga «Baraja el descarte y ponlo encima» con un botón «Hecho», para confirmar que lo he hecho físicamente.
53. Como jugador, quiero que, tras la epidemia, la guía continúe con el robo que quedaba (si la epidemia salió en la primera carta, la segunda), para no perder el hilo.
54. Como jugador, quiero que si la epidemia sale en la segunda carta, el robo termine y se pase a infectar, para no robar de más.
55. Como jugador, quiero que si salen dos epidemias en el mismo turno se guíen las dos, una detrás de otra, para no saltarme ninguna.
56. Como jugador, quiero que la epidemia quede marcada en el montón de jugadores en curso, para que el riesgo de la pestaña Jugadores baje como siempre.

### Infección
57. Como jugador, quiero que la guía diga «Infecta N ciudades» con N igual a la tasa de infección actual, para saber cuántas cartas robar.
58. Como jugador, quiero ver el contador de lo que llevo («1 de 3»), para saber cuántas faltan.
59. Como jugador, quiero una lista de ciudades con las más probables primero y su porcentaje, para tocar rápido la que salió.
60. Como jugador, quiero ver debajo, separadas, las ciudades menos probables, para poder registrar una carta rara sin salir de la guía.
61. Como jugador, quiero filtrar la lista por color con el mismo filtro de un color que ya conozco, para reducirla.
62. Como jugador, quiero tocar la ciudad que salió y que se registre en el descarte, para no usar otra pantalla.
63. Como jugador, quiero que cada ciudad se registre una por una y la lista se actualice con las probabilidades nuevas, para ver el efecto de cada carta.
64. Como jugador, quiero que una ciudad ya descartada o eliminada no aparezca en la lista, para no registrarla otra vez.
65. Como jugador, quiero que el filtro de color se reinicie a «Todos» al empezar cada infección, para no ver una lista vacía por error.

### Deshacer
66. Como jugador, quiero que Deshacer anule lo último que registré, para corregir un toque equivocado.
67. Como jugador, quiero que, tras deshacer, la guía vuelva al paso anterior con su pregunta, para responder de nuevo.
68. Como jugador, quiero que Deshacer funcione igual dentro de un turno, de una epidemia y de la preparación, para fiarme siempre del mismo botón.
69. Como jugador, quiero que Deshacer deshaga el cambio de tasa si estoy en el paso 2 o 3 de una epidemia, para no quedarme con una tasa que no corresponde.
70. Como jugador, quiero que deshacer el último paso de un turno devuelva el turno al jugador anterior, para que no se descuadre el orden.
71. Como jugador, quiero que no haya un botón «Atrás» propio, para no tener dos formas de deshacer.

### Partidas guardadas antiguas
72. Como jugador con una partida guardada de una versión anterior, quiero que no se pierda al actualizar, para seguir donde estaba.
73. Como jugador con una partida antigua, quiero que la guía me pida solo los nombres de los jugadores, para no repetir la preparación.
74. Como jugador con una partida antigua, quiero indicar a quién le toca, para seguir desde ahí.
75. Como jugador con una partida antigua, quiero que la guía continúe desde el robo de cartas de jugador, para no repetir pasos ya jugados.
76. Como jugador con una partida antigua, quiero que se conserve su número de jugadores, epidemias, modo y montones, para que nada cambie.

### Acceso, estilo y dispositivos
77. Como jugador, quiero que la pestaña Turno use el estilo «centro de control» ya aprobado, para que no parezca otra app.
78. Como jugador, quiero que todos los botones y filas de la guía midan al menos 44 px, para pulsarlos con el teléfono en la mesa.
79. Como jugador con baja visión, quiero que el texto de la guía tenga contraste de al menos 4.5:1, para leerlo con comodidad.
80. Como jugador con lector de pantalla, quiero que los botones de solo icono tengan nombre accesible, para saber qué hacen.
81. Como jugador, quiero que la guía se vea bien a 375×812 y en tablet, y en apaisado bajo, para usarla con el móvil o la tablet girada.
82. Como jugador, quiero que girar la pantalla no pierda el paso en el que estoy, para no tener que repetir una pregunta.
83. Como jugador, quiero que la app y la guía funcionen sin conexión, para jugar donde no haya red.
84. Como jugador, quiero que todo el texto de la guía esté en español, para entenderlo a la primera.
85. Como jugador, quiero que sin emojis ni arte del juego original, para una imagen coherente y sin problemas de derechos.

### Equipo
86. Como verificador, quiero que la guía exponga ganchos de prueba de cada paso (fase, jugador del turno, botones de respuesta), para automatizar la comprobación.
87. Como verificador, quiero poder simular una partida completa por lógica (preparación, turnos, epidemias, deshacer), para detectar errores de orden.
88. Como verificador, quiero que las pruebas actuales sigan pasando, para no tener regresiones.
89. Como verificador, quiero jugar una partida en el navegador a tamaño tablet y móvil, para validar la experiencia real.

## Decisiones de implementación

- **Vocabulario.** Se usa el del proyecto: montón, descarte, epidemia, tasa de infección, modo Sin apuntar / Apuntando, mano inicial.
- **Nueva pestaña.** «Turno» pasa a ser la primera de la barra, con icono y etiqueta como las demás, y la app arranca siempre en ella. «Nueva partida» también lleva a Turno. Las otras cuatro pestañas no cambian.
- **La guía se deriva del estado.** El paso actual es una función del estado guardado de la partida (configuración y montones de jugadores en `S.pl`, mazo de infección en `S.inf`, más los datos nuevos de guía). La interfaz solo pinta y conecta eventos; las reglas de qué toca después viven en la lógica pura.
- **Datos nuevos de guía en el estado.** Nombres de los jugadores en orden de turno, jugador al que le toca, y lo mínimo para saber en qué punto del turno estamos (marcas de dónde empezó el turno, paso de la epidemia en curso). Las cartas de jugador robadas en el turno y las ciudades infectadas en la infección se **derivan del estado de la partida** (montones de jugadores y mazo de infección) a partir de esas marcas, no de una cuenta propia de la guía: así cuentan también los registros hechos desde otras pestañas. Se guardan dentro del estado de la partida, de modo que Deshacer los recupera por el mecanismo de instantáneas ya existente. La normalización de partidas guardadas rellena los campos que falten.
- **Máquina de pasos (módulo de lógica).** Una función pura que, dado el estado, devuelve qué paso toca (preparación en su orden; robar carta 1 o 2 del jugador X; epidemia 1, 2 o 3; infectar la ciudad k de N; fin de mazo) y otra que aplica una respuesta y devuelve el estado siguiente. Reutiliza las funciones ya existentes: `Logica.drawPlayer`, `Logica.epidemic`, `Logica.drawInfection`, `Logica.startPlayerDeck`, `Logica.cartasPendientes`, `Logica.listaInfeccion` y `Logica.proximasInfecciones`, `Logica.cityState`, y la tasa a partir de `S.inf.epi`.
- **Preparación.** Orden fijo: jugadores y nombres; epidemias; modo; eventos; mano inicial de cada jugador (rellena `S.pl.dealt` en los dos modos); preparación del mazo de jugadores (crea `S.pl.piles` con los montones mayores arriba); infección inicial de 9 cartas en orden (3 con 3 cubos, 3 con 2, 3 con 1) sobre `S.inf`. Los ajustes de jugadores, epidemias, eventos y modo siguen siendo los mismos de `S.pl`.
- **Robo de cartas de jugador.** En Sin apuntar la respuesta «No» equivale a robar sin carta concreta y «Sí» abre la epidemia guiada. En Apuntando se elige la carta de la lista de pendientes con el mismo filtro de color que la hoja actual. Los dos modos se mantienen sin cambios en las otras pestañas.
- **Epidemia.** Tres pasos: 1) la app sube la tasa y lo muestra; 2) se elige la ciudad del fondo del mazo de infección (se avisa de los 3 cubos); 3) «Hecho» confirma que se ha barajado el descarte encima. El efecto en el estado es el de `Logica.epidemic` (marca el montón de jugadores actual, mueve la ciudad al descarte, baraja el descarte como montón superior, sube `S.inf.epi`). Tras el último paso se retoma el robo pendiente.
- **Infección.** El número de cartas es la tasa de infección actual. La lista usa la probabilidad de la siguiente carta (la de la pestaña Tablero y Mapa): arriba las ciudades con probabilidad mayor que cero ordenadas por probabilidad y nombre, debajo el resto. Filtro de un color con el mismo comportamiento que los demás ámbitos (tocar el activo o «Todos» vuelve a «Todos»), y reinicio a «Todos» al empezar cada infección. Un nuevo ámbito de filtro de vista, fuera del estado de la partida.
- **Turnos.** La rotación es solo por el orden de los nombres. Cada turno es: dos robos de cartas de jugador (con las epidemias que salgan), y la infección. Luego pasa el siguiente.
- **Deshacer.** Cada respuesta de la guía es una instantánea de Deshacer. No hay Atrás propio. El resultado de deshacer es que la guía, al derivarse del estado, vuelve a la pregunta anterior.
- **Partidas antiguas.** Una partida guardada con montones de jugadores y sin datos de guía entra en un asistente corto: nombres de los jugadores (se conserva el número de jugadores guardado) y a quién le toca; después continúa en el robo de cartas de jugador. La partida no se modifica salvo por esos datos nuevos.
- **Partida guardada con infección apuntada pero sin montones.** Sin datos de guía ni montones, la guía sigue la preparación pidiendo solo lo que falta: da por hecha la infección ya apuntada y no la repite. Si hay menos de 9 cartas de infección fuera del mazo, la infección inicial pide solo las restantes (empieza en la carta siguiente y con sus cubos); con 9 o más, o con alguna epidemia ya registrada, se salta la infección inicial y se pasa al primer turno.
- **Estilo.** Sistema visual «centro de control» ya aprobado (fondo, paneles, tipografía condensada, cian para foco, naranja para epidemia y acción principal, colores de enfermedad fijos). Botones de al menos 44 px, contraste de texto de al menos 4.5:1, nombres accesibles en los botones de solo icono, sin emojis ni arte del juego original.
- **Ganchos de prueba.** Se añaden `data-*` para la fase (preparación / robo / epidemia / infección), el jugador del turno, el paso de la epidemia y los botones de respuesta. Se conservan todos los ganchos existentes.
- **Service worker.** Si cambia la lista de archivos cacheados hay que subir la versión del caché; si solo cambia el contenido de los existentes, no es obligatorio. La app sigue sin build ni dependencias y funcionando sin conexión.
- **Mazo de jugadores agotado.** La guía muestra un paso final «Mazo agotado» y no ofrece más turnos.
- **Quién empieza.** En una partida nueva abre el primer jugador de la lista.
- **Mano inicial.** En los dos modos se eligen las cartas concretas de cada mano; quedan descontadas de las pendientes.
- **Deshacer en la preparación.** Cada respuesta de la preparación (nombres, epidemias, modo, eventos, cada mano, cada carta de la infección inicial) es un paso de Deshacer.
- **Registros desde otras pestañas.** Cuentan para el turno. La guía se recalcula siempre desde el estado: si a mitad de turno se apunta un robo en Jugadores o una infección en el Tablero, la guía lo cuenta (p. ej. con 1 de 2 ciudades ya infectadas desde el Tablero, pide solo la que falta; con un robo en Jugadores, pasa a la carta 2; si desde el Tablero se completa la infección, pasa al turno del siguiente jugador). Una epidemia lanzada desde otra pestaña cuenta como carta robada, sin los pasos guiados. Lo mismo en la infección inicial de la preparación.
- **Ciudad fuera del montón superior.** En la infección de la guía se mantiene el aviso de confirmación actual.
- **Rama.** `feat/guia-paso-a-paso`, creada sobre `feat/rediseno-centro-control`. PR propio, apilado sobre el PR 4.

## Decisiones de pruebas

- **Qué es una buena prueba.** Comprueba comportamiento observable (qué paso toca, qué estado resulta, qué ve el usuario), no detalles internos.
- **Seam de lógica (el principal).** La máquina de pasos vive en el módulo de lógica pura y se prueba con el ejecutor de pruebas de Node, sin interfaz. Dado un estado, comprueba qué paso toca y cómo avanza con cada respuesta. Incluye una **partida completa simulada**: preparación, varios turnos con rotación de jugadores, robos en los dos modos, epidemias con sus tres pasos, infección con tasa creciente y Deshacer. Referencia: las pruebas existentes de la lógica (lista de infección, pendientes, filtros, frase de riesgo).
- **Casos que deben cubrir las pruebas.** Rotación de turnos con 2, 3 y 4 jugadores; epidemia en la primera carta, en la segunda y dos en el mismo turno; paso de epidemia 1-2-3 y retorno al robo pendiente; deshacer en cada fase; infección con N igual a la tasa en cada una de las 7 casillas; mazo de jugadores agotado; partida antigua sin datos de guía (solo nombres y a quién le toca, luego robo); compatibilidad de partidas guardadas con o sin modo; registros hechos fuera de la guía (robo, infección y epidemia) que cuentan para el turno; partida sin montones con infección ya apuntada (menos de 9 y 9 o más).
- **Seam de interfaz.** El verificador juega una partida completa en el navegador, a tamaño tablet y a 375×812, comprobando cada paso, los ganchos de prueba, el contraste, el tamaño táctil de 44 px, el apaisado bajo, el giro de pantalla sin perder el paso, y una prueba de humo de las otras pestañas (registrar una carta, lanzar una epidemia, deshacer). Se comprueba también en modo sin conexión.
- **Regresión.** Todas las pruebas actuales siguen pasando, y se comprueban los comportamientos documentados en el contexto del proyecto (filtros de un color, barra fija del Tablero, marcadores del mapa, apaisado).

## Fuera de alcance

- Cartas de evento jugadas (Puente aéreo, Predicción, etc.). Población resiliente sigue en el Tablero.
- Brotes y cubos en el mapa (la guía solo dice cuántos cubos poner en la infección inicial y en la epidemia; no los lleva).
- Victoria y derrota, salvo el paso final «Mazo agotado».
- Límite de mano de 7 cartas.
- Un botón «Atrás» propio de la guía.
- Cambios en reglas, probabilidades o en el comportamiento de las otras cuatro pestañas.

## Notas adicionales

- La spec parte del resumen del grill-me; dos puntos del resumen (pestaña «Turno» como primera, y la prueba en navegador del verificador a tamaño tablet y móvil) son supuestos que el usuario no contestó y quedan como la opción recomendada.
- No hay glosario ni ADR en el repositorio; el vocabulario sale del contexto del proyecto.
- La spec no se publica en ningún tracker: la publica `eq-release` tras la aprobación del usuario.

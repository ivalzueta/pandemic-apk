# Spec: Mapa por colores

## Preguntas abiertas

Ninguna.

## Problem Statement

En el Tablero el mapa es pequeño, sobre todo en el móvil en vertical: un mapa de proporción 2:1 queda en unos 347x174 px. Las ciudades, sus nombres y sus porcentajes se ven mal y cuesta tocar la ciudad correcta. Además, el mapa comparte pantalla con la tasa, los brotes y la lista de infección, de modo que no puede crecer.

## Solution

Se crea una pestaña nueva, «Mapa», cuarta de la barra inferior, donde el mapa ocupa toda la pantalla disponible (también en el móvil en vertical, llenando el alto en vez de quedarse en una franja 2:1). Arriba hay cuatro botones de color (azul, amarillo, negro, rojo) y un botón «Todos» para elegir qué ciudades se ven. Al elegir colores, solo se ven las ciudades de esos colores (con sus conexiones mutuas) y el mapa se encuadra sobre su zona, de modo que las ciudades se ven grandes. Tocar una ciudad la apunta como carta de infección salida, igual que hoy. La tasa de infección y los brotes siguen sobre el mapa, y abajo está el dock de Epidemia y Deshacer.

El Tablero pierde el mapa y gana arriba una franja con la tasa (solo lectura) y los brotes; debajo siguen la nota de infección inicial, el descarte y la lista de infección, sin filtrar. La app sigue arrancando en Tablero.

## User Stories

### Pestaña Mapa

1. Como jugador, quiero una pestaña «Mapa» en la barra inferior junto a Tablero, Jugadores y Partida, para llegar al mapa grande con un toque.
2. Como jugador, quiero que la pestaña Mapa sea la cuarta de la barra y que las otras tres sigan donde estaban, para no desorientarme.
3. Como jugador, quiero que la app siga arrancando en Tablero, para que mi flujo de siempre no cambie.
4. Como jugador, quiero que el mapa ocupe toda la pantalla disponible entre los botones de color y el dock, para ver las ciudades lo más grandes posible.
5. Como jugador con el móvil en vertical (375x812), quiero que el mapa llene el alto y no se quede en una franja 2:1, para que las ciudades y sus porcentajes se lean.
6. Como jugador con el móvil apaisado (812x375), quiero que el mapa se adapte al espacio disponible sin quedar cortado, para usar la app en horizontal.
7. Como jugador con una tableta (1024x768 y 1200x1920), quiero que el mapa aproveche la pantalla, para usarla en mi partida real.
8. Como jugador, quiero que al girar el dispositivo el mapa se vuelva a encuadrar y a pintar con el tamaño correcto de etiquetas y áreas táctiles, para no ver nada desplazado.
9. Como jugador, quiero que la pestaña Mapa mantenga el mismo estilo (tema oscuro, tipografía, iconos, español) que el resto de la app, para que todo sea coherente.

### Filtro por colores

10. Como jugador, quiero cuatro botones de color (azul, amarillo, negro, rojo) arriba del mapa, para elegir qué enfermedades quiero ver.
11. Como jugador, quiero que cada botón de color se encienda y se apague por separado, para combinar los colores que me interesan.
12. Como jugador, quiero poder tener encendidos uno, varios o todos los colores a la vez, para ver justo lo que necesito.
13. Como jugador, quiero un botón «Todos» que encienda los cuatro colores, para volver a ver el mundo entero de un toque.
14. Como jugador, quiero distinguir sin dudas qué botones están encendidos y cuáles apagados, sin depender solo del color (por ejemplo con el símbolo de la enfermedad y un estado marcado), para leerlos bien.
15. Como jugador, quiero que cada botón de color lleve su símbolo de enfermedad y un nombre accesible, para identificarlo y para que lo lea un lector de pantalla.
16. Como jugador, quiero que los botones tengan un área táctil de al menos 44 px, para pulsarlos sin fallar.
17. Como jugador, quiero que, con colores elegidos, solo se vean las ciudades de esos colores con su símbolo, su halo, su nombre, sus porcentajes y sus anillos, para que el mapa sea más claro.
18. Como jugador, quiero ver las conexiones entre dos ciudades visibles, para seguir las rutas dentro de la selección.
19. Como jugador, quiero que las ciudades de los colores no elegidos y las líneas que llegan a ellas no se vean, para que no estorben.
20. Como jugador, quiero que no se pueda apagar el único color encendido (el botón sigue encendido), para tener siempre algo que ver en el mapa.
21. Como jugador, quiero que al intentar apagar el único color encendido salga un aviso corto («Elige al menos un color»), para entender por qué no se apaga y no pensar que la app falla.
22. Como jugador, quiero que tocar donde había una ciudad oculta no haga nada, para no apuntar una carta de un color que no he elegido.
23. Como jugador, quiero que el estado de cada ciudad visible (en el mazo, descartada, eliminada, superior) se vea igual que en el Tablero de antes, para seguir leyendo el mapa como siempre.

### Encuadre

24. Como jugador, quiero que al cambiar la selección el mapa encuadre la zona que contiene todas las ciudades visibles, para verlas grandes sin tener que hacer zoom a mano.
25. Como jugador, quiero que el encuadre deje un margen alrededor de las ciudades visibles, para que ninguna quede pegada al borde ni bajo un marcador.
26. Como jugador, quiero que con «Todos» el mapa encuadre el mundo entero, para tener la vista global.
27. Como jugador, quiero que el encuadre sea válido (no se salga del mapa ni deje huecos absurdos), para que el mapa no se vea roto.
28. Como jugador, quiero que al cambiar la selección el encuadre se recalcule aunque ya hubiera hecho zoom o arrastrado, para volver siempre a una vista útil.
29. Como jugador, quiero que una selección con una sola ciudad cercana o con ciudades muy juntas no se amplíe hasta un zoom absurdo, para que el encuadre siga siendo legible.
30. Como jugador, quiero que una selección con ciudades repartidas por todo el mundo se encuadre como la vista completa, para no ver un recorte extraño.

### Apertura y estado

31. Como jugador, quiero que al abrir la pestaña Mapa estén siempre los cuatro colores elegidos, para empezar siempre con el mundo entero.
32. Como jugador, quiero que al salir de la pestaña y volver, la selección vuelva a ser «Todos», para no sorprenderme con un filtro olvidado.
33. Como jugador, quiero que la selección no se guarde al cerrar la app, para que cada sesión empiece limpia.
34. Como jugador, quiero que cambiar de color no modifique la partida (descarte, mazo, brotes, tasa), para que el filtro sea solo una vista.
35. Como jugador con una partida guardada de la versión anterior, quiero que cargue igual que antes, para no perder mi partida.

### Gestos

36. Como jugador, quiero poder pellizcar para acercar y alejar el mapa, para ver más detalle.
37. Como jugador, quiero poder arrastrar el mapa, para moverme por él.
38. Como jugador, quiero que un doble toque acerque el mapa, igual que ahora, para hacer zoom rápido.
39. Como jugador, quiero un botón «Ver todo» cuando haya acercado el mapa, para volver al encuadre general.
40. Como jugador, quiero que «Ver todo» vuelva al encuadre de la selección actual, para no perder el filtro que he elegido.
41. Como jugador, quiero que el botón «Ver todo» no quede tapado por los marcadores ni los botones de color, para poder pulsarlo.
42. Como jugador, quiero que arrastrar o pellizcar sobre un marcador no mueva ni haga zoom del mapa de forma extraña, para que los gestos sean previsibles.

### Apuntar cartas desde el mapa

43. Como jugador, quiero tocar una ciudad visible para apuntarla como carta de infección salida, para registrar el robo sin salir del mapa.
44. Como jugador, quiero que la carta apuntada vaya al descarte, igual que hoy en el Tablero, para que el estado sea el mismo desde cualquier pestaña.
45. Como jugador, quiero que salga el aviso con Deshacer tras apuntar una ciudad, para corregir un toque equivocado.
46. Como jugador, quiero que el doble toque sobre una ciudad acerque el mapa en vez de apuntarla, para poder hacer zoom sin registrar cartas por error.
47. Como jugador, quiero que un toque registre la ciudad correcta aunque haya zoom y aunque las ciudades estén juntas, para no apuntar la vecina.
48. Como jugador, quiero que un toque nunca registre una ciudad oculta por el filtro, para no apuntar una carta que no veo.
49. Como jugador, quiero que lo apuntado desde el Mapa aparezca enseguida en el descarte y en la lista del Tablero, para que ambas pestañas coincidan.
50. Como jugador, quiero que lo apuntado desde el Tablero aparezca enseguida en el Mapa, para que ambas pestañas coincidan.

### Tasa, brotes y dock sobre el mapa

51. Como jugador, quiero ver la tasa de infección arriba a la derecha del mapa, para consultarla sin salir de él.
52. Como jugador, quiero ver los brotes abajo a la izquierda del mapa con los botones − y +, para anotarlos al momento.
53. Como jugador, quiero que la tasa sea solo de lectura y que los brotes se cambien solo con − y +, para no cambiarlos por error al tocar el mapa.
54. Como jugador, quiero que los botones de brotes tengan un área táctil de al menos 44 px, para pulsarlos sin fallar.
55. Como jugador, quiero que los marcadores se queden fijos en su esquina cuando acerco o muevo el mapa, para encontrarlos siempre en el mismo sitio.
56. Como jugador, quiero que los marcadores no tapen ninguna ciudad visible tras el encuadre, para poder tocarlas todas.
57. Como jugador, quiero que un toque sobre un marcador no registre una carta del mapa que haya debajo, para no apuntar una infección sin querer.
58. Como jugador, quiero ver abajo el mismo dock de Epidemia y Deshacer que en el Tablero, para lanzar epidemias y deshacer desde el mapa.
59. Como jugador, quiero que al lanzar una epidemia desde el Mapa la tasa cambie sola y el descarte se mueva como en el Tablero, para que el flujo sea el mismo.
60. Como jugador, quiero que Deshacer en el Mapa revierta la última acción, sea de cualquier pestaña, para corregir errores.
61. Como jugador, quiero que al llegar a 8 brotes salga el aviso de Derrota, como hoy, para saber que la partida está perdida pero poder corregir un error.
62. Como jugador, quiero que los marcadores tengan contraste suficiente sobre el mapa, para leerlos en cualquier zona.

### Tablero

63. Como jugador, quiero que el mapa desaparezca del Tablero, para que el Tablero deje de duplicar la pestaña Mapa.
64. Como jugador, quiero una franja arriba del Tablero con la tasa de infección (solo lectura) y su texto «n epidemias», para ver cuántas cartas toca robar.
65. Como jugador, quiero en esa franja los brotes con − y +, para anotarlos desde el Tablero.
66. Como jugador, quiero que la tasa de la franja destaque la casilla actual y marque como superadas las anteriores, igual que en el mapa, para leer el avance de la partida.
67. Como jugador, quiero que los brotes de la franja tengan un nombre accesible («n de 8 brotes») y se anuncie el cambio, para que también se lean con lector de pantalla.
68. Como jugador, quiero que debajo de la franja sigan la nota de infección inicial, el descarte y la lista de infección, como hasta ahora, para no perder lo que ya usaba.
69. Como jugador, quiero que la lista de infección del Tablero no se filtre por el color elegido en el Mapa, para ver siempre la lista completa.
70. Como jugador, quiero que lo que cambie en la franja (tasa y brotes) se vea igual en el Mapa y al revés, para que los valores coincidan en todas las pestañas.
71. Como jugador, quiero que sin el mapa la lista del Tablero tenga más espacio en el móvil, para ver más montones sin desplazarme tanto.
72. Como jugador, quiero que la franja y las áreas táctiles del Tablero midan al menos 44 px, para pulsar sin fallar.

### Conexión, compatibilidad y calidad

73. Como jugador, quiero que la app y la pestaña Mapa funcionen sin conexión, para usarlas en cualquier mesa.
74. Como jugador, quiero que la interfaz nueva esté en español, para entender todo el texto.
75. Como persona que mantiene la app, quiero que no se use arte del juego original ni recursos de red, para respetar los derechos de autor y funcionar sin conexión.
76. Como jugador con una partida guardada con la versión anterior (partidas A y B del contexto del proyecto), quiero que cargue igual y que lo apuntado se vea bien en el Mapa y en el Tablero, para seguir mi partida.
77. Como jugador con una instalación anterior de la app, quiero que se actualice a la versión nueva al tener conexión, para no quedarme con archivos viejos mezclados.
78. Como jugador, quiero que la pestaña Mapa no cambie la lógica del juego (mazos, epidemias, brotes), para que los números sean los mismos que antes.

## Implementation Decisions

- **Pestaña nueva.** La barra inferior pasa a cuatro pestañas: Tablero, Jugadores, Partida y Mapa (la nueva es la cuarta). La app sigue arrancando en Tablero y no guarda la pestaña activa.
- **Estado.** No cambia el estado guardado ni su clave de almacenamiento. La selección de colores es estado de vista, efímero, fuera del estado de la partida y del historial de Deshacer: se reinicia a los cuatro colores cada vez que se abre la pestaña Mapa y no se persiste. Cambiar el filtro no es un paso de Deshacer.
- **Pintado del mapa.** Se reutiliza el mapa que ya existe (océano, continentes, halos, símbolos, anillos y porcentajes) sin cambiar su aspecto. El filtro oculta del todo las ciudades no elegidas y las conexiones en las que alguna de las dos puntas no está visible; las ciudades ocultas no son tocables.
- **Tamaño del mapa.** En la pestaña Mapa el contenedor llena el alto y el ancho disponibles entre la fila de botones de color y el dock, también en vertical. El encuadre inicial se calcula para esa vista, no para un 2:1 fijo.
- **Cálculo del encuadre.** Va en la lógica del mapa (no en el HTML): dada una selección de colores y el tamaño de la vista, devuelve el encuadre que contiene todas las ciudades visibles con un margen. El resultado debe pasar por la validación de encuadre que ya existe (`limitarEncuadre`). Con los cuatro colores equivale al mundo entero. El margen debe cubrir además el espacio ocupado por los marcadores de tasa y brotes y el botón «Ver todo», de modo que no tapen ninguna ciudad visible (se confirma en la verificación). Hay que limitar el zoom máximo del encuadre para selecciones con ciudades muy juntas.
- **Selección y gestos.** El encuadre se vuelve a calcular cada vez que cambia la selección, aunque el usuario haya movido o ampliado el mapa. «Ver todo» vuelve al encuadre de la selección actual. Los gestos (pellizco, arrastre, doble toque) se conservan sin cambios; el encuadre sigue fuera de `S` y los gestos llaman a `setView`, no a `render()`.
- **Toque sobre ciudades.** El toque más cercano debe considerar solo las ciudades visibles. Registra la carta igual que hoy en el Tablero (va al descarte, aviso con Deshacer, doble toque acerca).
- **Marcadores sobre el mapa.** La tasa (arriba a la derecha, solo lectura) y los brotes (abajo a la izquierda, con − y +) se reutilizan en la pestaña Mapa, con el mismo comportamiento y los mismos datos que ya existen (nombre accesible, contador anunciado, estado de máximo, Derrota al llegar a 8). Siguen fuera del `svg` del mapa y no se mueven con el zoom.
- **Dock.** La pestaña Mapa lleva el mismo dock de Epidemia y Deshacer que el Tablero.
- **Tablero.** Se quita el mapa. Arriba queda una franja con la tasa (solo lectura, con «n epidemias») y los brotes (− y +); debajo siguen, sin cambios, la nota de infección inicial, el descarte y la lista de infección sin filtrar. Las mismas acciones existentes sirven para ambas pestañas; no hay acciones nuevas de juego.
- **Botones de color.** Cuatro botones por enfermedad más «Todos», con símbolo, nombre accesible, estado encendido/apagado visible por algo más que el color y áreas táctiles de al menos 44 px. «Todos» enciende los cuatro. El único color encendido no se puede apagar: el botón sigue encendido y sale el aviso corto «Elige al menos un color».
- **Caché y sin conexión.** Hay que subir la versión de la caché del service worker (hoy v25) porque cambian los archivos cacheados. Todo funciona sin conexión y sin recursos de red.
- **Estilo.** Mismo estilo que ya existe: fondo verde petróleo, tipografía condensada, iconos SVG propios, español, sin emojis y sin arte del juego original.

### Decisión posterior a la aprobación (ticket 03)

- Nombres y porcentajes en la pestaña Mapa (decisión del usuario, en dos pasos): con «Todos» encendido no se muestran nombres ni porcentajes, aunque se acerque el mapa. Con uno o varios colores elegidos (no los cuatro), el porcentaje de cada ciudad se ve siempre, a cualquier zoom, y el nombre solo al acercar (k ≥ 2, el mismo umbral que el Tablero). Motivo: en vertical, con un color que va de un continente a otro, los nombres a zoom bajo se amontonaban y no se leían. El Tablero no cambia.
- Como al filtrar las etiquetas se ven a cualquier zoom, el encuadre de la selección deja sitio para ellas: ninguna etiqueta visible (porcentaje y, si se ve, nombre) queda cortada por el borde del mapa ni bajo los marcadores.

## Testing Decisions

- **Qué es un buen test.** Se prueba el comportamiento externo (qué se ve, qué se encuadra, qué carta se registra), no la implementación interna.
- **Seam 1: cálculo del encuadre (pruebas con `node --test`).** El cálculo vive en la lógica del mapa. Dado un conjunto de colores y el tamaño de la vista, el encuadre contiene todas sus ciudades con margen y es válido según `limitarEncuadre`. Se cubren al menos: un color, varios colores, los cuatro (mundo entero), varias proporciones de vista (vertical, apaisada, tableta) y ciudades muy juntas (zoom acotado). Antecedente: los tests que ya existen de la geometría del mapa (encuadre y toque más cercano) en la carpeta de tests.
- **Seam 2: navegador con la vista previa, a 375x812, 812x375 y 1024x768.** Se comprueba:
  - que solo se ven las ciudades elegidas (y sus conexiones mutuas);
  - que el encuadre las contiene y que ningún marcador ni «Ver todo» tapa una ciudad visible (se aplica la comprobación de ciudades tapadas del contexto del proyecto);
  - que un toque registra la ciudad correcta y no una oculta;
  - el Tablero con su franja de tasa y brotes, y su lista de infección sin filtrar;
  - las partidas guardadas A y B del contexto del proyecto;
  - que funciona sin conexión.
- **Seam 3 (más tarde): tablet Android real (1200x1920).** Prueba manual posterior, con la partida del usuario respaldada antes y restaurada después.
- **Notas de prueba.** En el mapa, esperar más de 400 ms tras un toque simple por la espera de doble toque. «Ver todo» se pinta un fotograma después de un cambio de encuadre.

## Out of Scope

- Filtrar por color la lista de infección o la pestaña Jugadores.
- Cambiar el aspecto del mapa (colores, halos).
- Guardar la selección de colores.
- Cambiar la lógica del juego.

## Further Notes

- El repositorio no tiene glosario ni ADRs; el vocabulario sale del documento de contexto del proyecto y de la spec de montones-y-lista (sección «Ampliación»), de la que se reutilizan los marcadores de tasa y brotes.
- Los identificadores de carta (0 a 47 ciudades por color y nombre, 48 a 52 eventos) no cambian.
- Los marcadores de tasa y brotes que hoy van sobre el mapa del Tablero pasan a la pestaña Mapa y, en el Tablero, a una franja en la parte superior. El riesgo principal es que, con el mapa a pantalla completa en vertical, esos marcadores y los botones de color reduzcan el área libre; se resuelve con el margen del encuadre y se comprueba en la verificación.
- Al girar la tableta del usuario (Xiaomi, MIUI) la página se recarga y vuelve a Tablero; es un comportamiento conocido ajeno a esta feature.

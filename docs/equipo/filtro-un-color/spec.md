# Spec: Filtro de un color y sin contador de brotes

## Preguntas abiertas

Ninguna. Las dos preguntas iniciales las ha resuelto el usuario (ver «Textos de lista vacía» en las decisiones de implementación).

## Problem Statement

Hoy el filtro de colores del Mapa deja encender varios colores a la vez, con un aviso («Elige al menos un color») cuando se intenta apagar el último. Es más complicado de lo que hace falta: en la práctica el jugador quiere ver un color o verlo todo. Además, en las otras dos pantallas donde se elige una carta entre muchas (la lista del mazo de infección del Tablero y la hoja «¿Qué carta salió?» de Jugadores) no hay ningún filtro, y hay que recorrer listas largas para encontrar la ciudad o carta que ha salido.

Por último, el contador de brotes ocupa sitio en el Tablero y en el Mapa, y el jugador ya lleva los brotes en el tablero físico, así que la app no necesita contarlos.

## Solution

Todos los filtros funcionan igual: una fila de botones, con un solo color activo a la vez.

- En el Mapa, la fila actual (Azul, Amarillo, Negro, Rojo y «Todos») pasa a ser de selección única. Tocar un color muestra solo ese color; tocar el color ya elegido o «Todos» vuelve a ver todo. Desaparecen la selección múltiple y el aviso «Elige al menos un color».
- En el Tablero aparece una fila igual, fija bajo la franja, que filtra solo la lista del mazo de infección.
- En la hoja «¿Qué carta salió?» (Jugadores, modo Apuntando) aparece una fila con los cuatro colores, «Eventos» y «Todos».
- Cada filtro es independiente, empieza en «Todos» cada vez que se entra en su pantalla y no se guarda.

Se quita el contador de brotes de todas las pantallas. La franja del Tablero se queda solo con la tasa de infección, y el Mapa solo con el marcador de la tasa.

## User Stories

### Filtro del Mapa de un solo color

1. Como jugador, quiero tocar un color en el Mapa y ver solo las ciudades de ese color, para centrarme en una enfermedad.
2. Como jugador, quiero que tocar otro color cambie la vista a ese otro color (sin sumarse al anterior), para que siempre sea una sola enfermedad.
3. Como jugador, quiero que tocar el color ya elegido vuelva a mostrar todo, para deshacer el filtro con el mismo botón.
4. Como jugador, quiero un botón «Todos» que muestre todas las ciudades, para volver al mundo entero de un toque.
5. Como jugador, quiero que al abrir la pestaña Mapa esté elegido «Todos», para empezar siempre con la vista completa.
6. Como jugador, quiero que ya no haya selección de varios colores ni el aviso «Elige al menos un color», para no tener reglas que recordar.
7. Como jugador, quiero ver sin dudas cuál es el botón activo (no solo por el color: con el símbolo y un estado marcado), para leer bien el filtro.
8. Como jugador, quiero que «Todos» se vea activo cuando no hay ningún color elegido, para saber que veo todo.
9. Como jugador, quiero que los botones de color conserven su símbolo y su nombre accesible, para identificarlos y para que los lea un lector de pantalla.
10. Como jugador, quiero que cada botón tenga un área táctil de al menos 44 px, para pulsarlo sin fallar.
11. Como jugador, quiero que con un color elegido el mapa se encuadre sobre las ciudades de ese color, para verlas grandes sin hacer zoom a mano.
12. Como jugador, quiero que «Ver todo» vuelva al encuadre de la selección actual, para no perder el filtro que he elegido.
13. Como jugador, quiero que con «Todos» no se vean ni nombres ni porcentajes, para que el mapa completo no se sature.
14. Como jugador, quiero que con un color elegido el porcentaje se vea siempre, a cualquier zoom, para leer la probabilidad sin acercarme.
15. Como jugador, quiero que con un color elegido el nombre se vea al acercar el mapa (k ≥ 2), para que no se amontonen los nombres.
16. Como jugador, quiero que solo se pinten y se puedan tocar las ciudades del color elegido, para no apuntar por error una carta de otro color.
17. Como jugador, quiero que tocar donde había una ciudad oculta no haga nada, para no registrar una carta que no veo.
18. Como jugador, quiero que apuntar una ciudad visible siga funcionando igual (descarte, aviso con Deshacer, doble toque que acerca), para no relearlo.
19. Como jugador, quiero que cambiar de color en el Mapa no modifique la partida ni cree un paso de Deshacer, para que el filtro sea solo una vista.
20. Como jugador, quiero que al girar el dispositivo el filtro elegido se mantenga y el mapa se reencuadre, para no perder lo que miraba.

### Filtro de la lista del mazo de infección (Tablero)

21. Como jugador, quiero una fila de botones (Azul, Amarillo, Negro, Rojo y «Todos») en el Tablero, para filtrar la lista donde elijo la carta de infección que salió.
22. Como jugador, quiero que la fila quede fija bajo la franja de la tasa y siga visible al desplazar la lista, para cambiar de color sin volver arriba.
23. Como jugador, quiero que al elegir un color solo se vean las filas de ese color en cada montón, para encontrar antes la ciudad.
24. Como jugador, quiero que un montón sin ninguna ciudad visible se oculte entero (cabecera incluida), para no ver bloques vacíos.
25. Como jugador, quiero que los porcentajes de cada ciudad no cambien al filtrar (se calculan con todo el mazo), para que la probabilidad siga siendo la real.
26. Como jugador, quiero que tocar un color ya elegido o «Todos» vuelva a ver toda la lista, para deshacer el filtro con un toque.
27. Como jugador, quiero que el «Descarte» se siga viendo completo, para ver siempre lo que ha salido.
28. Como jugador, quiero que la nota de infección inicial y el resto del Tablero queden como están, para no perder lo que ya uso.
29. Como jugador, quiero poder registrar una carta desde la lista filtrada y que el filtro se mantenga después, para apuntar varias seguidas del mismo color.
30. Como jugador, quiero que las cabeceras de montón sigan mostrando los recuentos del montón entero, para saber cuántas cartas quedan en él.
31. Como jugador, quiero que, si no queda ninguna ciudad del color elegido en el mazo, salga un texto que lo diga, para no pensar que la lista falla.
32. Como jugador, quiero que la fila de botones tenga áreas táctiles de al menos 44 px y estado marcado más allá del color, para pulsarla y leerla bien.
33. Como jugador, quiero que el filtro del Tablero no se vea afectado por el del Mapa ni al revés, para que cada pantalla vaya a lo suyo.
34. Como jugador, quiero que al volver a la pestaña Tablero el filtro esté en «Todos», para no sorprenderme con una lista recortada.

### Filtro de la hoja «¿Qué carta salió?» (Jugadores)

35. Como jugador en modo Apuntando, quiero una fila de botones (Azul, Amarillo, Negro, Rojo, «Eventos» y «Todos») en la hoja «¿Qué carta salió?», para encontrar la carta que he robado.
36. Como jugador, quiero que con un color elegido solo se vean las cartas pendientes de ese color y no los eventos, para ver solo lo que busco.
37. Como jugador, quiero que con «Eventos» se vean solo los eventos, para apuntar un evento sin recorrer toda la lista.
38. Como jugador, quiero que tocar el botón ya elegido o «Todos» vuelva a ver toda la lista, para deshacer el filtro con un toque.
39. Como jugador, quiero que la hoja siempre se abra con «Todos», para no encontrarme una lista recortada.
40. Como jugador, quiero que elegir la carta siga cerrando la hoja y apuntándola igual que ahora, para no cambiar mi flujo.
41. Como jugador, quiero que, si no quedan cartas del color o de eventos, salga un texto que lo diga con la fila visible, para poder cambiar de filtro.
42. Como jugador, quiero que la lista de pendientes de solo lectura de la pestaña Jugadores no se filtre, para ver siempre todo lo que falta.
43. Como jugador, quiero que la fila tenga áreas táctiles de al menos 44 px y estado marcado más allá del color, para pulsarla y leerla bien.
44. Como jugador, quiero que la fila de la hoja sea independiente de los filtros del Mapa y del Tablero, para que no se mezclen.
45. Como jugador, quiero que cancelar la hoja y volver a abrirla (otro robo) empiece de nuevo en «Todos», para empezar siempre limpio.

### Independencia y estado de los filtros

46. Como jugador, quiero que cada filtro (Mapa, lista del Tablero, hoja) sea independiente de los otros, para que cambiar uno no altere los demás.
47. Como jugador, quiero que cada filtro vuelva a «Todos» al entrar en su pestaña o al abrir la hoja, para empezar siempre sin filtro.
48. Como jugador, quiero que los filtros no se guarden al cerrar la app, para que cada sesión empiece limpia.
49. Como jugador, quiero que cambiar un filtro no cree pasos de Deshacer ni modifique la partida, para que Deshacer solo revierta acciones de juego.
50. Como jugador, quiero que el filtro se conserve al repintar la pantalla por una acción de juego dentro de la misma pestaña (registrar una carta, lanzar epidemia), para no tener que volver a elegirlo.
51. Como jugador, quiero que los tres filtros se comporten igual (un color a la vez, tocar el activo o «Todos» vuelve a todo), para aprenderlo una sola vez.

### Sin contador de brotes

52. Como jugador, quiero que el contador de brotes desaparezca del Mapa, para que quede más sitio para el mapa.
53. Como jugador, quiero que el contador de brotes desaparezca de la franja del Tablero, para que la franja sea más compacta.
54. Como jugador, quiero que la franja del Tablero muestre solo la tasa de infección (con «n epidemias» y casillas actual/superadas), para consultar cuántas cartas toca robar.
55. Como jugador, quiero que el Mapa muestre solo el marcador de la tasa, arriba a la derecha y de solo lectura, para consultarla sin salir de él.
56. Como jugador, quiero que la app ya no muestre el aviso «Derrota» por brotes, para no ver una cifra que la app no cuenta.
57. Como jugador, quiero llevar los brotes en el tablero físico sin que la app me los pida ni me los enseñe, para que la app solo siga los mazos.
58. Como jugador, quiero que el encuadre del Mapa ya no reserve sitio para los brotes (abajo a la izquierda), para aprovechar más pantalla.
59. Como jugador en apaisado bajo (812x375), quiero que la disposición se adapte sin la fila de brotes, para usar bien el espacio.
60. Como jugador, quiero que el aviso de Derrota y los botones − y + de brotes no aparezcan en ninguna pestaña ni tamaño, para tener una app coherente.
61. Como jugador con una partida guardada con brotes (por ejemplo la partida A con 2 brotes), quiero que cargue igual que antes sin errores, para no perder mi partida.
62. Como jugador, quiero que Deshacer siga funcionando con las partidas antiguas (cuyo historial tiene brotes), para corregir errores como siempre.

### Compatibilidad y calidad

63. Como jugador, quiero que la app funcione sin conexión, para usarla en cualquier mesa.
64. Como jugador, quiero que todo el texto nuevo esté en español, para entender la interfaz.
65. Como persona que mantiene la app, quiero que no haya dependencias, recursos de red ni arte del juego original, para respetar los derechos de autor y funcionar sin conexión.
66. Como jugador con una instalación anterior, quiero que la app se actualice a la versión nueva al tener conexión, para no mezclar archivos viejos y nuevos.
67. Como jugador con las partidas A y B del contexto del proyecto, quiero que carguen igual y que lo apuntado se vea bien en el Mapa, el Tablero y la hoja, para seguir mi partida.
68. Como jugador, quiero que los tres tamaños de pantalla de prueba (375x812, 812x375, 1024x768) muestren las filas de botones sin solaparse con otros elementos y con áreas táctiles de 44 px, para usarlas en cualquier dispositivo.
69. Como jugador, quiero que la lógica del juego (mazos, epidemias, curas, tasa) no cambie, para que los números sean los mismos.

## Implementation Decisions

- **Un solo color a la vez.** El estado del filtro del Mapa pasa de un conjunto de colores a un valor único: un color o «todos». Elegir un color distinto lo sustituye; elegir el ya activo o «Todos» vuelve a «todos». Se eliminan la lógica de varios colores y el aviso de «Elige al menos un color».
- **Una sola forma de filtro.** Los tres filtros comparten el mismo componente de botones y la misma regla de selección (un color, tocar el activo o «Todos» vuelve a todo). Solo cambian las opciones: la fila del Mapa y la del Tablero tienen los cuatro colores y «Todos»; la de la hoja añade «Eventos» (cinco opciones más «Todos»).
- **Estado de vista independiente por filtro.** Hay tres valores de vista separados (Mapa, lista del Tablero, hoja), todos fuera del estado de la partida, del almacenamiento local y del historial de Deshacer. Cada uno se reinicia a «todos» al entrar en su pestaña (el Mapa y el Tablero) o al abrir la hoja. Un repintado dentro de la misma pestaña (registrar una carta, epidemia) conserva el filtro.
- **Ganchos de prueba.** Se mantienen los del Mapa (`[data-filtros]`, `[data-a="filtro"][data-v="B|Y|K|R|todos"]`, `aria-pressed`). Para distinguir las tres filas se propone que cada contenedor de filtros lleve un identificador de ámbito (valores `mapa`, `infeccion` y `hoja`) y que los botones lleven el mismo ámbito, de modo que una acción sepa a qué filtro pertenece. La hoja añade el valor `E` (Eventos). Con un color elegido, `aria-pressed` es verdadero solo en ese botón; con «todos», solo en «Todos».
- **Mapa.** Se mantienen sin cambios el reencuadre a la selección, «Ver todo» al encuadre de la selección y las etiquetas (con «Todos», ni nombres ni porcentajes; con un color, porcentaje siempre y nombre con k ≥ 2). Solo se pintan y se pueden tocar las ciudades del color elegido. El cálculo de encuadre por color sigue en la lógica del mapa; con un solo color se pasa un conjunto de un elemento.
- **Tablero: fila fija.** La fila de botones va debajo de la franja y es fija (sticky) para seguir visible al desplazar la lista. El resto del Tablero (nota de infección inicial, descarte) queda igual. La fila solo filtra la lista del mazo de infección: oculta las filas de otros colores y oculta entero el montón que se quede sin ninguna ciudad visible. El «Descarte» no se filtra.
- **Porcentajes sin renormalizar.** Los porcentajes y los recuentos por color de las cabeceras de montón se calculan con todo el mazo; el filtro solo esconde filas y montones.
- **Cálculo puro.** El filtrado de los montones de la lista de infección por color y el de las cartas pendientes por color o eventos se hacen con funciones puras en la lógica, probadas con `node --test`. La interfaz solo las llama y pinta el resultado.
- **Ancla de desplazamiento.** La compensación de scroll al registrar desde la lista se ancla al montón por su índice `data-g`; el filtro no debe cambiar ese índice (aunque se oculten montones), para que la compensación siga funcionando.
- **Hoja «¿Qué carta salió?».** La fila de botones se añade encima de la lista de la hoja. Con un color solo se ven las cartas pendientes de ese color y no los eventos; con «Eventos», solo eventos. Elegir una carta cierra la hoja como ahora. La lista de pendientes de solo lectura de Jugadores no se filtra (la hoja y la lista comparten pintado, pero el filtro solo se aplica a la hoja).
- **Textos de lista vacía (decisión del usuario).**
  - Hoja «¿Qué carta salió?»: si el color elegido no tiene cartas pendientes, se ve «No quedan cartas de este color»; con «Eventos» sin cartas, «No quedan eventos». La fila de botones sigue visible.
  - Lista del Tablero: si el color elegido no tiene ciudades en el mazo, se ve «No quedan ciudades de este color en el mazo» en lugar de la lista. La fila de botones sigue visible.
- **Quitar el contador de brotes.** Se elimina el marcador de brotes (con sus botones − y +) de la franja del Tablero y del Mapa, el aviso «Derrota», los estilos propios de los brotes (incluida la fila de brotes del apaisado bajo) y la reserva de sitio para brotes en el encuadre del Mapa. La franja del Tablero se queda con la tasa; el Mapa con el marcador de la tasa.
- **Qué se borra y qué se queda (propuesta más simple).**
  - Se borran las acciones de subir y bajar brotes de la interfaz y el aviso de Derrota, porque nadie las llamaría y dejarlas sería código muerto.
  - `S.board.outbreaks` se queda en el estado guardado (y en `fresh`/`normalize`) para que las partidas antiguas carguen y para no tocar el formato guardado; no se muestra ni se cambia.
  - La lógica pura de brotes (`changeOutbreaks`, `MAX_OUTBREAKS`) se queda en `logica.js` mientras los tests existentes la cubran. Se acepta como deuda y se anota en las mejoras pendientes, en vez de borrarla ahora (menos riesgo, ningún cambio de comportamiento).
- **Estado guardado.** No cambia el formato del estado guardado ni su clave de almacenamiento. Las partidas A y B del contexto del proyecto siguen cargando.
- **Caché y sin conexión.** Se sube la versión de `CACHE` del service worker (hoy `pandemic-v30`) porque cambian los archivos cacheados. Sin dependencias ni recursos de red.
- **Estilo y accesibilidad.** Mismo estilo que la app: tema oscuro, tipografía condensada, iconos SVG propios, español, sin emojis y sin arte del juego original. Áreas táctiles de al menos 44 px. Estado activo visible más allá del color (símbolo y estado marcado) y `aria-pressed`.

## Testing Decisions

- **Qué es un buen test.** Se prueba el comportamiento externo (qué se ve, qué carta se registra, qué filas quedan), no la implementación interna.
- **Seam 1: funciones puras con `node --test`.** Si se añaden cálculos a la lógica, se prueban ahí:
  - filtrar los montones de la lista de infección por color: se quitan las filas de otros colores, se omite el montón vacío, los porcentajes de las filas que quedan son los de la lista completa, «todos» devuelve la lista intacta;
  - filtrar las cartas pendientes por color o por eventos: con un color no hay eventos, con «Eventos» solo eventos, «todos» devuelve todo;
  - la regla de selección única (elegir otro sustituye, el activo o «todos» vuelve a todo), si se implementa como función pura.
  Antecedentes: los tests existentes de `listaInfeccion`, `cartasPendientes` y del encuadre por colores. Los tests de brotes de la lógica se mantienen.
- **Seam 2: interfaz en la vista previa, a 375x812, 812x375 y 1024x768,** con los ganchos `data-*` existentes más los nuevos de ámbito. Se comprueba:
  - Mapa: un color a la vez, tocar el activo o «Todos» vuelve a todo, no hay aviso de «Elige al menos un color», etiquetas por modo, solo se tocan las ciudades del color, «Ver todo» al encuadre de la selección, ninguna ciudad tapada por marcadores (comprobación del contexto) ni fuera del mapa;
  - Tablero: la fila queda fija al desplazar la lista, las filas y montones se ocultan bien, los porcentajes no cambian, el descarte sigue completo, registrar una carta con filtro mantiene el filtro y la compensación de scroll;
  - hoja «¿Qué carta salió?»: color, «Eventos», «Todos», estado vacío, siempre se abre en «Todos»; la lista de solo lectura de Jugadores no se filtra;
  - independencia de los tres filtros y reinicio al entrar o al abrir; sin guardado ni pasos de Deshacer;
  - no existe `[data-marcador="brotes"]` ni los botones − y + de brotes en ninguna pantalla, ni aviso de Derrota; la franja y el Mapa muestran solo la tasa;
  - áreas táctiles de 44 px de las filas de botones (con la animación de la hoja terminada);
  - las partidas A y B cargan sin errores (A tiene 2 brotes guardados);
  - sin conexión.
- **Notas de prueba.** En el mapa esperar más de 400 ms tras un toque simple; «Ver todo» se pinta un fotograma después de un cambio de encuadre; comprobar que el modal está abierto antes de contar `[data-elegir]`.

## Out of Scope

- Filtrar el descarte.
- Filtrar la lista de pendientes de solo lectura de Jugadores.
- Recordar los filtros (entre pestañas o entre sesiones).
- Compartir un filtro entre pantallas.
- Renormalizar los porcentajes.
- Cualquier otro rediseño.
- Las mejoras pendientes del informe de mapa-por-colores, salvo las que caigan solas al quitar los brotes.
- Borrar la lógica pura de brotes y el campo guardado de brotes (se dejan para una limpieza posterior).

## Further Notes

- Esta spec modifica a la de mapa-por-colores. Sustituye el filtro de varios colores por uno de un solo color, quita el aviso «Elige al menos un color» y quita los brotes. Historias de esa spec afectadas (numeración de esa spec):
  - Filtro de varios colores y aviso, sustituidas por las historias 1 a 8 y 20 de esta spec:
    - 11 (encender y apagar cada botón por separado).
    - 12 (uno, varios o todos a la vez).
    - 13 («Todos» enciende los cuatro; ahora vuelve a todo).
    - 20 (no apagar el único color).
    - 21 (aviso «Elige al menos un color»).
  - Redactadas para varios colores, que ahora son un color o «Todos»:
    - 14 (botones encendidos y apagados; ahora hay un activo).
    - 17 («colores elegidos»).
    - 24 (encuadre de la «selección»; se mantiene con un solo color).
    - 31 y 32 (al abrir, «los cuatro colores elegidos» pasa a «Todos»).
  - Brotes, Derrota y sus marcadores, anuladas:
    - 52 (brotes abajo a la izquierda con − y +).
    - 53 (brotes solo con − y +).
    - 54 (áreas táctiles de los botones de brotes).
    - 61 (aviso de Derrota a 8 brotes).
    - 65 (brotes con − y + en la franja del Tablero).
    - 67 (nombre accesible y anuncio de los brotes).
    - 78 (la lógica de brotes no cambia: se mantiene, pero ya no se muestra).
  - Redactadas con la tasa y los brotes juntos, que ahora son solo la tasa:
    - 34 (el filtro no modifica brotes ni tasa; la tasa se mantiene).
    - 55 (marcadores fijos en su esquina; queda el de la tasa).
    - 56 (los marcadores no tapan ciudades; queda el de la tasa).
    - 57 (un toque sobre un marcador no registra carta; queda el de la tasa).
    - 62 (contraste de los marcadores).
    - 70 (tasa y brotes coinciden entre Tablero y Mapa; queda solo la tasa).
    - 72 (la franja del Tablero y sus áreas táctiles de 44 px; la franja queda solo con la tasa).
  - 41 y 42 (el botón «Ver todo» y los gestos sobre marcadores) se mantienen, pero con un único marcador (la tasa) en el Mapa.
- Vocabulario del proyecto: «Tablero», «Jugadores», «Partida», «Mapa»; modo «Apuntando»; «montón» (estrato) de la lista de infección; «Descarte»; «franja».
- Los identificadores de carta (0 a 47 ciudades por color y nombre, 48 a 52 eventos) no cambian.
- Al quitar los brotes ya no existe la condición de Derrota en la app: el jugador la controla en el tablero físico.

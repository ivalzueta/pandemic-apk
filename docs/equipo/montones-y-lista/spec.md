# Spec: montones-y-lista

## Problema

En la pestaña Tablero no se pueden leer las cartas de infección ni sus probabilidades. A zoom 1x el mapa no muestra nombres ni porcentajes, y en tableta tampoco se leen bien. Para saber qué ciudad es probable hay que acercar el mapa y buscarla.

La pestaña Jugadores tiene demasiado. Obliga a ver una cuadrícula de 53 cartas («toca para registrar»), cuando al usuario solo le interesan los montones de robar, para saber cuándo llegan las epidemias. Le da igual qué cartas concretas se roban. A veces quiere apuntarlas para saber qué cartas quedan en el mazo, pero no siempre, y hoy no puede elegir.

## Solución

**Tablero.** Bajo el mapa se añade una lista con todas las cartas que quedan en el mazo de infección, agrupadas por montones de arriba abajo, empezando por el montón superior. Cada carta muestra su nombre, su color o símbolo de enfermedad y su probabilidad de salir en el próximo robo. Tocar una carta de la lista la registra igual que tocarla en el mapa. El mapa, los marcadores y la tira de descarte no cambian.

**Jugadores, al preparar.** Además de jugadores, epidemias y eventos, se elige el **modo de juego** para toda la partida: **Sin apuntar** (solo se pulsa «Robar») o **Apuntando** (al robar se toca la carta que salió). La marca opcional de la mano inicial se mantiene como ahora.

**Jugadores, durante la partida.** Se muestran en grande los montones de robar, con las cartas que quedan en cada uno y si su epidemia ya salió o sigue oculta, y una línea con la probabilidad de epidemia en este turno. Desaparece la cuadrícula de 53 cartas. En modo Apuntando, al robar se elige la carta que salió y la app muestra las cartas que quedan por salir, ordenadas por color y con los eventos aparte. En modo Sin apuntar no se muestra esa lista. El botón Epidemia funciona como ahora en los dos modos.

## Historias de usuario

### Lista de infección en el Tablero

1. Como jugador, quiero ver bajo el mapa una lista con las cartas del mazo de infección, para leer las ciudades sin tener que acercar el mapa.
2. Como jugador, quiero que la lista esté agrupada por montones, empezando por el montón superior, para saber qué ciudades salen antes.
3. Como jugador, quiero que cada montón de la lista lleve su nombre (Montón superior, Intermedio, Fondo o Mazo completo) y su número de cartas, para situarme en el mazo.
4. Como jugador, quiero que cada carta muestre el nombre de la ciudad, para identificarla sin ambigüedad.
5. Como jugador, quiero que cada carta muestre su color y el símbolo de su enfermedad, para reconocerla sin depender solo del tono.
6. Como jugador, quiero que cada carta muestre su probabilidad de salir en el próximo robo, para decidir con información.
7. Como jugador, quiero que las cartas de los montones inferiores que no pueden salir en el próximo robo muestren 0 %, para ver claramente cuáles están a salvo.
8. Como jugador, quiero distinguir probabilidad alta, media y nula con el mismo criterio de tres niveles que el mapa, para detectar riesgos de un vistazo.
9. Como jugador, quiero que la lista se actualice al instante tras registrar una carta, lanzar una epidemia o deshacer, para ver siempre el estado real.
10. Como jugador, quiero que la lista tenga el mismo orden y las mismas probabilidades que el mapa, para que ambas vistas nunca se contradigan.
11. Como jugador, quiero que las cartas del descarte y las eliminadas no aparezcan en la lista del mazo y sigan en la tira de descarte, para ver solo lo que aún puede salir.
11a. Como jugador, quiero que dentro de un montón las cartas salgan por color (azul, amarillo, negro, rojo) y luego por nombre, para localizar una ciudad rápido.
12. Como jugador, quiero que, con el mazo vacío, la lista lo indique claramente, para no pensar que falla.
13. Como jugador, quiero que tras una epidemia la lista muestre el nuevo montón superior con las cartas barajadas, para ver qué ciudades vuelven a estar en riesgo.
14. Como jugador, quiero que la lista se lea bien en móvil vertical (375x812), para usarla con una mano.
15. Como jugador, quiero que la lista se lea bien en móvil apaisado (812x375), para colocar el móvil como prefiera.
16. Como jugador con tableta (1024x768 y 1200x1920), quiero que la lista aproveche el espacio y los textos se lean sin esfuerzo, para sentarme a jugar sin acercar la pantalla.
17. Como jugador, quiero que las filas de la lista tengan un área táctil de al menos 44 px, para no tocar la carta vecina por error.

### Registrar desde la lista

18. Como jugador, quiero registrar una carta de infección tocándola en la lista, para no depender de buscarla en el mapa.
19. Como jugador, quiero que registrar desde la lista se comporte exactamente como desde el mapa, para no aprender dos formas distintas.
20. Como jugador, quiero ver el mismo aviso con opción de Deshacer tras registrar desde la lista, para corregir un toque equivocado.
21. Como jugador, quiero que se me pida confirmación al tocar una carta que no está en el montón superior, para evitar errores.
22. Como jugador, quiero que una carta de la lista que está en el montón superior se registre directamente, para ir rápido en el caso normal.
23. Como jugador, quiero un aviso claro si la carta está en el descarte o eliminada del juego, y que no se registre nada ni se añada un paso de deshacer, para que el historial no se llene de acciones vacías.
24. Como jugador, quiero que registrar desde la lista no desplace ni cambie el zoom del mapa, para no perder mi encuadre.
25. Como jugador, quiero que al avanzar la partida y la lista cambiar de tamaño no se mueva bruscamente lo que estoy tocando, para no registrar la carta equivocada.
26. Como jugador, quiero que el aviso de infección inicial (carta n de 9) siga apareciendo, para no perder la cuenta de la preparación.

### Lo que no cambia en el Tablero

27. Como jugador, quiero que el mapa siga igual (zoom de 1x a 4x, desplazamiento, ciudades, conexiones), para no reaprender lo que ya conocía. *(Sustituida en parte por la ampliación: cambia el aspecto del mapa; zoom, desplazamiento, ciudades y conexiones se conservan, historias 93 a 100.)*
28. Como jugador, quiero que la pista de tasa, los brotes y las curas sigan igual, para conservar mis marcadores. *(Sustituida por la ampliación: tasa y brotes pasan a ir sobre el mapa, historias 101 a 130. Las curas ya se quitaron del Tablero y no vuelven.)*
29. Como jugador, quiero que la tira de descarte siga permitiendo eliminar una carta del juego con confirmación, para reflejar Población resiliente.
30. Como jugador, quiero que el resumen de estratos del mazo siga disponible y no se contradiga con la lista nueva, para tener ambas vistas coherentes.

### Preparar la partida de jugadores

31. Como jugador, quiero elegir en la preparación el modo de juego (Sin apuntar o Apuntando), para decidir si quiero registrar las cartas que salen.
32. Como jugador, quiero que cada modo tenga una descripción corta («solo pulsas Robar» y «tocas la carta que salió»), para entender la diferencia sin dudar.
33. Como jugador, quiero ver el modo elegido resaltado, para saber cuál está activo antes de empezar.
34. Como jugador, quiero que el modo elegido se mantenga durante toda la partida, para no tener que decidirlo en cada robo.
35. Como jugador, quiero seguir eligiendo número de jugadores, epidemias y eventos como hoy, para no perder opciones.
36. Como jugador, quiero seguir viendo los montones resultantes antes de empezar, para comprobar que la configuración es la correcta.
37. Como jugador, quiero seguir pudiendo marcar de forma opcional la mano inicial, para que esas cartas no cuenten como pendientes.
38. Como jugador, quiero que si no marco la mano inicial la app funcione igual, para no tener que hacerlo siempre.
39. Como jugador en modo Sin apuntar, quiero poder saltarme la mano inicial sin que se me ofrezca nada más sobre cartas, para empezar rápido.
40. Como jugador, quiero que Reiniciar mazo de jugadores (en la pestaña Partida) me devuelva a la preparación con el modo elegible otra vez, para poder cambiar de modo, que no se puede con la partida empezada.
40a. Como jugador, quiero que una partida nueva venga con Sin apuntar preseleccionado, para empezar rápido sin tocar nada.

### Montones de robar durante la partida

41. Como jugador, quiero ver los montones de robar en grande, para leerlos de un vistazo con el móvil sobre la mesa.
42. Como jugador, quiero ver en cada montón cuántas cartas quedan, para saber cuánto falta para la siguiente epidemia.
43. Como jugador, quiero saber si la epidemia de cada montón ya salió o sigue oculta, para saber si todavía puede aparecer.
44. Como jugador, quiero distinguir el montón actual de los ya terminados y de los pendientes, para ver dónde estoy.
45. Como jugador, quiero una línea con la probabilidad de epidemia en este turno, para saber el riesgo inmediato.
46. Como jugador, quiero que esa línea use los mismos cálculos de hoy, para fiarme de ella.
47. Como jugador, quiero que la cuadrícula de 53 cartas («toca para registrar») desaparezca, para tener una pantalla más limpia.
48. Como jugador, quiero ver el total de cartas que quedan en el mazo de jugadores, para saber cuánto dura la partida.
49. Como jugador, quiero un aviso claro cuando el mazo se agota, para no confundirme con un robo imposible.
50. Como jugador, quiero que los montones y la línea se lean bien en móvil vertical, apaisado y en tableta, para usar la app en cualquier dispositivo.
51. Como jugador, quiero que el botón Robar tenga un área táctil de al menos 44 px, para pulsarlo sin fallar.

### Robar en modo Sin apuntar

52. Como jugador en modo Sin apuntar, quiero robar con un solo toque en «Robar», para no gastar tiempo en algo que no me interesa.
53. Como jugador en modo Sin apuntar, quiero que el montón actual baje en uno al robar, para que el contador siga al día.
54. Como jugador en modo Sin apuntar, quiero no ver la lista de cartas que quedan, para tener la pantalla limpia.
55. Como jugador en modo Sin apuntar, quiero poder deshacer un robo, para corregir un toque equivocado.
56. Como jugador en modo Sin apuntar, quiero que no se me pida nunca elegir una carta, para no interrumpir el ritmo de juego.

### Robar en modo Apuntando

57. Como jugador en modo Apuntando, quiero que al pulsar «Robar» se me pida elegir la carta que salió, para apuntarla.
58. Como jugador en modo Apuntando, quiero elegir la carta entre las que aún pueden salir, para no marcar una carta repetida.
58a. Como jugador en modo Apuntando, quiero que la app no me deje robar sin indicar qué carta salió, para que la lista de pendientes sea siempre fiable.
59. Como jugador en modo Apuntando, quiero poder cancelar la elección sin que se robe nada, para corregir un toque accidental.
60. Como jugador en modo Apuntando, quiero que tras elegir la carta el montón actual baje en uno y la carta salga de la lista de pendientes, para que todo cuadre.
61. Como jugador en modo Apuntando, quiero poder deshacer un robo, para que la carta vuelva a la lista y el montón recupere su cuenta.
62. Como jugador en modo Apuntando, quiero ver las cartas que quedan por salir en el mazo de jugadores, para saber qué puede venir.
63. Como jugador en modo Apuntando, quiero que esas cartas estén ordenadas por color, para localizarlas rápido.
64. Como jugador en modo Apuntando, quiero que los eventos aparezcan aparte de las ciudades, para distinguirlos.
65. Como jugador en modo Apuntando, quiero ver cuántas cartas quedan por salir en cada color y en los eventos, para tener una idea de conjunto.
66. Como jugador en modo Apuntando, quiero que las cartas de la mano inicial no cuenten como pendientes, para que la lista sea correcta.
67. Como jugador en modo Apuntando, quiero que si no marqué la mano inicial la lista siga funcionando, para no estar obligado a hacerlo.
68. Como jugador en modo Apuntando, quiero que si desactivé los eventos no aparezca su grupo, para no ver cartas que no existen en mi partida.
69. Como jugador en modo Apuntando, quiero que las cartas de la lista de pendientes tengan un área táctil de al menos 44 px, para elegir sin fallar.
70. Como jugador en modo Apuntando, quiero que no existan manos por jugador, turnos ni descartes, para que la app siga siendo simple.

### Epidemia

71. Como jugador, quiero que el botón Epidemia funcione igual que hoy en los dos modos, para no reaprender el flujo.
72. Como jugador, quiero que al lanzar una epidemia se marque la epidemia del montón actual como ya salida, para ver el riesgo real.
73. Como jugador, quiero que tras una epidemia la lista de infección del Tablero muestre el estado nuevo, para ver el efecto.
74. Como jugador, quiero deshacer una epidemia y que montones, lista y probabilidades vuelvan a su estado anterior, para corregir errores.
75. Como jugador en modo Apuntando, quiero que una epidemia no exija elegir ninguna carta de jugador, para que el flujo sea el de siempre.

### Partidas guardadas y persistencia

76. Como jugador con una partida guardada con la versión anterior, quiero que cargue entera, para no perder el seguimiento en curso.
77. Como jugador con una partida antigua sin modo guardado, quiero que se cargue en Apuntando si ya tiene cartas de jugador registradas y en Sin apuntar si no, para seguir jugando sin configurar nada.
78. Como jugador con una partida antigua en la que ya registré cartas de jugador, quiero que no se pierdan ni queden ocultas, para no perder lo apuntado.
79. Como jugador, quiero que el modo elegido se conserve si cierro y abro la app, para no volver a elegirlo.
80. Como jugador, quiero que restaurar con Deshacer una instantánea antigua sin modo no rompa la app, para poder deshacer sin riesgo.
81. Como jugador, quiero que Nueva partida reinicie también el modo a su valor inicial, para empezar de cero de verdad.
82. Como jugador, quiero que los montones, las cartas apuntadas y la mano inicial se conserven al cerrar y abrir la app, para no perder el progreso.
83. Como jugador, quiero que la app siga funcionando sin conexión, para usarla en una mesa sin cobertura.
84. Como jugador, quiero que la app siga arrancando en la pestaña Tablero, para tener siempre la misma vista al sentarme.

### Diseño y consistencia visual

85. Como jugador, quiero que lo nuevo mantenga el mismo diseño visual (tema oscuro, tipografía condensada, iconos propios), para que la app se vea coherente.
86. Como jugador, quiero que toda la interfaz nueva esté en español, con la nomenclatura ya usada, para entenderla sin esfuerzo.
87. Como jugador, quiero que todas las áreas táctiles nuevas sean de al menos 44 px, para no fallar al tocar.
88. Como jugador, quiero que al girar el dispositivo no se pierda el estado ni cambie lo que he elegido, para no perder el hilo.
89. Como jugador, quiero que la app no pida recursos de red, para que sea rápida y privada.
90. Como jugador con la app instalada desde Chrome en una tableta Android de 1200x1920, quiero que la lista y los montones se lean y se toquen bien, para usarla en mi partida real.
91. Como jugador, quiero que Deshacer siga funcionando para todo lo nuevo, para corregir cualquier toque equivocado.
92. Como jugador, quiero que la pestaña Partida siga igual, para no perder el panel de estado.

## Decisiones de implementación

- **Modo de juego en el estado de jugadores.** La configuración de jugadores guarda un modo con dos valores: Sin apuntar y Apuntando. Se elige en la preparación, junto a jugadores, epidemias y eventos, y vale para toda la partida de jugadores. No se puede cambiar con la partida empezada: para cambiarlo hay que reiniciar el mazo de jugadores en la pestaña Partida (o empezar Nueva partida), lo que devuelve a la preparación. Valor inicial de una partida nueva: Sin apuntar, preseleccionado.
- **Compatibilidad.** Al cargar y al restaurar una instantánea de Deshacer, si falta el modo, se rellena así: si la partida antigua ya tiene cartas de jugador registradas (la lista de cartas robadas no está vacía), Apuntando; en otro caso, Sin apuntar. Los demás campos de jugadores (jugadores, epidemias, eventos, mano inicial, montones y cartas registradas) no cambian de forma ni de significado. No cambia la clave de almacenamiento `pandemic-tracker-v1` ni hay migración destructiva. El valor de modo desconocido o inválido se trata como si faltase.
- **Lógica pura (módulo de lógica existente).** Se añaden funciones sin DOM:
  - Resolución del modo de una configuración de jugadores (aplica la regla de compatibilidad y descarta valores inválidos).
  - Cartas que quedan por salir en el mazo de jugadores: a partir de la mano inicial, las cartas registradas y la inclusión de eventos, devuelve las ciudades por color y los eventos aparte, con el número de pendientes de cada grupo. Una carta de la mano inicial no cuenta como pendiente. Si no hay mano inicial marcada, funciona igual.
  - Lista de infección: devuelve, por montón de arriba abajo, las cartas del mazo con su identificador, su color y su probabilidad de salir en el próximo robo, con un orden determinista. La probabilidad sale del cálculo por estratos existente; la lista no duplica reglas.
- **Registro desde la lista.** Tocar una carta de la lista invoca la misma acción de registro de infección que el mapa, de modo que el aviso, el Deshacer, la confirmación fuera del montón superior y el bloqueo en descarte o eliminada son idénticos y compartidos, no copiados.
- **Pestaña Jugadores, preparación.** Se añade el selector de modo y se mantiene lo demás (jugadores, epidemias, eventos, montones resultantes y mano inicial opcional).
- **Pestaña Jugadores, partida.** Se sustituye la cuadrícula de 53 cartas por: montones de robar en grande (cartas que quedan, epidemia salida u oculta, montón actual destacado), línea de probabilidad de epidemia en este turno y total de cartas que quedan. El botón Robar y el botón Epidemia se mantienen.
- **Robar según el modo.** En Sin apuntar, Robar avanza el montón actual sin carta. En Apuntando, Robar abre una selección con las cartas aún pendientes; al elegir, avanza el montón y registra la carta. Cancelar no cambia nada. En Apuntando no se puede robar sin indicar qué carta salió. Cada robo es un paso de Deshacer en el historial existente.
- **Lista de pendientes (solo Apuntando).** Ciudades ordenadas por color y eventos en un grupo aparte; cada grupo indica cuántas cartas quedan. En Sin apuntar no se muestra.
- **Sin manos, turnos ni descartes.** No se modela quién tiene qué carta, de quién es el turno ni el descarte de jugadores.
- **Lista de infección en el Tablero.** Se coloca debajo del mapa. Convive con la tira de descarte y con el resumen de estratos; la implementación puede fusionar este resumen con los encabezados de montón de la lista siempre que se conserve la información (nombre, número de cartas y desglose por color) y el montón superior siga destacado. Lista solo las cartas que siguen en el mazo de infección; las descartadas y las eliminadas siguen en la tira de descarte, como ahora. El orden dentro de un montón es por color (azul, amarillo, negro, rojo) y después por nombre.
- **Diseño.** Mismo tema oscuro, tipografía condensada del sistema, iconos propios y símbolo de enfermedad que el tablero ya construido. Áreas táctiles de al menos 44 px. Diseño adaptable a móvil vertical (375x812), apaisado (812x375) y tableta (1024x768 y 1200x1920). Sin emojis ni recursos de red. Todo en español.
- **Sin conexión.** Si cambia algún archivo cacheado, se sube la versión `CACHE` del service worker.
- **Vocabulario.** Se usa el del proyecto: estratos, montón superior, fondo, descarte, eliminada del juego; para jugadores: montones, epidemia salida u oculta, mano inicial.

## Decisiones de pruebas

- **Qué es un buen test.** Prueba solo comportamiento externo observable (valores devueltos, estado resultante tras una acción, límites), no detalles internos.
- **Seam 1: lógica pura con `node --test`** (el mismo seam que ya usa el repositorio). Casos a cubrir:
  - Modo: partida antigua sin modo y con cartas registradas da Apuntando; sin cartas da Sin apuntar; modo ausente, nulo o inválido se trata como ausente; un modo válido se respeta; no muta la entrada; el estado inicial de una partida nueva es Sin apuntar.
  - Cartas que quedan: sin mano ni cartas registradas quedan todas (48 ciudades y 5 eventos, o 48 sin eventos); la mano inicial no cuenta como pendiente; una carta registrada sale de pendientes; sin eventos no hay grupo de eventos; los eventos van aparte; los grupos de ciudades salen ordenados por color; los conteos por grupo cuadran con las listas; no se cuentan dos veces las cartas repetidas entre mano y registradas.
  - Lista de infección: orden de montones del superior al fondo; cada carta aparece una vez; no incluye descarte ni eliminadas; la suma de cartas de la lista es igual al total del mazo; las probabilidades coinciden con las del cálculo por estratos existente; las del montón superior son k/tamaño con tope en 1; las de montones inferiores no alcanzados son 0; el orden dentro de un montón es por color (azul, amarillo, negro, rojo) y luego por nombre; el mazo vacío da lista vacía; tras una epidemia aparece el nuevo montón superior con las cartas barajadas.
  - Compatibilidad: restaurar una instantánea sin modo no falla.
- **Seam 2: interfaz en el navegador** (verificador, a 375x812, 812x375 y 1024x768). Cubre: lista bajo el mapa con nombre, símbolo y porcentaje legibles; registrar desde la lista con aviso, Deshacer, confirmación fuera del montón superior y bloqueo en descarte o eliminada sin paso de deshacer; el mapa, los marcadores y la tira de descarte sin cambios; selector de modo en la preparación; mano inicial opcional; montones en grande con estado de epidemia; línea de probabilidad; ausencia de la cuadrícula de 53 cartas; flujo de robar en cada modo (Apuntando con selección, cancelación y Deshacer; Sin apuntar sin selección y sin lista de pendientes); lista de pendientes por color con eventos aparte; Epidemia en ambos modos; carga de una partida guardada por la versión anterior (con y sin cartas registradas); persistencia tras recargar; áreas táctiles de al menos 44 px; sin solapes ni elementos cortados; funcionamiento sin conexión.
- **Seam 3: prueba en la tablet Android real** (1200x1920), con la app instalada desde Chrome. Se comprueba la legibilidad y el uso táctil de la lista del Tablero y de los montones, el flujo de ambos modos y la carga de una partida guardada. Tras actualizar, puede ser necesario recargar para que el service worker sirva los archivos nuevos.
- **Prior art.** Los tests existentes de lógica pura (probabilidades por estratos, montones de jugadores, epidemia, normalización de estados antiguos) y la prueba de interfaz del tablero ya construido.

## Fuera de alcance

- Manos y turnos por jugador, y descartes de jugadores.
- Cambios en el mapa, en los marcadores (tasa, brotes, curas) y en la pestaña Partida.
- Cambio de modo en mitad de la partida (salvo reiniciando el mazo de jugadores).
- Roles, expansiones, sincronización entre dispositivos y APK nativa.
- Reflejar la carta Predicción en el seguimiento.

## Notas adicionales

- El repositorio no tiene glosario ni ADRs. El vocabulario sale del documento de contexto del proyecto y de la spec del tablero original.
- Los identificadores de carta (0 a 47 ciudades por color y nombre, 48 a 52 eventos) se mantienen para no romper partidas guardadas.
- Hoy el robo sin carta y el robo con carta ya existen en la lógica; la feature los expone según el modo.
- La lista nueva del Tablero y el resumen de estratos pueden ocupar mucho espacio vertical en móvil: conviene revisarlo en la verificación a 375x812.

---

## Ampliación: mapa y marcadores sobre el mapa

### Preguntas abiertas

Ninguna. El usuario ha resuelto las tres que había: los brotes se cambian solo con los botones − y + (tocar una casilla no cambia el valor), el texto «n epidemias» se conserva como etiqueta pequeña junto a la tasa, y en apaisado los marcadores van siempre sobre el mapa, algo más pequeños y con al menos 44 px táctiles (si al verificar tapan demasiadas ciudades, se vuelve a decidir).

### Qué cambia

Se amplía la feature con dos cambios que ha pedido el usuario.

**Mapa con otro aspecto.** Se mantienen el mismo mapa, las mismas 48 ciudades y las mismas conexiones, y se redibuja con un aire parecido al del tablero original del juego, sin copiar su arte. Rasgos: océano azul oscuro con un brillo sutil, continentes en azul más claro, ciudades luminosas según el color de su enfermedad y líneas de conexión claras y finas. La app conserva su identidad: tipografía, iconos y símbolos de enfermedad. No se usan logos, nombres ni ilustraciones del juego original, y no se descarga nada de red.

**Tasa y brotes sobre el mapa, como en el tablero.** Los brotes van en una columna abajo a la izquierda del mapa, de 0 a 8. La tasa de infección va en una fila arriba a la derecha, con sus 7 casillas. Se quita el panel de marcadores que hoy está bajo el mapa. Las curas ya se quitaron del Tablero en un cambio anterior y no vuelven.

**Comportamiento actual que se conserva (así está hoy).**
- La tasa es solo un indicador. No se toca. Se calcula a partir de las epidemias ocurridas: las casillas anteriores a la actual salen tachadas y la actual se destaca. Cambia sola al lanzar una epidemia, al deshacerla o al hacer Nueva partida.
- Los brotes van de 0 a 8. Se suben y se bajan con dos botones. No bajan de 0 ni suben de 8. Cada cambio es un paso de Deshacer, con vibración leve en móvil.
- Al llegar a 8 brotes se abre el aviso de Derrota, que se puede cerrar y luego bajar el contador. Con 8 brotes el indicador cambia a un estado de máximo.
- Las acciones existentes siguen siendo las mismas, sin acciones nuevas: subir brotes, bajar brotes y la epidemia.
- El indicador de brotes tiene un nombre accesible («n de 8 brotes») y el contador se anuncia al cambiar.

### Historias de usuario (continúan la numeración)

#### Aspecto del mapa

93. Como jugador, quiero un mapa con océano azul oscuro y un brillo sutil, para que el Tablero tenga un aire de mesa de juego y se lea bien en tema oscuro.
94. Como jugador, quiero los continentes en un azul más claro que el océano, para distinguir tierra y mar de un vistazo.
95. Como jugador, quiero que cada ciudad luzca con el color de su enfermedad, para reconocerla desde lejos.
96. Como jugador, quiero conservar el símbolo de enfermedad en cada ciudad, para no depender solo del color.
97. Como jugador, quiero las conexiones entre ciudades como líneas claras y finas, para ver las rutas sin que ensucien el mapa.
98. Como jugador, quiero que el mapa tenga las mismas 48 ciudades, posiciones y conexiones que hasta ahora, para que lo aprendido siga valiendo.
99. Como jugador, quiero que el nuevo aspecto no reduzca la legibilidad de nombres, porcentajes ni de los estados de ciudad (en el mazo, descartada, eliminada, superior), para seguir usando el mapa como antes.
100. Como persona que mantiene la app, quiero que el mapa no use logos, nombres, ilustraciones ni arte del juego original y que no descargue nada de red, para respetar los derechos de autor y seguir funcionando sin conexión.

#### Tasa sobre el mapa

101. Como jugador, quiero ver la tasa de infección en una fila arriba a la derecha del mapa, para consultarla sin quitar la vista del mapa.
102. Como jugador, quiero que la fila tenga sus 7 casillas con el valor de cartas de cada una, para ver toda la escala.
103. Como jugador, quiero que la casilla actual esté destacada, para saber cuántas cartas toca robar.
104. Como jugador, quiero que las casillas ya superadas se vean tachadas o atenuadas, para ver cuánto ha avanzado la partida.
105. Como jugador, quiero que la tasa cambie sola al lanzar una epidemia y vuelva atrás al deshacerla, para no mantenerla a mano.
106. Como jugador, quiero que la tasa siga siendo solo un indicador, para no cambiarla por error al tocar el mapa.
107. Como jugador, quiero ver cuántas epidemias llevo junto a la fila de tasa, para entender por qué está en esa casilla. El dato se muestra como etiqueta pequeña junto a la fila.

#### Brotes sobre el mapa

108. Como jugador, quiero ver los brotes en una columna abajo a la izquierda del mapa, para tenerlos siempre a la vista.
109. Como jugador, quiero que la columna vaya de 0 a 8 y muestre cuántos brotes llevo, para leer el valor exacto.
110. Como jugador, quiero subir un brote con un botón, para anotarlo en el momento.
111. Como jugador, quiero bajar un brote con un botón, para corregir un error.
112. Como jugador, quiero que el botón de subir se desactive en 8 y el de bajar en 0, para no pasarme de los límites.
113. Como jugador, quiero que, al llegar a 8 brotes, aparezca el aviso de Derrota que puedo cerrar, y que la columna indique el máximo, para saber que la partida está perdida pero poder corregir un error.
114. Como jugador, quiero que cada cambio de brotes se pueda deshacer con Deshacer, para corregir un toque equivocado.
115. Como jugador, quiero que los brotes se conserven al cerrar y abrir la app y que Nueva partida los ponga a 0, para no perder ni arrastrar el contador.

#### Disposición, táctil y zoom

116. Como jugador, quiero que los marcadores se queden fijos en su esquina cuando acerco o muevo el mapa, para encontrarlos siempre en el mismo sitio.
117. Como jugador, quiero que los marcadores no tapen ciudades en lo posible, para poder tocar las ciudades sin estorbos.
118. Como jugador, quiero que, aun cuando algún marcador cubra una zona del mapa, pueda moverla o acercarla para ver la ciudad, para no perder acceso a ninguna carta.
119. Como jugador, quiero que los botones de brotes tengan un área táctil de al menos 44 px, para pulsarlos sin fallar.
120. Como jugador, quiero que un toque sobre un marcador no registre una carta en el mapa que haya debajo, para no apuntar una infección sin querer.
121. Como jugador, quiero que arrastrar o pellizcar sobre un marcador no mueva ni haga zoom del mapa de forma extraña, para que los gestos sean previsibles.
122. Como jugador, quiero que el botón «Ver todo» siga visible y no quede tapado por los marcadores, para volver al encuadre inicial.
123. Como jugador, quiero que los marcadores se vean bien en móvil vertical (375x812), apaisado (812x375) y tableta (1024x768 y 1200x1920), para usar cualquier dispositivo.
124. Como jugador, quiero que al girar el dispositivo los marcadores se recoloquen sin perder su valor, para no perder el hilo.
125. Como jugador, quiero que el panel de marcadores bajo el mapa desaparezca, para tener más espacio para la lista de infección.
126. Como jugador, quiero que los marcadores usen la tipografía, los iconos y el tema oscuro de la app, para que todo sea coherente.
127. Como jugador, quiero que los marcadores tengan contraste suficiente sobre el nuevo fondo del mapa, para leerlos en cualquier zona.
128. Como jugador, quiero que la interfaz nueva esté en español y que la app siga funcionando sin conexión, para usarla en cualquier mesa.
129. Como jugador, quiero que no vuelva el bloque de curas, para no ver un marcador que ya decidimos quitar.
130. Como jugador con la app instalada en una tableta Android de 1200x1920, quiero que el mapa nuevo y los marcadores se lean y se toquen bien, para usarla en mi partida real.

### Decisiones de implementación

- **Mismos datos, nuevo dibujo.** Se conservan las ciudades, posiciones, conexiones, la geometría y el cálculo del encuadre. Cambia solo el estilo visual del mapa: colores de océano y tierra, brillo del océano, luz de las ciudades y trazo de las conexiones. El brillo y la luz se logran con recursos propios (degradados y filtros dibujados en la propia app), sin imágenes externas ni de terceros.
- **Identidad propia.** Se mantienen la tipografía condensada, los iconos y los símbolos de enfermedad actuales. No se usan logos, nombres ni ilustraciones del juego original. Las siluetas de continentes que ya usa la app se pueden retocar, pero no se copian de la imagen de referencia.
- **Legibilidad.** Los estados de ciudad (superior, en el mazo, descartada, eliminada) y los tres niveles de probabilidad mantienen su diferenciación, y no se apoyan solo en el color. Etiquetas y áreas táctiles de las ciudades no cambian de comportamiento.
- **Marcadores fijos al marco del mapa (decisión recomendada).** Los marcadores se colocan sobre el marco del mapa, no dentro de la parte que se acerca y se mueve. Motivos: el usuario debe poder leer y manejar brotes y tasa con cualquier zoom; si se moviesen con el mapa se saldrían de la pantalla al acercar y los botones de 44 px quedarían fuera de alcance o con tamaño variable; y el tablero físico los tiene en posiciones fijas. El encuadre sigue viviendo fuera del estado de la partida, como hoy, y no se guarda ni genera pasos de Deshacer. Los marcadores no se repintan al hacer zoom.
- **Gestos.** Los gestos de zoom y desplazamiento ignoran los que empiezan sobre un marcador, y los toques sobre un marcador no registran ninguna ciudad.
- **Tasa.** Fila de 7 casillas arriba a la derecha, con la misma lógica de hoy: casilla actual según las epidemias, anteriores tachadas, solo lectura. El texto «n epidemias» se conserva como etiqueta pequeña junto a la fila.
- **Apaisado (812x375).** Los marcadores van siempre sobre el mapa, con un tamaño algo menor, sin bajar de 44 px de área táctil. Si la verificación muestra que tapan demasiadas ciudades, se vuelve a decidir.
- **Brotes.** Columna de 0 a 8 abajo a la izquierda con la misma lógica de hoy y los mismos dos botones − y +, uno encima y otro debajo de la columna. Tocar una casilla de la columna no cambia el valor. Las acciones y los límites no cambian, ni el aviso de Derrota a los 8, ni el paso de Deshacer.
- **Sin cambios de lógica ni de datos.** No cambia el estado guardado, ni la clave de almacenamiento, ni las funciones de cálculo de tasa y brotes. Cambia solo cómo se pintan y dónde.
- **Se elimina el panel de marcadores bajo el mapa.** La lista de infección, la nota de infección inicial, la tira de descarte y el resumen de estratos suben y ocupan ese espacio.
- **Diseño.** Áreas táctiles de al menos 44 px; adaptable a 375x812, 812x375, 1024x768 y 1200x1920; el tamaño de la columna y de la fila se ajusta al ancho y alto del mapa. Sin emojis, sin recursos de red, en español.
- **Sin conexión.** Si cambian archivos cacheados, se sube la versión `CACHE` del service worker.

### Decisiones de pruebas

- **Qué es un buen test.** Igual que arriba: comportamiento externo observable.
- **Seam 1: lógica pura con `node --test`.** Sin lógica nueva de reglas. Solo se confirman con los tests existentes la casilla de tasa según epidemias, los límites de brotes (0 y 8) y que el aviso de 8 brotes sigue disparándose. Si se añade una función para calcular la posición o el tamaño de los marcadores respecto al marco del mapa, se prueba con casos de 375x812, 812x375, 1024x768 y 1200x1920. Si se retocan las siluetas, se mantiene la prueba de que las 48 ciudades caen dentro del mapa.
- **Seam 2: interfaz en el navegador** (verificador, a 375x812, 812x375, 1024x768 y 1200x1920). Cubre:
  - la columna de brotes abajo a la izquierda, de 0 a 8, con botones de subir y bajar, límites, aviso de Derrota a 8 y Deshacer;
  - la fila de tasa arriba a la derecha con 7 casillas, casilla actual correcta tras 0, 1 y varias epidemias y tras deshacer;
  - la ausencia del panel de marcadores bajo el mapa y de las curas;
  - los marcadores fijos con zoom 1x y 4x y tras desplazar el mapa;
  - un toque, arrastre o pellizco sobre un marcador no registra ciudad ni mueve el mapa;
  - áreas táctiles de al menos 44 px en los botones de brotes, sin solapes con «Ver todo» ni cortes;
  - cuántas ciudades quedan tapadas por los marcadores a zoom 1x en cada tamaño, que se anota en el informe;
  - el nuevo aspecto (océano oscuro, continentes más claros, ciudades luminosas por color, conexiones finas), que las etiquetas y los porcentajes se leen y que los estados de ciudad se distinguen;
  - que la app no pide recursos de red y funciona sin conexión;
  - que una partida guardada carga con sus brotes y su tasa intactos;
  - que girar el dispositivo conserva los valores.
- **Seam 3: prueba en la tablet Android real** (1200x1920): aspecto, legibilidad, uso táctil de los marcadores y que el zoom y el desplazamiento no entran en conflicto con ellos.
- **Prior art.** Los tests de tasa, brotes y encuadre de `logica.js` y `mapa.js` y la verificación de interfaz del tablero ya construido.

### Fuera de alcance de la ampliación

- Usar la imagen de referencia del tablero original, copiar su arte o imitar logos, nombres o ilustraciones del juego.
- Descargar fuentes, imágenes o mapas de red.
- Recuperar el bloque de curas.
- Cambiar las reglas de tasa o de brotes, o hacer la tasa táctil.
- Cambiar las ciudades, sus posiciones o sus conexiones.
- Cambios en la lista de infección, en los montones, en la pestaña Jugadores o en la pestaña Partida.
- Cambiar el zoom máximo, los gestos o el comportamiento de doble toque del mapa.
- Mover marcadores a mano o personalizar su posición.

### Notas adicionales de la ampliación

- Esta ampliación sustituye en parte las historias 27 y 28 y la línea de «Fuera de alcance» que dejaba el mapa y los marcadores sin cambios.
- El panel de marcadores actual ya incluye una pista de tasa de 7 casillas y un indicador de 8 brotes con contador, por lo que el cambio es sobre todo de disposición y estilo.
- Los marcadores sobre el mapa reducen el espacio libre del mapa a 375x812 y sobre todo a 812x375. Conviene verificarlo pronto: si tapan demasiadas ciudades en apaisado, se reabre la decisión.

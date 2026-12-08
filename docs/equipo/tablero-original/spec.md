# Spec: tablero-original

## Problem Statement

Quien juega a Pandemic con la app quiere ver la partida como en el tablero de mesa: un mapa del mundo con las ciudades y sus conexiones, y los marcadores del tablero (tasa de infección, brotes, curas). Hoy la pestaña de infección es una lista de fichas de ciudad agrupadas por estratos. Funciona, pero no se parece al juego: no se sabe dónde está cada ciudad, qué ciudades están conectadas ni cuál es el estado general de la partida. Además, el contador de brotes y las curas no se registran en ningún sitio y hay que recordarlos de cabeza o mirar la mesa.

## Solución

La pestaña de infección se sustituye por una pestaña **Tablero**. Arriba muestra un mapa del mundo con las 48 ciudades del juego base, coloreadas por su enfermedad y unidas por las conexiones del tablero original, y los marcadores del tablero: pista de tasa de infección, contador de brotes y curas de las cuatro enfermedades. Debajo muestra el estado de los mazos: el descarte y los estratos del mazo de infección resumidos.

El jugador registra una carta de infección tocando la ciudad en el mapa. Cada ciudad indica su probabilidad de salir en el próximo turno de infección y si está en el descarte o eliminada del juego. El mapa se puede acercar con pellizco o doble toque (de 1x a 4x) y desplazar arrastrando. La interfaz se adapta a móvil vertical, móvil apaisado y tableta; en pantallas grandes el mapa ocupa todo el ancho disponible. La app ya no recuerda la última pestaña: cada vez que se abre empieza en Tablero.

Todo el arte (iconos, fondo, siluetas de continentes, símbolos de enfermedad) es propio, dibujado en SVG por el equipo, con la misma estructura y formato que el tablero original pero sin ningún asset protegido. La lógica existente (probabilidades por estratos, epidemias, montones de jugadores, deshacer) y las partidas ya guardadas se conservan. Las pestañas Jugadores y Partida no cambian de función.

## Historias de usuario

### Pantalla principal y navegación

1. Como jugador, quiero que la pestaña principal se llame Tablero y muestre el mapa y los marcadores arriba, para ver el estado de la partida de un vistazo como en la mesa.
2. Como jugador, quiero ver bajo el mapa el estado de los mazos (descarte y estratos del mazo de infección), para saber qué ha salido y qué puede salir sin salir del Tablero.
3. Como jugador, quiero seguir teniendo las pestañas Jugadores y Partida con su funcionamiento actual, para no tener que reaprender lo que ya conocía.
4. Como jugador, quiero que el botón de Epidemia siga disponible en el Tablero, para lanzar una epidemia sin buscarla.
5. Como jugador, quiero que el botón de deshacer de la cabecera siga funcionando para todo lo nuevo, para corregir cualquier toque equivocado.
6. Como jugador con una partida guardada con la versión anterior (con cualquier pestaña activa), quiero que al abrir la app mi partida cargue entera, para no perder el seguimiento en curso.
7. Como jugador, quiero que cada vez que abro la app empiece en la pestaña Tablero, para tener siempre la misma vista de partida al sentarme a jugar.
8. Como jugador con una partida guardada con la versión anterior, quiero que los marcadores nuevos aparezcan con valores iniciales razonables (0 brotes, ninguna cura), para poder seguir jugando sin configurar nada.
9. Como jugador, quiero que la app siga funcionando sin conexión, para usarla en una mesa sin cobertura.

### Mapa y ciudades

10. Como jugador, quiero ver un mapa del mundo con siluetas simplificadas de los continentes, para orientarme geográficamente como en el tablero.
11. Como jugador, quiero ver las 48 ciudades del juego base en su posición geográfica aproximada, para encontrar cada una donde espero.
12. Como jugador, quiero que cada ciudad tenga el color de su enfermedad (azul, amarillo, negro, rojo), para reconocer su región de un vistazo.
13. Como jugador, quiero que cada enfermedad lleve además del color un símbolo propio en las ciudades del mapa, para distinguirlas sin depender solo del tono.
14. Como jugador, quiero ver las conexiones entre ciudades tal y como están en el tablero original, para saber qué ciudades están vecinas (información de reglas).
15. Como jugador, quiero que las conexiones que cruzan el Pacífico salgan por un borde del mapa y entren por el otro, para que la conexión Tokio, San Francisco y similares se entienda igual que en el tablero.
16. Como jugador, quiero que cada ciudad muestre su probabilidad de salir en el próximo turno de infección, para decidir con información.
17. Como jugador, quiero distinguir visualmente las ciudades con probabilidad alta, media o nula, para detectar las de más riesgo sin leer números.
18. Como jugador, quiero que las ciudades que están en el descarte se vean marcadas como tales, para saber que ya salieron.
19. Como jugador, quiero que las ciudades eliminadas del juego se vean marcadas de forma distinta al descarte, para saber que no volverán.
20. Como jugador, quiero que a zoom 1x cada ciudad muestre solo su color y símbolo, un anillo de probabilidad y su estado, y que el nombre y el porcentaje aparezcan al acercar, para que el mapa completo siga siendo legible en un móvil.
21. Como jugador, quiero que el mapa y todos los textos estén en español, para entender la interfaz sin esfuerzo.

### Zoom y desplazamiento

22. Como jugador, quiero acercar el mapa con pellizco, para ver mejor zonas densas como Europa o el sudeste asiático.
23. Como jugador, quiero acercar y alejar con doble toque, para hacerlo con una sola mano.
24. Como jugador, quiero que el zoom vaya de 1x (mapa completo) a 4x, para tener un rango útil sin perderme.
25. Como jugador, quiero desplazar el mapa arrastrando cuando está acercado, para llegar a cualquier ciudad.
26. Como jugador, quiero que el zoom y el desplazamiento no me saquen del mapa (no pueden dejar el mapa fuera de la pantalla), para no perderme.
27. Como jugador, quiero que con zoom cada ciudad tenga un área táctil de al menos 44 px, para no tocar la ciudad vecina por error.
28. Como jugador, quiero que arrastrar o hacer pellizco sobre el mapa no registre una carta por accidente, para que solo un toque deliberado cuente.
29. Como jugador, quiero que hacer zoom en el mapa no haga zoom ni desplace toda la página del navegador, para que la app no se descontrole.
30. Como jugador, quiero poder volver al encuadre inicial con facilidad, para recuperar la vista completa del mapa.

### Registrar cartas de infección

31. Como jugador, quiero registrar la carta de infección que acabo de robar tocando su ciudad en el mapa, para no tener que buscarla en una lista.
32. Como jugador, quiero que al tocar una ciudad que está en el montón superior se registre directamente, para ir rápido en el caso normal.
33. Como jugador, quiero que al tocar una ciudad que no está en el montón superior se me pida confirmación, para evitar errores sobre algo que no debería poder salir todavía.
34. Como jugador, quiero ver un aviso con opción de deshacer tras registrar una carta, para corregir de inmediato un toque equivocado.
35. Como jugador, quiero que la probabilidad de todas las ciudades se recalcule al instante tras registrar una carta, para ver el nuevo riesgo.
36. Como jugador, quiero un aviso claro («X ya está en el descarte» o «X está eliminada del juego») si toco una ciudad en ese estado, para entender por qué no pasa nada.
37. Como jugador, quiero que ese toque no registre nada ni añada un paso de deshacer, para que el historial no se llene de acciones vacías.
38. Como jugador, quiero seguir viendo el aviso de infección inicial (carta n de 9) en una partida recién empezada, con la instrucción de colocar 3, 2 o 1 cubos según la carta, para no perder la cuenta de la preparación en la mesa.
39. Como jugador, quiero que la hoja de epidemia siga indicando que se colocan 3 cubos en la ciudad infectada, aunque la app no lleve cuenta de cubos, para recordar el paso de mesa.

### Estado de los mazos

40. Como jugador, quiero ver las cartas del descarte, la más reciente primero, para saber qué ha salido hace poco.
41. Como jugador, quiero ver cuántas cartas hay en el descarte y cuántas se han eliminado del juego, para llevar la cuenta.
42. Como jugador, quiero que la tira de descarte bajo el mapa siga permitiendo eliminar una carta del juego (Población resiliente): al tocarla se pide confirmación y luego sale del juego, para reflejar ese evento.
43. Como jugador, quiero ver cada estrato del mazo de infección resumido con su nombre (Montón superior, Intermedio, Fondo, o Mazo completo si solo hay uno), su número de cartas y el desglose por color, sin lista de ciudades, para entender cómo está montado el mazo tras las epidemias.
44. Como jugador, quiero que el estrato superior esté destacado, para saber de dónde saldrán las próximas cartas.
45. Como jugador, quiero ver el total de cartas que quedan en el mazo de infección, para saber cuánto falta.
46. Como jugador, quiero que el mazo vacío se indique claramente, para no confundirme cuando se agota.

### Pista de tasa de infección

47. Como jugador, quiero ver la pista de tasa de infección con sus siete casillas (2, 2, 2, 3, 3, 4, 4), para reconocer el marcador original.
48. Como jugador, quiero que la posición actual se marque sola según las epidemias ocurridas, para no moverla a mano.
49. Como jugador, quiero ver las casillas ya superadas distintas de las que quedan, para saber cuánto camino queda.
50. Como jugador, quiero que la tasa se mantenga en la última casilla si hay más epidemias que casillas, para que no falle con partidas largas.
51. Como jugador, quiero que al deshacer una epidemia la pista retroceda, para que siempre cuadre con el estado real.

### Contador de brotes

52. Como jugador, quiero un contador de brotes de 0 a 8, para llevar la cuenta como en el tablero.
53. Como jugador, quiero subirlo con un toque, para registrar un brote al instante.
54. Como jugador, quiero bajarlo con un toque, para corregir un error o reflejar una regla de la partida.
55. Como jugador, quiero que no pueda bajar de 0 ni subir de 8, para que el valor sea siempre válido.
56. Como jugador, quiero que al llegar a 8 brotes se muestre una hoja de aviso de derrota, para no seguir jugando sin darme cuenta.
57. Como jugador, quiero poder descartar esa hoja y seguir usando el marcador (deshacer o bajar el contador), para corregir un error de conteo.
58. Como jugador, quiero que el aviso vuelva a mostrarse cada vez que el contador llega a 8, también si bajó y volvió a subir, para que no pase inadvertido.
59. Como jugador, quiero deshacer un cambio del contador de brotes con el botón de deshacer, para corregir un toque equivocado.
60. Como jugador, quiero que el valor de brotes se conserve si cierro y abro la app, para no perderlo.
61. Como jugador, quiero que el contador sea fácil de ver y de tocar con una mano, para usarlo en pleno turno.

### Curas

62. Como jugador, quiero ver las cuatro enfermedades con su estado de cura, para saber cuántas faltan para ganar.
63. Como jugador, quiero elegir directamente para cada enfermedad uno de los tres estados (sin cura, curada, erradicada) con un selector, para reflejar el estado real de cada una sin pasos intermedios.
64. Como jugador, quiero que cada enfermedad lleve en el marcador de cura su símbolo propio además del color, y que cada estado se distinga por forma además del tono, para reconocerlos sin depender solo del color.
65. Como jugador, quiero deshacer un cambio de cura, para corregir un toque equivocado.
66. Como jugador, quiero que las curas se conserven si cierro y abro la app, para no perderlas.
67. Como jugador, quiero un aviso cuando las cuatro enfermedades estén curadas, para saber que se ha ganado la partida.

### Epidemia

68. Como jugador, quiero que el flujo de epidemia siga siendo el mismo (elegir la carta del fondo, barajar el descarte encima, avanzar el montón de jugadores), para no perder lo que ya funciona.
69. Como jugador, quiero que tras una epidemia el mapa muestre las nuevas probabilidades, para ver qué ciudades vuelven a estar en riesgo.
70. Como jugador, quiero que tras una epidemia la pista de tasa avance, para reflejar el cambio.
71. Como jugador, quiero ver el resumen de la epidemia (ciudad infectada, nueva tasa, cartas barajadas), para confirmar que se hizo bien.

### Partida y jugadores

72. Como jugador, quiero que la pestaña Jugadores siga mostrando montones, riesgo de epidemia y cartas, para controlar el mazo de jugadores igual que antes.
73. Como jugador, quiero que Nueva partida reinicie también brotes y curas, para empezar de cero de verdad.
74. Como jugador, quiero que Reiniciar mazo de jugadores no toque brotes ni curas, para no perder el progreso del tablero.
75. Como jugador, quiero ver en la pestaña Partida el resumen de epidemias y cartas, para tener un panel de estado como hoy.

### Arte, rendimiento y sin conexión

76. Como equipo, queremos que todo el arte sea propio y en SVG, para respetar los derechos del juego original.
77. Como equipo, queremos no usar ilustraciones, tipografías ni logotipos del juego original, para evitar problemas legales.
78. Como jugador, quiero que la app cargue y funcione sin conexión como PWA, para usarla en cualquier sitio.
79. Como jugador, quiero que la app no pida recursos de red (fuentes, imágenes, librerías), para que sea rápida y privada.
80. Como jugador, quiero que el mapa responda con fluidez al zoom y al arrastre en un móvil normal, para que no resulte frustrante.

### Orientación y tamaños de pantalla

81. Como jugador, quiero que el mapa y los marcadores quepan bien en pantalla vertical de móvil (375x812), para usarlos sin desplazar la página en exceso.
82. Como jugador, quiero usar la app con el móvil apaisado (812x375) sin que se bloquee en vertical, para colocar el móvil en la mesa como prefiera.
83. Como jugador con tableta (1024x768), quiero que el mapa aproveche el ancho disponible, para ver el tablero grande y con detalle.
84. Como jugador, quiero que en pantallas grandes o apaisadas los marcadores y el estado de los mazos se reorganicen de forma adaptable (por ejemplo, el mapa a lo ancho), para tener la partida a la vista sin desplazarme más de lo necesario.
85. Como jugador, quiero que al girar el dispositivo no se pierda el estado de la partida y el mapa siga siendo usable, para no perder el hilo.
86. Como jugador, quiero que en cualquier tamaño las áreas táctiles de ciudades, marcadores y botones sigan siendo cómodas (al menos 44 px), para no fallar al tocar.
87. Como jugador, quiero poder instalar la app y que la PWA instalada se abra en la orientación que tenga el dispositivo, para que no fuerce la posición vertical.

## Decisiones de implementación

- **Sustitución, no coexistencia.** La pestaña de infección se reemplaza por el Tablero. La lista de fichas por estratos y el filtro por color desaparecen; el registro de cartas se hace sobre el mapa. La conmutación entre pestañas, el deshacer y la hoja modal se mantienen.
- **Pestaña de arranque.** La app deja de recordar la pestaña activa: siempre arranca en Tablero. Las partidas guardadas con cualquier valor de pestaña cargan sin perder datos (el valor guardado se ignora).
- **Módulo de lógica pura.** Se extrae a un módulo sin dependencias del DOM: probabilidades por estratos, robo de carta de infección, epidemia, planificación de montones de jugadores, probabilidad de epidemia en las próximas k cartas y la lógica nueva de marcadores (brotes y curas). La interfaz lo consume y no duplica reglas. El módulo debe poder cargarse desde el navegador y desde `node --test`.
- **Módulo de datos del mapa.** Estructura aparte con las 48 ciudades (nombre, enfermedad, posición en coordenadas del mapa) y la lista de conexiones. Las conexiones son simétricas: se define cada una una vez y se consultan en ambos sentidos. Las que cruzan el Pacífico se marcan como "envolventes" para dibujarlas saliendo por un borde y entrando por el otro.
- **Estado de partida.** Se amplía el estado guardado con el contador de brotes (0 a 8) y el estado de cura de cada una de las cuatro enfermedades (sin cura, curada, erradicada). La tasa de infección no se guarda aparte: se deriva siempre del número de epidemias. La clave de almacenamiento `pandemic-tracker-v1` no cambia.
- **Compatibilidad con partidas guardadas.** Al cargar, y también al restaurar una instantánea del historial de deshacer, los campos nuevos que falten se rellenan con sus valores iniciales (0 brotes, sin cura). No se exige migración destructiva ni cambio de versión de la clave.
- **Deshacer.** Cada cambio de brotes y de cura es un paso de deshacer, igual que los demás, dentro del mismo historial. Los toques sobre ciudades que no se pueden registrar (descarte o eliminada) no generan paso de deshacer.
- **Mapa SVG propio.** Fondo, siluetas simplificadas de continentes, iconos y símbolos de enfermedad y marcadores se dibujan en SVG por el equipo. Misma estructura y formato que el tablero original (mapa central, pista de tasa, contador de brotes, curas) pero con arte propio. Sin fuentes, imágenes ni recursos externos.
- **Símbolo por enfermedad.** Cada una de las cuatro enfermedades tiene un símbolo propio dibujado por el equipo, usado además del color en las ciudades del mapa y en los marcadores de cura.
- **Interacción del mapa.** Pellizco y doble toque para zoom entre 1x y 4x, arrastre para desplazar, con límites que impiden dejar el mapa fuera de la vista. Se distingue un toque (registrar ciudad) de un arrastre o pellizco (no registrar). Con zoom, el área táctil efectiva de cada ciudad es de al menos 44 px.
- **Legibilidad por zoom.** A zoom 1x cada ciudad muestra solo color y símbolo, anillo de probabilidad y estado (en el mazo, descarte, eliminada). El nombre y el porcentaje numérico aparecen al acercar.
- **Diseño adaptable.** La interfaz funciona en vertical, apaisado y tableta. En pantallas grandes o apaisadas se reorganiza (por ejemplo, el mapa a lo ancho con marcadores y mazos junto a él o debajo, según el espacio). Se elimina el bloqueo de orientación vertical que declara el manifiesto de la PWA, para que la app instalada siga la orientación del dispositivo.
- **Toque en ciudad.** Registra la carta de infección de esa ciudad. Si la ciudad no está en el montón superior del mazo, se pide confirmación, como hoy. Si la ciudad ya está en el descarte, se muestra el aviso «X ya está en el descarte»; si está eliminada, «X está eliminada del juego». En ambos casos no se registra nada.
- **Descarte y eliminación.** La tira de descarte se conserva bajo el mapa. Tocar una carta pide confirmación y la elimina del juego (Población resiliente).
- **Estratos resumidos.** Cada estrato muestra su nombre (Montón superior, Intermedio, Fondo, o Mazo completo si solo hay uno), su número de cartas y el desglose por color. No incluye lista de ciudades.
- **Indicadores por ciudad.** Cada ciudad muestra su probabilidad de salir en el próximo turno (cálculo por estratos ya existente) y su estado. La presentación de la probabilidad conserva el criterio actual de tres niveles (baja, media, alta).
- **Marcadores.** Pista de tasa de infección con las siete casillas de la secuencia 2, 2, 2, 3, 3, 4, 4, con la posición actual derivada de las epidemias y casillas superadas diferenciadas. Contador de brotes con subida y bajada manual. Curas de las cuatro enfermedades con un selector directo de tres estados. No existe reserva de cubos.
- **Aviso de derrota por brotes.** Al llegar el contador a 8 se muestra una hoja de aviso descartable que no bloquea el marcador (se puede deshacer o bajar). Se muestra cada vez que el contador llega a 8, también si baja y vuelve a subir.
- **Sin cubos ni brotes en cadena.** La app no registra cubos por ciudad ni calcula brotes en cadena; los brotes se cuentan a mano. Los textos de instrucción para la mesa se mantienen: 3, 2 o 1 cubos en la infección inicial y 3 cubos en la epidemia. Son solo texto: la app no registra cubos.
- **Epidemia.** Sin cambios de flujo: se elige la carta del fondo, se baraja el descarte encima del mazo y se avanza el montón de jugadores. El resultado se refleja en mapa y pista de tasa.
- **Conexiones de reglas.** Las conexiones entre ciudades son información de reglas del juego base y se reproducen tal cual en el tablero original, no son material protegido.
- **Offline.** Cualquier recurso nuevo que no esté en línea en la página principal (por ejemplo, módulos JS separados) se añade a la lista de archivos que cachea el service worker y se sube la versión de la caché.
- **Idioma.** Toda la interfaz en español, con la nomenclatura ya usada: descarte, montón superior, fondo, estratos, eliminada del juego.

## Decisiones de pruebas

- **Qué es un buen test.** Prueba solo comportamiento externo observable (probabilidades devueltas, estado resultante tras una acción, valores límite), no detalles internos de implementación.
- **Seam 1: lógica pura con `node --test`.** Node 26, sin dependencias y sin necesidad de `package.json`. Cubre probabilidades por estratos, robo de carta de infección, epidemia, planificación de montones de jugadores, probabilidad de epidemia en las próximas k cartas, y la lógica nueva de brotes y curas. Casos a incluir: contador que no baja de 0 ni sube de 8 y detección de llegada a 8 (también al volver a subir); transiciones de cura entre los tres estados; tasa derivada de las epidemias, incluida la saturación en la última casilla; compatibilidad al cargar un estado antiguo sin los campos nuevos; invariantes (la suma de cartas en estratos, descarte y eliminadas es siempre 48).
- **Seam 2: datos del mapa con `node --test`.** Comprueba que hay 48 ciudades, que los nombres son únicos, que cada conexión es simétrica (si A conecta con B, B con A), que cada ciudad tiene al menos una conexión, que no hay conexiones a ciudades inexistentes ni duplicadas y que las posiciones caen dentro del mapa.
- **Seam 3: interfaz en el navegador.** La prueba el verificador en navegador al menos en tres tamaños: 375x812 (móvil vertical), 812x375 (móvil apaisado) y 1024x768 (tableta). Cubre en cada uno, cuando aplique: mapa visible con 48 ciudades, diseño sin solapes ni elementos cortados, zoom con pellizco y doble toque dentro de 1x a 4x, desplazamiento arrastrando, área táctil de al menos 44 px con zoom, toque en ciudad registra la carta, confirmación cuando la ciudad no está en el montón superior, avisos al tocar una ciudad en el descarte o eliminada sin añadir paso de deshacer, indicadores de descarte y eliminada, nombre y porcentaje visibles solo al acercar, símbolos de enfermedad en ciudades y curas, marcadores (pista de tasa, brotes, curas) con deshacer, aviso de derrota al llegar a 8 brotes (incluido al volver a subir), arranque siempre en Tablero, persistencia de la partida tras recargar, carga de una partida guardada en el formato anterior con cualquier pestaña, epidemia completa y funcionamiento sin conexión. Se comprueba además que el manifiesto de la PWA ya no fuerza orientación.
- **Prior art.** El repositorio no tiene tests todavía. Esta feature introduce el seam de lógica pura y el de datos; la prueba de humo actual (registrar cartas, lanzar epidemia, deshacer) sirve de base para la prueba de interfaz.

## Fuera de alcance

- Roles y acciones del turno (peones, estaciones de investigación).
- Expansiones; solo juego base.
- Sincronización entre móviles o multijugador en red.
- Rediseño de las cartas físicas de infección o de jugador.
- Cubos por ciudad, brotes en cadena y reserva de cubos.
- Empaquetar como APK.
- Uso de cualquier ilustración, tipografía, logotipo o asset del juego original.

## Notas adicionales

- El repositorio no tiene glosario ni ADRs. El vocabulario se ha tomado del documento de contexto del proyecto: estratos, montón superior, fondo, descarte, eliminada del juego, tasa de infección.
- La información de ciudades por color y los IDs de carta (0 a 47 ciudades por color y nombre, 48 a 52 eventos) se mantienen, para no romper partidas guardadas.
- El número de cartas de eventos y su gestión en la pestaña Jugadores no cambian.
- La carta Predicción sigue sin reflejarse en el seguimiento, como hoy.
- La revisión de derechos del arte (iconos, siluetas, fondo, símbolos) debe hacerse antes de dar la feature por terminada.
- Al quitar el bloqueo de orientación, hay que cambiar el manifiesto de la PWA; los dispositivos con la app ya instalada pueden necesitar reinstalarla para que el cambio surta efecto.

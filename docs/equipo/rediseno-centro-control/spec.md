# Spec: rediseño «centro de control»

## Problema

La interfaz actual de Pandemic Tracker funciona, pero su aspecto resulta poco profesional y poco cohesionado. Además, el jugador que consulta la app en plena partida tiene que interpretar números sueltos para saber cuánto riesgo corre, qué montón toca o dónde está cada ciudad. Quiere una interfaz con identidad propia, legible de un vistazo en una mesa de juego, sin usar arte del juego original.

## Solución

Rediseñar toda la app con un estilo «centro de control» (sala de crisis epidemiológica): fondo oscuro, paneles con bordes finos, tipografía condensada para los números, etiquetas pequeñas en mayúsculas y colores con significado fijo (cuatro enfermedades, naranja de peligro, ámbar de riesgo, cian de selección, verde de hecho). El diseño de referencia lo ha aprobado el usuario para cuatro pantallas: Partida, Jugadores, Tablero y Mapa.

Además del cambio visual, se incorporan cuatro novedades de información, siempre derivadas de datos que ya existen:

- **Partida:** chips de configuración y marca «En curso», y KPIs de epidemias, cartas de infección y cartas de jugador.
- **Jugadores:** panel de riesgo «Epidemia en este turno» con porcentaje, barra, frase explicativa, cartas en el mazo y turnos de margen; montones con estado y leyenda; nota sobre el botón Epidemia.
- **Tablero:** lista del mazo de infección con todos los montones, el de arriba resaltado, y ritmo de infección como pista de 7 casillas.
- **Mapa:** cada ciudad marcada según dónde esté su carta y lista «Próximas infecciones».

El resto de pantallas (hojas, modales, confirmaciones, preparación de partida, vista apaisada) adoptan el mismo estilo sin cambiar lo que hacen.

## Historias de usuario

### Aspecto general
1. Como jugador, quiero una interfaz oscura con aspecto de centro de control, para que la app se vea profesional y no cansada en una mesa con poca luz.
2. Como jugador, quiero que cada enfermedad tenga siempre el mismo color (azul, amarillo, negro, rojo) en todas las pantallas, para reconocerlas sin leer.
3. Como jugador, quiero que los Eventos conserven su verde actual, para distinguirlos de las enfermedades.
4. Como jugador, quiero que el naranja se use solo para peligro y acción principal, para que lo urgente destaque.
5. Como jugador, quiero que el cian marque lo seleccionado o el foco, para saber qué montón o pestaña está activo.
6. Como jugador, quiero que lo agotado se vea apagado, para distinguir de un vistazo lo que ya no cuenta.
7. Como jugador, quiero que los números grandes, los botones y las cabeceras de montón usen tipografía condensada, para leerlos a distancia.
8. Como jugador, quiero que las etiquetas pequeñas vayan en mayúsculas con espaciado, para separarlas del contenido.
9. Como jugador, quiero que todos los botones y objetivos táctiles midan al menos 44 px, para pulsarlos con precisión en el teléfono.
10. Como jugador, quiero iconos de trazo y nunca emojis, para una imagen coherente.
11. Como jugador, quiero que la app no use arte del juego original, para evitar problemas de derechos de autor.
12. Como jugador con baja visión, quiero un contraste de texto de al menos 4.5:1, para leer todo con comodidad.
13. Como usuario de lector de pantalla, quiero que los botones de solo icono tengan nombre accesible, para saber qué hacen.

### Cabecera y navegación
14. Como jugador, quiero una cabecera con la marca (icono de virus), «PANDEMIC» y «Control de mazos», para saber que estoy en la app.
15. Como jugador, quiero un botón Deshacer de 44 px en la cabecera, para corregir un error de registro.
16. Como jugador, quiero una barra inferior con cuatro pestañas (Partida, Jugadores, Tablero, Mapa) con icono y etiqueta, para moverme con una mano.
17. Como jugador, quiero que la pestaña activa se vea en cian con una barrita arriba, para saber dónde estoy.
18. Como jugador, quiero que la app siga arrancando siempre en Partida, para encontrar el mismo punto de inicio.

### Fuentes y sin conexión
19. Como jugador, quiero que la app use las mismas fuentes aunque no tenga conexión, para que el aspecto no cambie en la mesa.
20. Como jugador, quiero que, mientras carga una fuente, se vea el texto con una de sistema, para no ver huecos en blanco.
21. Como responsable del proyecto, quiero las licencias de las fuentes incluidas en el repositorio, para cumplir con sus condiciones.
22. Como jugador, quiero que la app instalada se actualice con las fuentes nuevas, para no mezclar versiones.

### Partida
23. Como jugador, quiero ver chips con el número de jugadores, la dificultad con su número de epidemias y el modo, para recordar la configuración.
24. Como jugador, quiero una marca «En curso» cuando hay partida, para saber que hay estado guardado.
25. Como jugador, quiero ver las epidemias como «N/M», para saber cuántas han salido de las totales.
26. Como jugador, quiero ver cuántas cartas de infección hay, para tener una visión del mazo.
27. Como jugador, quiero ver cuántas cartas de jugador hay, para estimar cuánto queda de partida.
28. Como jugador, quiero que «Nueva partida» siga llevándome a Partida y pida confirmación como ahora, para no borrar la partida por error.

### Jugadores (en partida)
29. Como jugador, quiero un panel grande «Epidemia en este turno» con su porcentaje, para ver el riesgo de un vistazo.
30. Como jugador, quiero una barra que represente ese porcentaje, para verlo sin leer números.
31. Como jugador, quiero una frase que explique el riesgo (por ejemplo «Robas 2 de las 8 cartas que quedan en el montón 3.»), para entender de dónde sale.
32. Como jugador, quiero ver cuántas cartas quedan en el mazo, para saber cuánto falta.
33. Como jugador, quiero ver los «turnos de margen», para planificar cuántos turnos puedo permitirme.
34. Como jugador, quiero ver cada montón como agotado, actual o pendiente, para saber en cuál estoy.
35. Como jugador, quiero que el montón actual se resalte en cian, para localizarlo enseguida.
36. Como jugador, quiero una leyenda de los estados de los montones, para interpretar los símbolos.
37. Como jugador, quiero una nota junto al botón Epidemia sobre qué ocurre al pulsarlo, para no pulsarlo por error.
38. Como jugador, quiero que el botón Epidemia sea la acción principal en naranja, para encontrarlo rápido.
39. Como jugador, quiero que la lista de cartas pendientes del modo Apuntando conserve su función con el estilo nuevo, para seguir apuntando como antes.
40. Como jugador, quiero que la preparación de partida (jugadores, epidemias, eventos, modo) se vea con el estilo nuevo sin cambiar sus opciones, para empezar igual que antes.

### Tablero
41. Como jugador, quiero ver todos los montones del mazo de infección, para saber qué ciudades pueden salir.
42. Como jugador, quiero que el montón de arriba se resalte con borde cian y la cabecera «ARRIBA · N CARTAS», para saber de cuál se roba.
43. Como jugador, quiero ver una barra de porcentaje por ciudad en el montón de arriba, para comparar probabilidades.
44. Como jugador, quiero ver el porcentaje de cada ciudad en los montones intermedios, para consultar el riesgo futuro.
45. Como jugador, quiero ver «Mazo completo» al final de la lista, para identificar el fondo.
46. Como jugador, quiero una pista de 7 casillas con el ritmo de infección actual en naranja, para saber cuántas cartas se roban.
47. Como jugador, quiero seguir registrando una carta de infección tocando su fila, para no cambiar mi forma de usar la app.
48. Como jugador, quiero que el filtro de un color siga fijo bajo la cabecera al hacer scroll, para filtrar sin subir.
49. Como jugador, quiero que, con filtro, se omitan los montones sin cartas de ese color y se mantengan cabeceras y porcentajes, para centrarme en un color.
50. Como jugador, quiero ver «No quedan ciudades de este color en el mazo» cuando la lista filtrada esté vacía, para entender que no es un fallo.

### Mapa
51. Como jugador, quiero que cada ciudad se marque según su carta esté arriba del mazo, en el mazo o en el descarte, para ver la situación sobre el mapa.
52. Como jugador, quiero una leyenda de esas marcas, para interpretarlas.
53. Como jugador, quiero la lista «Próximas infecciones» con las ciudades del montón de arriba y su porcentaje, para ver el riesgo inmediato.
54. Como jugador, quiero conservar la geometría actual de continentes y rutas, pintada con el estilo nuevo, para reconocer el mapa de siempre.
55. Como jugador, quiero conservar zoom, arrastre, doble toque, «Ver todo» y filtro de un color, para no perder funciones.
56. Como jugador, quiero que los marcadores (tasa) no tapen ciudades, para poder tocarlas.
57. Como jugador, quiero que no aparezca contador de brotes, para mantener la decisión ya tomada.

### Hojas, modales y resto
58. Como jugador, quiero que la hoja «¿Qué carta salió?» use el estilo nuevo con los mismos filtros y mensajes de vacío, para registrar cartas igual que antes.
59. Como jugador, quiero que los modales y confirmaciones (Población resiliente, ciudad fuera del superior, Nueva partida) usen el estilo nuevo sin cambiar su lógica, para mantener las garantías actuales.
60. Como jugador, quiero que la vista apaisada baja mantenga su disposición (filtros a la izquierda, acción a la derecha) con el estilo nuevo, para usar la tablet girada.
61. Como jugador, quiero que mi partida guardada anterior siga funcionando tras actualizar, para no perder el progreso.
62. Como jugador, quiero que probabilidades y estado de la partida sean exactamente los de antes, para fiarme de los números.

### Equipo
63. Como verificador, quiero que los atributos `data-*` existentes sigan presentes, para que las pruebas actuales sigan valiendo.
64. Como verificador, quiero poder comprobar cada pantalla a 375×812, 390×844 y apaisado bajo contra el diseño, para validar la fidelidad.
65. Como verificador, quiero comprobar que las fuentes están cargadas sin conexión, para asegurar el funcionamiento offline.
66. Como jugador, quiero que la frase del riesgo diga «La epidemia del montón X ya salió.» cuando ya salió, para no leer un riesgo que no aplica.
67. Como jugador, quiero que la frase nombre los dos montones cuando el robo cruza de uno a otro, para entender el riesgo real.
68. Como jugador, quiero la frase en singular cuando queda una sola carta, para que se lea bien.
69. Como jugador, quiero que el porcentaje y la barra sean grises con 0 %, ámbar por debajo del 50 % y naranja desde el 50 %, para medir el peligro por color.
70. Como jugador, quiero ver «turnos de margen» solo en partida, para no ver datos sin sentido durante la preparación.
71. Como jugador, quiero ver la nota del botón Epidemia solo mientras la epidemia del montón actual sigue oculta, con el montón siguiente (o «el final del mazo» en el último), para saber a qué riesgo bajaré.
72. Como jugador, quiero barras de porcentaje por ciudad sobre el 100 % con el número al lado en todos los montones con porcentaje, para comparar sin ambigüedad.
73. Como jugador, quiero que las ciudades eliminadas del juego conserven su marca en aspa en el Mapa, para distinguirlas de las del mazo o el descarte.
74. Como jugador, quiero que «Próximas infecciones» respete el filtro de color del Mapa, para centrarme en un color.
75. Como jugador, quiero ver «Ninguna ciudad de este color arriba del mazo» cuando la lista filtrada esté vacía, para saber que no es un fallo.
76. Como jugador, quiero ver en los chips de Partida la configuración elegida aunque aún no haya empezado, y la marca «En curso» solo cuando haya montones, para saber el estado real.
77. Como jugador, quiero ver «epidemias» como salidas sobre configuradas, para saber cuántas faltan.
78. Como jugador, quiero ver como «cartas de infección» el ritmo de infección actual, para saber cuántas robar.
79. Como jugador, quiero ver «cartas de jugador» restantes, o «—» sin montones, para no ver cifras falsas.
80. Como jugador, quiero que la pista de 7 casillas del Tablero muestre la tasa actual en naranja y sea solo de lectura, para consultarla sin tocarla por error.

## Decisiones de implementación

- **Alcance de la presentación.** Es un cambio de presentación e información derivada. No cambian reglas, probabilidades ni el estado de la partida.
- **Sistema visual.** Se adopta la paleta, tipografía, radios y reglas táctiles del diseño aprobado: fondo #0B1217; paneles #111B22 (borde #1C2A33), #16232C y #0E161C (barra inferior); líneas #22323D; texto #E8EEF1, secundario #93A4AE, apagado #7A8C96 (solo para elementos agotados; ≥ 4.5:1 sobre #0B1217 y #0E161C; lo agotado se distingue además por un panel más oscuro y la etiqueta «Agotado»), #C5D1D7 en chips; enfermedades Azul #4C8DFF, Amarillo #F5C33B, Negro #B4BEC8, Rojo #FF4D5E; Eventos en verde actual #3DDC97; peligro/acción principal naranja #FF6B3D con texto #1A0A04 y tonos #FF8A66, #6B2F1E, #1E1310; riesgo ámbar #FFB23E; selección cian #5CC8FF; hecho verde #3DDC97.
- **Tipografía.** Barlow Condensed (600/700) para números grandes, botones y cabeceras de montón; IBM Plex Mono 500 para etiquetas pequeñas; IBM Plex Sans (400/500/600) para texto. Radios: tarjetas 14–18 px, botones 12–14 px, chips en píldora.
- **Fuentes locales.** Se descargan de Google Fonts (el usuario lo ha autorizado) las variantes indicadas en subconjunto latino, en formato woff2, a una carpeta propia del repositorio, con declaración de fuente con `font-display: swap`. Se incluye el archivo de licencia OFL de cada familia. Las fuentes se añaden al caché del service worker y se sube la versión del caché.
- **Iconos de pestañas.** Se reutilizan los del sprite existente; si falta alguno se dibuja con trazo en el sprite. Sin emojis.
- **Cabecera y barra inferior.** Cabecera con marca naranja de 38 px con icono de virus, «PANDEMIC» y «Control de mazos» y botón Deshacer de 44 px. Barra inferior de 4 pestañas con la activa en cian y barrita superior. El orden y el arranque en Partida no cambian.
- **Información nueva en Partida, Jugadores, Tablero y Mapa** tal como figura en la sección Solución. Todo se calcula con los datos existentes del mazo de infección, la configuración y los montones de jugadores.
- **Cálculos nuevos.** Si hace falta lógica nueva (estado de cada ciudad arriba/mazo/descarte, frase del riesgo), va en el módulo de lógica pura con su test, y la interfaz solo pinta.
- **Turnos de margen.** Es el mismo cálculo que ya muestra la leyenda de montones: la parte entera de las cartas de jugador restantes entre dos. El panel de riesgo solo existe en partida (con montones); sin montones no se muestra.
- **Frase del riesgo (ambos modos).** Caso normal: «Robas 2 de las N cartas que quedan en el montón X.» (en singular si N es 1). Si la epidemia del montón actual ya salió: «La epidemia del montón X ya salió.». Si el robo cruza de un montón a otro: «Robas 2 cartas: la última del montón X y la primera del montón Y.». Prioridad: la frase de cruce gana aunque la epidemia del montón actual ya haya salido. Con el mazo agotado se mantiene el aviso actual de la app.
- **Color del riesgo.** El porcentaje es gris (#93A4AE) con 0 %, ámbar (#FFB23E) por debajo del 50 % y naranja (#FF6B3D) desde el 50 %. La barra usa el mismo color. Sustituye intencionadamente los umbrales actuales (20 % y 50 %).
- **Leyenda de montones.** Solo «epidemia ya salió» y «aún oculta»; se quita «N turnos» (ya está como «turnos de margen» en el panel).
- **Barras por ciudad en el Tablero.** Escala sobre el 100 %, con el número al lado, en todos los montones que tengan porcentaje.
- **Mapa, ciudades eliminadas.** Se mantiene la marca en aspa actual con el estilo nuevo. Los filtros y los halos funcionan igual que hoy.
- **Leyenda del Mapa.** Tres marcas (arriba del mazo, en el mazo, en el descarte) más el aspa «eliminada del juego».
- **«Próximas infecciones».** Ordenadas por porcentaje descendente y luego por nombre; como máximo 8 filas y, si hay más, una línea «y N más». Respeta el filtro de color del Mapa. Si queda vacía muestra «Ninguna ciudad de este color arriba del mazo».
- **Partida sin partida en curso.** Los chips muestran la configuración elegida en la preparación; la marca «En curso» solo aparece cuando la partida ha empezado (hay montones). El modo de una partida antigua sin modo es «Apuntando» si hay cartas apuntadas y «Sin apuntar» si no (regla ya vigente).
- **KPIs de Partida (solo presentación).** «Epidemias»: las epidemias salidas sobre las configuradas («N/M»). «Cartas de infección»: el ritmo de infección actual (no el tamaño del mazo). «Cartas de jugador»: las cartas de jugador restantes, o «—» sin montones. Las cifras del lienzo de diseño son de relleno.
- **Nota del botón Epidemia.** Solo en partida y solo mientras la epidemia del montón actual sigue oculta. Texto: «Si sale la epidemia, pulsa Epidemia y el riesgo baja a 0 % hasta el montón X+1.»; en el último montón: «…hasta el final del mazo.».
- **Pista de 7 casillas del Tablero.** Es el marcador de tasa actual de la franja con el estilo nuevo: lo sustituye visualmente, conserva sus ganchos de prueba y es solo lectura.
- **Mapa.** Se mantiene la geometría actual (continentes y rutas); no se usa la cuadrícula de puntos del lienzo de diseño.
- **Resto de la interfaz.** Hojas, modales, confirmaciones, preparación de partida y vista apaisada adoptan el estilo nuevo sin cambiar su comportamiento.
- **Rama.** Se trabaja en `feat/rediseno-centro-control`, que sale de `feat/mapa-por-colores`. El PR 3 no se toca.
- **Compatibilidad.** Se conservan los ganchos de prueba `data-*` y los comportamientos documentados en el contexto del proyecto (filtros de un color, barra fija del Tablero, marcadores del mapa, apaisado), salvo que un ticket indique lo contrario. No hay contador de brotes.
- **Accesibilidad.** Contraste de texto ≥ 4.5:1, botones reales y nombre accesible en botones de solo icono.
- **Sin conexión.** La app sigue funcionando sin red, incluidas las fuentes.

## Decisiones de pruebas

- **Qué es una buena prueba.** Comprueba comportamiento observable (valores calculados, lo que ve el usuario, ganchos `data-*`), no detalles internos.
- **Seam de lógica.** La lógica pura nueva, si hace falta (estado de cada ciudad arriba/mazo/descarte, frase del riesgo en sus casos), va en el módulo de lógica con pruebas con el ejecutor de pruebas de Node. Referencia: las pruebas existentes de ese módulo (lista de infección, pendientes, filtros).
- **Seam de interfaz.** El verificador comprueba cada pantalla a 375×812, 390×844 y apaisado bajo contra el diseño; que las fuentes están cargadas sin conexión (comprobación de fuentes del documento); que los ganchos existentes siguen intactos; y una prueba de humo (registrar cartas de infección, lanzar una epidemia, deshacer).
- **Regresión.** Todas las pruebas actuales siguen pasando, y se comprueban los comportamientos documentados: filtros, barra fija, marcadores del mapa sin tapar ciudades, giro de pantalla.
- **Accesibilidad.** Se verifica contraste, tamaño táctil de 44 px y nombres accesibles.

## Fuera de alcance

- Cambios de lógica o de reglas del juego.
- Contador de brotes (sigue eliminado).
- Iconos de instalación de la app y animaciones nuevas, salvo que hagan falta para la coherencia.
- Usar la cuadrícula de puntos del lienzo de diseño en el mapa.
- Modificar el PR 3.
- Usar arte del juego original.

## Notas adicionales

- Los datos que muestran los HTML del diseño de referencia son de ejemplo: lo que cuenta es la estructura, no las cifras.
- Diseño aprobado: lienzo «Pandemic Tracker · Centro de control» en Claude Design; copia local de sus fuentes junto a esta spec. Formato de referencia: 390×844.
- No hay glosario ni ADRs en el repositorio; el vocabulario sale del contexto del proyecto (montón, descarte, epidemia, tasa de infección, modo Sin apuntar/Apuntando).
- La spec no se publica en ningún tracker: la publica `eq-release` tras la aprobación del usuario.

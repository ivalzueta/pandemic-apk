# 03: Elegir el modo de juego en la preparación, con compatibilidad de partidas antiguas

**Qué construir:** en la preparación de la pestaña Jugadores, además de jugadores, epidemias y eventos, se elige el **modo de juego**: «Sin apuntar» («Solo pulsas Robar») o «Apuntando» («Tocas la carta que salió»). Una partida nueva viene con «Sin apuntar» preseleccionado. El modo elegido se ve resaltado, se guarda, sobrevive a recargar y vale para toda la partida de jugadores: con la partida empezada no hay selector, solo una etiqueta con el modo activo. «Reiniciar mazo de jugadores» devuelve a la preparación con el selector otra vez, y «Nueva partida» lo deja en «Sin apuntar». Las partidas guardadas sin modo cargan en «Apuntando» si ya tienen cartas de jugador registradas y en «Sin apuntar» si no. En este ticket el modo todavía no cambia cómo se roba (llega en los tickets 05 y 06).

**Bloqueado por:** Ninguno (puede empezar ya).

**Estado:** ready-for-agent

## Notas

- Campo nuevo `pl.modo` con dos valores: `'sinApuntar'` y `'apuntando'`. `fresh()` lo crea como `'sinApuntar'`. No cambia la clave `pandemic-tracker-v1` ni la forma de los demás campos de `pl`.
- Lógica nueva en `logica.js`, con tests: una función que resuelva el modo de una configuración de jugadores (valor válido → se respeta; ausente, `null` o desconocido → `'apuntando'` si `drawn` no está vacío, `'sinApuntar'` si no). `normalize` la aplica a `pl.modo` sin tocar el resto de `pl`. `normalize` ya se llama en `load()` y en `undo()`.
- El selector usa su propia acción (la acción `set` actual convierte a número). Elegir modo en la preparación no crea paso de Deshacer, igual que elegir jugadores o epidemias.
- Botones del selector con `data-a="modo" data-v="sinApuntar|apuntando"` y `aria-pressed`. Al menos 44 px de alto.
- La mano inicial opcional se mantiene como hoy en los dos modos.
- Partidas de la versión anterior para las pruebas (pegar en consola y recargar a mano). A: partida empezada sin cartas apuntadas. B: igual, pero con tres cartas apuntadas (Nueva York 7, Bogotá 12 y el evento Población resiliente 49). Ambas llevan en `H` una instantánea sin modo.

```js
const all=[...Array(48).keys()];
const viejo=(drawn)=>({inf:{groups:[all.slice(5),[0,1,2]],discard:[3],removed:[4],epi:1},
  pl:{players:4,epis:5,events:true,dealt:[],drawn,piles:[{size:10,n:4,e:true},{size:10,n:0,e:false},{size:10,n:0,e:false},{size:10,n:0,e:false},{size:10,n:0,e:false}]},
  board:{outbreaks:2,cures:{B:'cured',Y:'none',K:'none',R:'none'}}});
// A
localStorage.setItem('pandemic-tracker-v1', JSON.stringify({S:viejo([]),H:[JSON.stringify(viejo([]))]}));
// B
localStorage.setItem('pandemic-tracker-v1', JSON.stringify({S:viejo([7,12,49]),H:[JSON.stringify(viejo([7,12,49]))]}));
```

- Subir `CACHE` en `sw.js` una versión.

## Criterios de aceptación

- [ ] `node --test` cubre el modo: sin `modo` y con `drawn` no vacío da `'apuntando'`; sin `modo` y `drawn` vacío da `'sinApuntar'`; `modo` `null`, `''` o `'otro'` se trata como ausente; `'apuntando'` con `drawn` vacío se respeta y `'sinApuntar'` con `drawn` no vacío también; `fresh().pl.modo === 'sinApuntar'`; `normalize` rellena `pl.modo` y deja `players`, `epis`, `events`, `dealt`, `drawn` y `piles` idénticos; no muta la entrada.
- [ ] A 375x812, desde `S=fresh();H=[];save();render()`, pestaña Jugadores: se ven los selectores de jugadores, epidemias, eventos y modo; el modo muestra «Sin apuntar» con «Solo pulsas Robar» y «Apuntando» con «Tocas la carta que salió»; «Sin apuntar» está resaltado (`aria-pressed="true"`).
- [ ] Tocar «Apuntando»: queda resaltado, «Sin apuntar» deja de estarlo, `S.pl.modo==='apuntando'` y `H.length` no cambia. Recargar la página: sigue en «Apuntando».
- [ ] Siguen funcionando como hoy jugadores, epidemias, eventos, «Montones resultantes» y la mano inicial opcional («0/8 · opcional» con 4 jugadores), en los dos modos.
- [ ] Pulsar «Preparar mazo y empezar»: no hay ningún `[data-a="modo"]` en la pantalla y se ve una etiqueta con el modo activo («Apuntando»).
- [ ] Pestaña Partida → «Reiniciar mazo de jugadores» (confirmando): vuelve a la preparación con el selector de modo visible y el modo anterior resaltado; se puede cambiar a «Sin apuntar».
- [ ] Pestaña Partida → «Nueva partida» (confirmando): en Jugadores, «Sin apuntar» está resaltado y `S.pl.modo==='sinApuntar'`.
- [ ] Cargar la partida A de las Notas y recargar: abre en Tablero sin errores; `S.pl.modo==='sinApuntar'`; en Jugadores la etiqueta dice «Sin apuntar»; los montones, la tasa (1 epidemia), el descarte (1 carta, 1 eliminada), los 2 brotes y la cura azul se conservan.
- [ ] Cargar la partida B y recargar: `S.pl.modo==='apuntando'` y `JSON.stringify(S.pl.drawn)==='[7,12,49]'`. Pulsar Deshacer (restaura la instantánea sin modo): no hay errores en consola, `S.pl.modo==='apuntando'` y la app sigue usable.
- [ ] `sw.js` tiene `CACHE` una versión por encima del valor previo al ticket y `FILES` sin cambios.
- [ ] Build, lint y tests pasan: `for f in logica.js mapa.js sw.js; do node --check $f; done` y `node --test` terminan con código 0; sin errores en consola durante las pruebas.

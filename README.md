# Anotador de truco

Anotador de truco para el celular, con el mismo diseño que el widget de iPhone: los puntos se dibujan como fósforos en cuadrados de cinco, a 15 o a 30, con malas y buenas.

- Sumar 1, 2 o 3 puntos, restar, deshacer y empezar otra partida. Tocar los fósforos de un equipo también le suma un punto.
- Falta envido: muestra cuánto vale según cómo van (lo que le falta al que va adelante para ganar) y se suma con un toque al equipo que la gana.
- Nombres de los equipos editables.
- Anotar por voz con el micrófono ("dos para nosotros", "truco para ellos", "me equivoqué"). En iPhone anda en Safari; no aparece si lo abrís como app de inicio o dentro de otra app.
- Historial de partidas con las ganadas del mes.
- Pantalla aparte (`/cantos/`) con cuánto vale cada canto en escalera: envido, truco y flor, querido y no querido, con los puntos dibujados en fósforos.
- Pantalla aparte (`/cartas/`) con el valor de las cartas para el truco y el envido, con las cartas dibujadas. Tiene una mesa animada: en truco se tiran dos cartas y se ve cuál mata, y en envido se reparte una mano y se cuenta el tanto.
- Al anotar, el número salta y se prende el fósforo; al empezar otra partida se mezcla el mazo. Se apaga en Opciones.
- Al ganar llueven cartas, y los cantos anotados por voz aparecen en grande. Respeta la opción de reducir movimiento.
- Pantalla siempre prendida, vibración y se instala como app.

Son tres páginas sin dependencias, `index.html`, `cartas/index.html` y `cantos/index.html`; la partida se guarda en el navegador (localStorage).

En producción: https://truco.lucianodelapena.com (Vercel, proyecto `truco`).

## Créditos

Las imágenes de `cartas/img` salen de la [baraja española de Basquetteur](https://commons.wikimedia.org/wiki/File:Baraja_espa%C3%B1ola_completa.png) (Wikimedia Commons), agrandadas y con las monedas de oro redibujadas. Tienen licencia [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.es), igual que la original.

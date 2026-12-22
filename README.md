# Anotador de truco

Anotador de truco para el celular, con el mismo diseño que el widget de iPhone: los puntos se dibujan como fósforos en cuadrados de cinco, a 15 o a 30, con malas y buenas.

- Sumar 1, 2 o 3 puntos, restar, deshacer y empezar otra partida.
- Nombres de los equipos editables.
- Anotar por voz con el micrófono ("dos para nosotros", "truco para ellos", "me equivoqué"). En iPhone anda en Safari; no aparece si lo abrís como app de inicio o dentro de otra app.
- Historial de partidas con las ganadas del mes.
- Tabla de cuánto vale cada canto y botón con el valor de las cartas.
- Pantalla siempre prendida, vibración y se instala como app.

Todo es un `index.html` sin dependencias; la partida se guarda en el navegador (localStorage).

En producción: https://truco.lucianodelapena.com (Vercel, proyecto `truco`).

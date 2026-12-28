# Wiskunde oefenen

Oefenapp voor Getal & Ruimte havo/vwo 1, deel 1. Werkt als website en als app op het beginscherm van een telefoon.

## Online zetten

De app staat op https://wiskunde.chrizzly.nl (https://blokhut.chrizzly.nl stuurt daarheen door), gehost bij deploybase. Elke push naar `main` zet de app
automatisch live. Deploybase publiceert alleen de map **site** (root folder: leeg, output folder: `site`,
geen build-stap); de rest van de repo komt niet online.

Op de telefoon: open de website in Safari, tik op Deel en kies **Zet op beginscherm**.
Na één keer openen met internet werkt de app ook offline.

## Pincode

De pincode is 4567. Dit is een drempel, geen echte beveiliging. Wil je een andere pincode, vraag Claude om
`PIN_HASH` in `site/app/main.js` aan te passen. Voor echte afscherming: zet de site achter Cloudflare Access
of een beveiligde map op je webhosting.

## Nieuwe versie

Na een wijziging: tests draaien (`npm test`), het nummer van `CACHE` in `site/sw.js` ophogen, en pushen naar `main`.

## Voor Claude Code

Zie CLAUDE.md voor de opbouw en de afspraken uit het boek.

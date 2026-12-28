# Wiskunde oefenen

Oefenapp voor Getal & Ruimte havo/vwo 1, deel 1. Werkt als website en als app op het beginscherm van een telefoon.

## Online zetten

De map **site** is de hele website. Zet de inhoud van die map op een statische hosting
(je eigen webhosting, GitHub Pages, Cloudflare Pages, Netlify). Er is geen build-stap nodig.

Op de telefoon: open de website in Safari, tik op Deel en kies **Zet op beginscherm**.
Na één keer openen met internet werkt de app ook offline.

## Pincode

De pincode is 4567. Dit is een drempel, geen echte beveiliging. Wil je een andere pincode, vraag Claude om
`PIN_HASH` in `site/app/main.js` aan te passen. Voor echte afscherming: zet de site achter Cloudflare Access
of een beveiligde map op je webhosting.

## Nieuwe versie

Na een wijziging: tests draaien (`npm test`), het nummer van `CACHE` in `site/sw.js` ophogen, en de map site opnieuw uploaden.

## Voor Claude Code

Zie CLAUDE.md voor de opbouw en de afspraken uit het boek.

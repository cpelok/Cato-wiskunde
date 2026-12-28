# Plan: Blokhut, oefen-app voor meerdere vakken

*Opgesteld 28 december 2026. Werkdocument: pas aan als er keuzes zijn gemaakt.*

## Doel

Van "wiskunde oefenen voor Cato" naar **Blokhut**: een oefen-app voor brugklassers en
onderbouw, voor meerdere vakken, die betrouwbaar genoeg is om ooit publiek te worden.
Het blijft een PWA (geen app store nodig), werkt offline, en voelt als één geheel in de stijl van het icoon.

## Uitgangspunten

1. **Cato gaat voor.** Tot na de toetsweek van januari wordt er niets verbouwd; alleen inhoudelijke fixes.
2. **Niets kwijt.** Cato's voortgang gaat mee naar elke nieuwe versie (opslag krijgt een versienummer en een migratie).
3. **Stap voor stap.** Na elke fase werkt de app gewoon; geen grote "big bang".
4. **Inhoud boven techniek.** De kracht van de app is dat uitleg, notatie en nakijken precies kloppen. Dat blijft de lat, per vak.
5. **Liever te makkelijk dan te moeilijk**, kort en vriendelijk, in het Nederlands.

## Waar we nu staan

- Statische site, geen build-stap, ~2 700 regels JS. Rekenkern (`core/`) is al los van de schermen en getest in Node.
- Inhoud: Getal & Ruimte havo/vwo 1 deel 1, H1–H4, met paginaverwijzingen naar het boek.
- Voortgang in `localStorage` onder één sleutel (`cato-wiskunde-v1`), per apparaat, geen profielen.
- Pincode als drempel. Live via deploybase (output folder `site`), elke push naar `main` gaat live.
- Icoon en naam Blokhut staan live.

## Doelbeeld

### 1. Kern en vakpakketten

De app wordt een **kern** (schermen, vraagsoorten, nakijken, voortgang) plus **vakpakketten** (inhoud).
Een vakpakket bevat alleen inhoud en vraagmakers, geen schermcode.

```
src/
  kern/            ← schermen, toetsenbord, rondes, nakijken, opslag
  vraagsoorten/    ← NUM, MC, ORD, WAAR, COORD, TABLE, TAP … + nieuwe (zie hieronder)
  wiskunde/        ← rekenkern (breuken, kommagetallen, rekenvolgorde) hoort bij dit vak
  vakken/
    wiskunde-gr-hv1/   ← vakpakket: hoofdstukken, uitleg, vraagmakers, toetsstof
    frans-…/           ← later
  stijl/           ← huisstijl: kleuren, lettertypes, iconen
tests/
```

Elk vakpakket heeft een klein manifest:

```js
{ id: 'wiskunde-gr-hv1', vak: 'wiskunde', titel: 'Wiskunde', niveau: 'havo/vwo 1',
  kleur: 'blauw', dak: 'geodriehoek', methode: null | { naam, editie },  // zie "Publiek maken"
  hoofdstukken: [...], toets: [...] }
```

### 2. Vraagsoorten

Bestaand (algemeen bruikbaar): getal invullen, meerkeuze, volgorde, waar/niet waar, punt aanwijzen, tabel, aantikken.
Nieuw, voor andere vakken:

| Vraagsoort | Voor | Bijzonderheid |
|---|---|---|
| Woordjes | Frans, Engels, Duits | gespreide herhaling (wat fout ging komt vaker terug); accenten op het eigen toetsenbord |
| Vervoegen / invullen | talen | meerdere velden, spelling streng of mild per vraag |
| Koppelen | alle vakken | twee rijen verbinden (begrip ↔ uitleg) |
| Kaart | aardrijkskunde, topografie | punt of gebied aantikken op een SVG-kaart |
| Tijdbalk | geschiedenis | gebeurtenissen op volgorde of op de juiste plek zetten |
| Plaatje benoemen | biologie | onderdelen van een tekening aanwijzen |

Elke vraagsoort krijgt dezelfde vorm: `maak()` → vraag, `kijkNa(antwoord)` → goed / bijna / fout + uitleg.

### 3. Voortgang en profielen

- Opslag met versienummer (`blokhut-v2`) en een migratie die `cato-wiskunde-v1` overneemt.
- Voortgang per **profiel** (meerdere kinderen op één tablet) en per vak.
- Exporteren en importeren als bestand (back-up, ander apparaat), nog zonder server.
- Later, alleen als het nodig is: synchroniseren met een account (zie fase 5).

### 4. Techniek

- **Vite + TypeScript**, geleidelijk: eerst JSDoc-types in de bestaande JS, dan bestand voor bestand naar TS.
  Vite maakt een `dist/`-map; deploybase gaat dan van output folder `site` naar `dist`.
- **Vitest** voor de bestaande tests (`generators`, `boek`), **Playwright** voor de schermtest.
- **GitHub Actions**: bij elke push en pull request tests en schermtest. Pas groen, dan naar `main`.
- Werken op branches; `main` = live. Eventueel een preview-omgeving bij deploybase voor een `preview`-branch.
- Lettertypes zelf hosten (nu via Google Fonts; zie Privacy).
- Foutmeldingen opvangen en tonen ("er ging iets mis, probeer opnieuw") in plaats van een leeg scherm.

## Huisstijl (vanuit het icoon)

Het sticker-icoon is de basis van de hele stijl.

- **Lijnen:** dikke donkere omlijning (`#1F2533`), afgeronde hoeken, platte kleuren, kleine "sticker-schaduw" (blok verschoven, geen vervaging).
- **Kleuren:** de potloodkleuren, elk vak een eigen potlood:
  geel `#F2B632` (merk), teal `#4FB0A5`, oranje `#E8743B`, blauw `#6FA3EC`, paars `#B98AE8`, roze `#F08AA0`. Donkerblauw `#1E2A5A` voor donkere modus.
- **Lettertypes:** Bricolage Grotesque (800 voor koppen en logo, 400–600 voor tekst), STIX Two voor wiskunde. Beide al in gebruik.
- **Vak-iconen:** dezelfde blokhut, ander dak en andere potloodkleur. Wiskunde: geodriehoek (blauw).
  Talen: opengeslagen boek. Biologie: bladerdak. Aardrijkskunde: wereldbol als zon. Geschiedenis: kasteeltinnen.
  Zo is elk vak herkenbaar en blijft het één familie.
- **Logo:** de blokhut naast de naam in Bricolage Grotesque 800, met een gele verschoven schaduw ("oefenen, blok voor blok").
  Staande stickerversie (witte rand) voor laadscherm en socials. Speelse variant met BLOK op gekleurde blokken voor bijzondere plekken.
  Bron komt in `design/logo/`, net als het icoon in `design/icon/`.
- **Beloning in stijl:** bij een goede reeks wordt de hut "gebouwd" (potlood voor potlood), zonder druk of punten-jacht.

## Publiek maken

Wat er nodig is voordat anderen dan Cato de app gebruiken:

1. **Auteursrecht.** De uitleg volgt nu het boek en noemt bladzijden. Publiek gebruiken we:
   eigen uitleg, gebaseerd op de kerndoelen, zonder teksten, plaatjes of opgaven uit een methode.
   Een methode-koppeling ("past bij hoofdstuk 3 van ...") alleen na navraag bij de uitgever; tot die tijd blijft het Getal & Ruimte-pakket privé.
2. **Naam en merk.** Blokhut controleren in het merkenregister (BOIP/EUIPO) en de beschikbaarheid van een domein nagaan voordat we erin investeren.
3. **Privacy (AVG).** Gebruikers zijn kinderen. Uitgangspunt: geen account, geen tracking, alles op het apparaat.
   Lettertypes zelf hosten, geen externe verzoeken. Korte privacyverklaring. Komen er accounts, dan toestemming van een ouder onder de 16.
4. **Toegankelijkheid.** WCAG 2.2 AA: contrast, grote tikvlakken, werkt met VoiceOver, geen tijdsdruk verplicht.
5. **Pincode** vervangen door profielen (eventueel met een ouderpincode voor instellingen).
6. **Open source of niet.** De repo is nu openbaar maar heeft geen licentie (dus: alle rechten voorbehouden). Bewust kiezen.
7. **Beheer.** Contactadres voor fouten in opgaven, een manier om "deze vraag klopt niet" te melden (bestaat al als markering, alleen lokaal).

## Fasering

| Fase | Wanneer | Wat | Klaar als |
|---|---|---|---|
| 0 · Rust | nu – eind januari | alleen inhoudelijke fixes voor de toetsweek | toetsweek achter de rug |
| 1 · Fundament | februari | Vite + TS (geleidelijk), CI, opslag v2 met migratie, kern en wiskunde-pakket scheiden | wiskunde werkt precies als nu, alle tests groen, Cato's voortgang is mee |
| 2 · Stijl | februari – maart | huisstijl en logo in de app, vakkeuze-scherm, profielen, zelf gehoste lettertypes | app ziet eruit als het icoon, meerdere profielen werken |
| 3 · Tweede vak | maart – april | één nieuw vak als proef, met de vraagsoort woordjes | Cato oefent het echt voor een toets |
| 4 · Publiek-klaar | daarna | eigen uitleg, naamcheck, privacy, toegankelijkheid, startpagina | iemand anders kan het zonder uitleg gebruiken |
| 5 · Optioneel | later | accounts en synchronisatie, ouderoverzicht, in de Play Store als PWA | alleen als er vraag naar is |

## Open beslissingen

- Welk tweede vak? (Voorstel: het vak waar Cato als eerste een toets voor heeft, waarschijnlijk een taal.)
- Blijft de Getal & Ruimte-koppeling in een publieke versie, of alleen kerndoelen?
- Naam Blokhut definitief na merk- en domeincheck?
- Licentie: open source, of openbaar maar alle rechten voorbehouden, of de repo privé maken?
- Logo: liggend, staand of speels als hoofdlogo.

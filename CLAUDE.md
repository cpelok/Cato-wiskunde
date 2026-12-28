# Wiskunde oefenen voor Cato

Oefenapp voor wiskunde, gebouwd bij het boek **Getal & Ruimte, havo/vwo 1, deel 1 (nieuwe editie, kerndoelen)**.
Cato (brugklas) oefent ermee op haar telefoon. De app moet de uitleg, notatie en manier van afronden van het boek volgen,
niet "slimmer" zijn dan het boek. Alle teksten in de app zijn in het Nederlands, kort en vriendelijk.

## Opbouw

```
site/                 ← dit is de website; deze map zet je op de hosting (statisch, geen build-stap)
  index.html          ← laadt app/main.js als ES-module
  styles.css
  sw.js               ← service worker: eerst netwerk, offline uit de cache
  manifest.webmanifest, icons/
  app/
    main.js           ← pincode, daarna het startscherm
    store.js          ← voortgang en gemarkeerde vragen in localStorage (per apparaat)
    engine.js         ← rondes samenstellen (makeQ, buildRound)
    ui/app.js         ← alle schermen en het eigen toetsenbord
    core/             ← rekenkern, puur JS zonder DOM (ook in Node te testen)
      num.js          ← breuken (F), random-hulpjes
      dec.js          ← kommagetallen: D('3,58'), decStr, roundF (half naar boven), dH (HTML)
      expr.js         ← rekenvolgorde met tussenstappen (mini-taal, zie hieronder)
      fracsteps.js    ← breuken optellen/vermenigvuldigen met stappen (H2)
      figs.js         ← ruimtefiguren en uitslagen als SVG (H1)
      grid.js         ← assenstelsel (gridSVG) en grafiek bij formule (graphSVG)
      q.js            ← vraagbouwers: NUM, MC, MCa, ORD, WAAR, COORD, TABLE, TAP
      check.js        ← nakijken
    content/
      index.js        ← hoofdstukken, paragrafen, uitleg, TOETS (waar de app nu op richt)
      h1-gen.js … h4-gen.js ← vraagmakers per paragraaf
tests/
  generators.test.js  ← elke vraagmaker honderden keren: geen fouten, eigen antwoord wordt goedgekeurd
  boek.test.js        ← antwoorden uit het boek die de rekenkern exact moet geven
  screens.mjs         ← Playwright: alle vraagsoorten op telefoonformaat, licht en donker
design/icon/          ← bron van het app-icoon Blokhut (gen.py → SVG → PNG's in site/icons/), niet online
PLAN.md               ← plan voor Blokhut met meerdere vakken (fasering, huisstijl, publiek maken)
legacy/index-v1.html  ← de eerste versie (één bestand), alleen ter referentie
```

## Werken aan het project

- Lokaal bekijken: `npm run serve` en open http://localhost:8080 (pincode 4567). Met `?debug` in de adresbalk
  is `window.__app.showQ('3.1', 2, 0)` beschikbaar om één vraagmaker te bekijken.
- Testen: `npm test` (Node 20+). Draai dit na elke wijziging aan core/ of content/. `N=1000 npm test` voor een zware run.
- Schermtest: `npm run serve` in een ander venster, dan `npx playwright install chromium` (eenmalig) en `npm run screens`.
  Bekijk de schermafbeeldingen in `screens/`. Let vooral op dingen die buiten beeld vallen of over elkaar heen staan.
- Na een inhoudelijke wijziging: verhoog `CACHE` in `site/sw.js`, zodat telefoons de nieuwe versie ophalen.
- Live: https://wiskunde.chrizzly.nl (blokhut.chrizzly.nl stuurt door; Blokhut is de werknaam) via deploybase, output folder `site`. Elke push naar `main` gaat direct live
  naar Cato's telefoon: eerst `npm test`, en onaf werk op een aparte branch. Alles buiten `site/` komt niet online.

## Een vraagmaker

```js
{ lv: [1, 2], w: 3, f(lvl) { ... return NUM({ prompt, expr, ans, mode, uw, hint, ref }); } }
```
- `lv`: niveau 1 = basis (leerdoelencheck), 2 = toetsniveau (leerdoelentest). `w`: hoe vaak hij gekozen wordt.
- `ans` is altijd exact (een `F`, geen float). `mode`: `int`, `dec` (komma toegestaan) of `frac`.
- Afronden: geef `places` (aantal decimalen; negatief = tientallen, honderdtallen …) en `exact` (de onafgeronde waarde).
  Het nakijken eist dan precies zoveel decimalen (2406,0 en niet 2406).
- `range: [lo, hi]` voor "noem een getal tussen …" (grenzen tellen niet mee).
- `uw` is de uitwerking zoals in het boek, `ref` de bladzijde, `hint` een tip die verschijnt bij een fout antwoord.
- Gebruik `exprGen`/`steps` voor sommen, zodat de tussenstappen kloppen met de rekenvolgorde.

Mini-taal voor sommen (`parse`): `~` = negatief getal, `*` = keer, `:` = delen, `{teller|noemer}` = deelstreep,
komma voor decimalen. Voorbeeld: `'3 - 5 * ~4'` geeft de regels 3 − 5 · -4 = 3 − -20 = 3 + 20 = 23.

## Afspraken uit het boek (niet van afwijken)

Notatie
- Keer is een punt (5 · 8), delen een dubbele punt (28 : 7). Tussen getal en letter geen punt: 10u, -7a.
- De negatieve min is korter dan de aftrekmin, en negatieve getallen staan zonder haakjes: 7 − -11, 5 − 6 · -3.
  In HTML: `NEG` (span.ng) voor de negatieve min, `−` voor de aftrekmin.
- Kommagetallen met een komma. Getallen vanaf 5 cijfers met een smalle spatie per drie (84 700, 3 785 263); 4 cijfers zonder (7450).
- Punten: R(3, 1); halve coördinaten als gemengd getal: T(1½, 2). Letters van punten cursief.
- Uitkomsten van de rekenmachine die niet uitkomen, met drie puntjes: 5,84...

Rekenen en uitleg
- Rekenvolgorde: 1 haakjes, 2 keer en delen van links naar rechts, 3 plus en min van links naar rechts.
  Uitwerkingen stap voor stap, één bewerking per regel.
- Breuken: vereenvoudigen is verplicht, de helen eruit halen niet. Bij gemengde getallen eerst de helen binnen de breuk.
- Afronden op n decimalen: kijk naar decimaal n+1; 5 of groter naar boven. Noteer precies n decimalen (8,03 → 8,0).
  Grote getallen: duizend 3 nullen, miljoen 6, miljard 9, biljoen 12.
- Praktisch afronden (4.3): boten/bussen/dozen naar boven, repen/planken/stripboeken naar beneden. Leg uit waarom.
- "Tussen -3 en 3" betekent: -3 en 3 doen niet mee.
- Assenstelsel: eerst de x-coördinaat (naar rechts/links), dan de y-coördinaat (omhoog/omlaag). Roosterpunt = gehele coördinaten.
- Woordformules: invullen op één regel (bedrag = 5 + 2 · 10 = 5 + 20 = 25). Terugrekenen in woorden
  ("er is 35 − 21 = 14 cm opgebrand, dus 14 : 4 = 3½ uur"), geen vergelijkingen: die heeft ze nog niet gehad.
- Formules met letters: "u = 3 geeft huurprijs = 15 + 10 · 3 = 15 + 30 = 45".
- Grafiek bij formule: horizontale as = bovenste rij van de tabel (de letter), verticale as = onderste rij. Titel boven de grafiek.
- 4.2: twee mintekens op de rekenmachine (aftrekmin − en negatieve min (−)); deelstreep via breuktoets of haakjes.
  Schatten doe je zonder rekenmachine.
- Getallen in opgaven ongeveer zo groot als in het boek. Liever te makkelijk dan te moeilijk; level 2 mag de leerdoelentest benaderen.

Gebruik geen methodes of formules die nog niet in het boek staan (geen Euler, geen vergelijkingen oplossen).

## Toetsstof en nieuwe hoofdstukken

`TOETS` in `content/index.js` bepaalt welke hoofdstukken bovenaan staan. Paragrafen met `hidden: true` worden niet geoefend.
Toetsweek januari: 3.1A, 3.3A, 3.4AB, 3.5A, 4.1ABCD, 4.2AB, 4.3AB (3.2, 4.4 en 4.5 horen er niet bij).

Nieuw hoofdstuk: maak `content/hX-gen.js`, voeg het toe aan `CHAPTERS`, schrijf de uitleg in de woorden van het boek,
zet bekende antwoorden uit het boek (leerdoelenchecks achterin) in `tests/boek.test.js`, en draai alle tests.
De foto's van het boek staan buiten deze repository (map Wiskundeboek), want het boek valt onder auteursrecht.
Zet ze niet in de repository en publiceer ze niet.

// Inhoud van de app: hoofdstukken, paragrafen, uitleg en de toetsstof.
// Een nieuw hoofdstuk toevoegen: maak hX-gen.js met vraagmakers, en zet het hieronder in CHAPTERS.
import { G as G1 } from './h1-gen.js';
import { G as G2 } from './h2-gen.js';
import { G as G3 } from './h3-gen.js';
import { G as G4 } from './h4-gen.js';

export const CHAPTERS = [
  { id: 1, title: 'Figuren', sub: 'Ruimtefiguren, kubus, balk, cirkel, prisma en piramide', gens: G1, pars: [
    { code: '1.1', title: 'Ruimtefiguren en uitslagen', ref: 'blz. 12–15', uitleg: ['Ruimtefiguren (ook wel lichamen) zijn figuren die ruimte innemen: kubus, balk, prisma, piramide, cilinder, kegel en bol.', 'Cilinder: twee platte zijvlakken en één gebogen zijvlak. Kegel: één plat en één gebogen zijvlak. Bol: één gebogen zijvlak.', 'Een uitslag van een ruimtefiguur is een bouwplaat zonder plakrandjes.'] },
    { code: '1.2', title: 'Vierkant en kubus', ref: 'blz. 16–22', uitleg: ['Een vierhoek heeft vier zijden en vier hoekpunten. Hoekpunten geef je aan met hoofdletters, tegen de klok in.', 'Een vierkant is een vierhoek met vier rechte hoeken en vier even lange zijden.', 'Een kubus heeft zes zijvlakken (vierkanten), acht hoekpunten en twaalf ribben. In elk hoekpunt komen drie ribben bij elkaar.', 'Ribben die je in werkelijkheid niet ziet, teken je als stippellijnen.'] },
    { code: '1.3', title: 'Rechthoek en balk', ref: 'blz. 23–28', uitleg: ['Een rechthoek is een vierhoek met vier rechte hoeken. KL = 3 cm betekent: de afstand tussen K en L is 3 cm.', 'Alle zijvlakken van een balk zijn rechthoeken. Een uitslag van een balk bestaat uit zes rechthoeken.', 'Elke lengte komt bij een balk vier keer voor. Overstaande zijvlakken zijn even groot.'] },
    { code: '1.4', title: 'Cirkel', ref: 'blz. 29–32', uitleg: ['Elk punt op een cirkel ligt even ver van het middelpunt.', 'Een straal loopt van het middelpunt naar een punt op de cirkel. Een diameter (middellijn) loopt van de ene kant door het middelpunt naar de andere kant: twee stralen lang.', 'Met een passer: de metalen punt staat op het middelpunt, de afstand tot de potloodpunt is de straal.'] },
    { code: '1.5', title: 'Veelhoek en prisma', ref: 'blz. 33–38', uitleg: ['Ken je de drie zijden van een driehoek, dan teken je hem op ware grootte met je passer. Laat de cirkelboogjes staan.', 'Verbind je twee hoekpunten van een veelhoek, dan krijg je een zijde of een diagonaal.', 'Bij een prisma zijn grondvlak en bovenvlak gelijke veelhoeken, de andere zijvlakken zijn rechthoeken.', 'Is het grondvlak een n-hoek, dan: n + 2 zijvlakken, 2 · n hoekpunten en 3 · n ribben.'] },
    { code: '1.6', title: 'Piramide', ref: 'blz. 39–43', uitleg: ['Een piramide heeft een veelhoek als grondvlak. De opstaande zijvlakken zijn driehoeken die samenkomen in de top.', 'In piramide T ABCD is T de top en ABCD het grondvlak. TA, TB, TC en TD zijn opstaande ribben.', 'Is het grondvlak een n-hoek, dan: n + 1 zijvlakken, n + 1 hoekpunten en 2 · n ribben.', 'Uitslag: eerst het grondvlak, dan de opstaande zijvlakken met je passer, dan de letters.'] },
  ] },
  { id: 2, title: 'Getallen en bewerkingen', sub: 'Rekenvolgorde, breuken en negatieve getallen', gens: G2, pars: [
    { code: '2.1', title: 'Bewerkingen', ref: 'blz. 58–63', uitleg: ['Product (·), quotiënt (:), som (+) en verschil (−). In 3 · 8 zijn 3 en 8 de factoren, in 8 + 11 zijn 8 en 11 de termen.', 'Rekenvolgorde: 1. werk binnen de haakjes, 2. vermenigvuldigen en delen van links naar rechts, 3. optellen en aftrekken van links naar rechts.', 'Schrijf elke tussenstap op een nieuwe regel.'] },
    { code: '2.2', title: 'Breuken', ref: 'blz. 64–69', uitleg: ['Gelijknamige breuken hebben dezelfde noemer. Om op te tellen of af te trekken maak je ze eerst gelijknamig.', 'Bij een gemengd getal breng je eerst de helen binnen de breuk: 3 1/5 = 16/5.', 'breuk × breuk = (teller × teller) / (noemer × noemer). Hierbij maak je niet gelijknamig.', 'Vereenvoudig de uitkomst zo ver mogelijk. De helen eruit halen mag, maar hoeft niet.'] },
    { code: '2.3', title: 'Negatieve getallen', ref: 'blz. 70–77', uitleg: ['Negatieve getallen liggen links van 0 op de getallenlijn. Naar rechts worden getallen groter, naar links kleiner.', '-3 < 2 betekent: -3 is kleiner dan 2. -2 > -5 betekent: -2 is groter dan -5.', '+ - is hetzelfde als −. − - is hetzelfde als +.'] },
    { code: '2.4', title: 'Negatieve getallen vermenigvuldigen en delen', ref: 'blz. 78–82', uitleg: ['positief · negatief = negatief, negatief · negatief = positief. Voor delen gelden dezelfde regels.', 'Let op de aftrekmin en de negatieve min: in 5 − 3 · -2 is de eerste min een aftrekmin.', 'Ook met negatieve getallen geldt de rekenvolgorde.'] },
    { code: '2.5', title: 'Negatieve breuken', ref: 'blz. 83–87', hidden: true, uitleg: ['Een deelstreep is een deling: 15/5 betekent 15 : 5. Bereken eerst wat boven en wat onder de deelstreep staat.', 'Laat in een breuk geen minteken in de teller of noemer staan: -2/5 en 2/-5 schrijf je als − 2/5, en -4/-8 = 4/8 = 1/2.', 'Negatieve breuken optellen of aftrekken: eerst gelijknamig maken, dan rekenen met de tellers.'] },
  ] },
  { id: 3, title: 'Grafieken en formules', sub: 'Assenstelsels, woordformules, formules met letters en grafieken', gens: G3, pars: [
    { code: '3.1', title: 'Assenstelsels', ref: 'blz. 104–109', uitleg: [
      'Een assenstelsel bestaat uit een x-as (horizontaal), een y-as (verticaal) en de oorsprong O: het snijpunt van de x-as en de y-as.',
      'A(3, 1) betekent: vanuit O ga je 3 naar rechts en 1 omhoog. F(-2, -1): 2 naar links en 1 omlaag.',
      'Het eerste getal is de x-coördinaat, het tweede getal de y-coördinaat. O is het punt (0, 0).',
      'Op de x-as is de y-coördinaat 0, op de y-as is de x-coördinaat 0.',
      'Bij een roosterpunt zijn de coördinaten gehele getallen. T(1½, 2) is geen roosterpunt.',
      'Tussen -3 en 3? Dan doen -3 en 3 zelf niet mee.',
      'Werkschema: 1 kies de plaats van de oorsprong, 2 teken de x-as en de y-as, 3 zet de letters O, x en y erbij, 4 zet er getallen bij.'] },
    { code: '3.3', title: 'Woordformules', ref: 'blz. 119–123', uitleg: [
      'In een woordformule staat kort hoe je iets berekent, bijvoorbeeld bedrag in euro’s = 5 + 2 · aantal km.',
      'Vul het getal in: voor 10 km is bedrag in euro’s = 5 + 2 · 10 = 5 + 20 = 25.',
      'Denk ook bij berekeningen met een woordformule aan de rekenvolgorde: eerst keer, dan plus of min.',
      'Terugrekenen: lengte = 35 − 4 · aantal branduren. Bij 21 cm is er 35 − 21 = 14 cm opgebrand, dus 14 : 4 = 3½ uur.'] },
    { code: '3.4', title: 'Formules met letters', ref: 'blz. 124–129', uitleg: [
      'In plaats van een woord gebruik je een letter: huurprijs = 15 + 10 · u. Voor 3 uur neem je u = 3: huurprijs = 15 + 10 · 3 = 15 + 30 = 45.',
      'Tussen een getal en een letter laten we de vermenigvuldigingspunt weg: 10u betekent 10 · u, en -7a betekent -7 · a. Maar bij 4 · 3 mag de punt niet weg.',
      'n = -4 geeft 3 − 5n = 3 − 5 · -4 = 3 − -20 = 3 + 20 = 23.',
      'Bij berekeningen werk je eerst binnen de haakjes.'] },
    { code: '3.5', title: 'Grafiek bij een formule', ref: 'blz. 130–133', uitleg: [
      'Van formule via tabel naar grafiek. Bij kosten = 50 + 10k hoort de tabel k = 0, 2, 4, … met kosten 50, 70, 90, …',
      'De horizontale as hoort bij de bovenste rij van de tabel (k, tijd in kwartieren). De verticale as hoort bij de onderste rij (kosten in euro’s).',
      'Werkschema: 1 maak een tabel, 2 teken de horizontale as en zet de getallen erbij, 3 teken de verticale as en zet de getallen erbij, 4 schrijf bij de assen waar het over gaat en zet de titel boven de figuur, 5 teken de punten uit de tabel en teken de grafiek.'] },
  ] },
  { id: 4, title: 'Rekenen in de praktijk', sub: 'Decimale getallen, de rekenmachine en praktisch afronden', gens: G4, pars: [
    { code: '4.1', title: 'Decimale getallen', ref: 'blz. 148–155', uitleg: [
      '832,475: honderdtallen, tientallen, eenheden, komma, tienden, honderdsten, duizendsten. De waarde van de 7 is 7 · 0,01 = 0,07 (zeven honderdste).',
      'Vergelijken: vergelijk de decimalen van links naar rechts. 4,82 > 4,817, want 2 is groter dan 1.',
      'Vermenigvuldigen met 10, 100, 1000: komma 1, 2, 3 plaatsen naar rechts (3,58 · 1000 = 3580). Delen: naar links (1,4 : 100 = 0,014).',
      'Afronden op twee decimalen: kijk naar de derde decimaal. 5 of groter: naar boven. Kleiner dan 5: naar beneden. 10,627 wordt 10,63.',
      'Noteer precies zoveel decimalen als gevraagd: 8,03 op één decimaal is 8,0.',
      'Grote getallen: duizend (3 nullen), miljoen (6), miljard (9), biljoen (12). 3 785 263 op duizendtallen is 3 785 000.'] },
    { code: '4.2', title: 'De rekenmachine', ref: 'blz. 156–158', uitleg: [
      'Er zijn twee mintekens op de rekenmachine: de aftrekmin − en de negatieve min (−).',
      'De rekenmachine houdt zich aan de rekenvolgorde. Bij een deelstreep gebruik je de breuktoets, of je zet haakjes: 8,16 : (4,3 + 1,7).',
      'Schatten doe je zonder rekenmachine: 291,22 : 28,7 is ongeveer 300 : 30 = 10. Zo zie je of je iets verkeerd hebt ingetikt.'] },
    { code: '4.3', title: 'Rekenen in praktische situaties', ref: 'blz. 159–162', uitleg: [
      'De regels voor afronden kun je in praktische situaties niet altijd gebruiken. 29 leerlingen, 4 per boot: 29 : 4 = 7,25, dus 8 boten (naar boven).',
      '€3,80 en een reep kost €0,80: 3,80 : 0,80 = 4,75, dus 4 repen (naar beneden).',
      'Je hoeft niet alle decimalen op te schrijven: 380 : 65 = 5,84...',
      'Duizend = 1000, dus 300 duizend = 300 000. 4,5 miljoen = 4 500 000. 15 · 12,5 miljard: tik 15 × 12,5 in, dat is 187,5 miljard.'] },
  ] },
];

// Waar de app nu op richt. Pas dit aan voor een volgende toets.
export const TOETS = { title: 'Toetsweek januari', chapters: [3, 4] };

export const PAR = {};
CHAPTERS.forEach(ch => ch.pars.forEach(p => { PAR[p.code] = { ...p, ch: ch.id }; }));
export const chapter = id => CHAPTERS.find(c => c.id === id);
export const visiblePars = id => chapter(id).pars.filter(p => !p.hidden).map(p => p.code);
export const gensFor = code => chapter(PAR[code].ch).gens[code];

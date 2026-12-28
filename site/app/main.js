// Start van de app: pincode, dan het startscherm. Registreert de service worker (werkt ook offline).
import * as UI from './ui/app.js';
const { home } = UI;
if (location.search.includes('debug')) window.__app = UI;

const KEY = 'cato-wiskunde-v1-pin';
// Laagdrempelige drempel, geen echte beveiliging. Pincode wijzigen: zie README.
const PIN_HASH = '58d4bf1d';
function pinHash(s) { let x = 0x811c9dc5; for (const c of 'cato-wisk:' + s) { x ^= c.charCodeAt(0); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(16); }
const $app = document.getElementById('app');
let PIN = '';
const pinOk = () => { try { return localStorage.getItem(KEY) === PIN_HASH; } catch (e) { return false; } };
const NEG = '<span class="ng">-</span>';
function pinScreen(msg = '') {
  document.body.className = 'chm';
  $app.innerHTML = `<section class="pin paper"><h1>Hoi Cato</h1><p>Vul de pincode in.</p>
    <div class="dots ${msg ? 'bad' : ''}" aria-label="${PIN.length} van 4 cijfers ingevuld">${[0, 1, 2, 3].map(i => `<i class="${i < PIN.length ? 'on' : ''}"></i>`).join('')}</div>
    <p class="warn" aria-live="polite">${msg}</p>
    <div class="keys pinkeys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button class="key" data-pin="${d}">${d}</button>`).join('')}<span></span><button class="key" data-pin="0">0</button><button class="key fn" data-pin="del" aria-label="Wissen">⌫</button></div></section>`;
}
function pinPress(d) {
  if (d === 'del') PIN = PIN.slice(0, -1); else if (PIN.length < 4) PIN += d;
  if (PIN.length === 4) {
    const ok = pinHash(PIN) === PIN_HASH; PIN = '';
    if (ok) { try { localStorage.setItem(KEY, PIN_HASH); } catch (e) { /* dan volgende keer opnieuw */ } home(); return; }
    pinScreen('Dat is niet de goede pincode.'); return;
  }
  pinScreen();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-pin]'); if (b) pinPress(b.dataset.pin); });
document.addEventListener('keydown', e => { if (!document.querySelector('.pin')) return; if (/^\d$/.test(e.key)) pinPress(e.key); else if (e.key === 'Backspace') pinPress('del'); });
if (pinOk()) home(); else pinScreen();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => { /* geen offline-modus, de app werkt gewoon */ }); });
}

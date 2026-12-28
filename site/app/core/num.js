
/* ================= hulpjes ================= */
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const coin = (p = 0.5) => Math.random() < p;
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; }
function lcm(a, b) { return a / gcd(a, b) * b; }

class F {
  constructor(n, d = 1) { if (d === 0) throw new Error('deling door 0'); if (d < 0) { n = -n; d = -d; } this.n = n; this.d = d; }
  static of(x) { return x instanceof F ? x : new F(x, 1); }
  red() { if (this.n === 0) return new F(0, 1); const g = gcd(this.n, this.d); return new F(this.n / g, this.d / g); }
  add(o) { o = F.of(o); return new F(this.n * o.d + o.n * this.d, this.d * o.d).red(); }
  sub(o) { o = F.of(o); return new F(this.n * o.d - o.n * this.d, this.d * o.d).red(); }
  mul(o) { o = F.of(o); return new F(this.n * o.n, this.d * o.d).red(); }
  div(o) { o = F.of(o); if (o.n === 0) throw new Error('deling door 0'); return new F(this.n * o.d, this.d * o.n).red(); }
  eq(o) { o = F.of(o); return this.n * o.d === o.n * this.d; }
  cmp(o) { o = F.of(o); return this.n * o.d - o.n * this.d; }
  isInt() { return this.red().d === 1; }
  get v() { return this.n / this.d; }
}

export { R, pick, coin, shuffle, gcd, lcm, F };

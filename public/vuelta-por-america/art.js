/* ============================================================
   TORMENTA — arte procedural en alta resolución
   Todo se pinta en canvas al iniciar (sin archivos de imagen):
   colores "albedo" neutros + mapas de normales para la iluminación
   dinámica de Phaser 4.
   ============================================================ */
(function (global) {
'use strict';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, t) => { t = clamp((t - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
function mulberry(a){ return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function canvas(w, h){ const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }

// ruido de valor con período opcional en X (para tiras que se repiten sin costura)
function makeNoise(seed){
  const r = mulberry(seed), N = 256, g = new Float32Array(N * N);
  for (let i = 0; i < g.length; i++) g[i] = r();
  const at = (x, y, px) => { if (px) x = ((x % px) + px) % px; return g[(((y % N) + N) % N) * N + (((x % N) + N) % N)]; };
  const s = t => t * t * (3 - 2 * t);
  function n(x, y, px){
    const xi = Math.floor(x), yi = Math.floor(y), u = s(x - xi), v = s(y - yi);
    const a = at(xi, yi, px), b = at(xi + 1, yi, px), c = at(xi, yi + 1, px), d = at(xi + 1, yi + 1, px);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  return (x, y, oct = 4, px = 0) => { let v = 0, amp = 0.5, f = 1, tot = 0;
    for (let o = 0; o < oct; o++){ v += amp * n(x * f, y * f, px ? px * f : 0); tot += amp; amp *= 0.5; f *= 2; } return v / tot; };
}
const NOISE = makeNoise(1234);

// mapa de normales a partir de un campo de alturas (convención OpenGL: verde = arriba)
function normalFromHeight(hgt, w, h, strength, alpha){
  const c = canvas(w, h), x = c.getContext('2d'), id = x.createImageData(w, h), d = id.data;
  const H = (xx, yy) => hgt[clamp(yy, 0, h - 1) * w + clamp(xx, 0, w - 1)];
  for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++){
    let nx = (H(xx - 1, y) - H(xx + 1, y)) * strength * 0.5;
    let ny = (H(xx, y + 1) - H(xx, y - 1)) * strength * 0.5;
    let nz = 1; const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
    const o = (y * w + xx) * 4;
    d[o] = (nx * 0.5 + 0.5) * 255; d[o + 1] = (ny * 0.5 + 0.5) * 255; d[o + 2] = (nz * 0.5 + 0.5) * 255;
    d[o + 3] = alpha ? alpha[y * w + xx] : 255;
  }
  x.putImageData(id, 0, 0);
  return c;
}

/* ---------- nubes (cúmulos y cumulonimbos) ---------- */
function cloud(wU, hU, U, seed, opts){
  const pad = opts.pad || 4;
  const W2 = Math.ceil((wU + pad * 2) * U), H2 = Math.ceil((hU + pad * 2) * U);
  const r = mulberry(seed), ox = pad * U, oy = pad * U, w = wU * U, h = hU * U;
  const circ = [];
  const nb = Math.max(4, Math.round(wU / 8));
  for (let i = 0; i < nb; i++){
    const t = (i + 0.5) / nb, rr = h * (0.24 + 0.12 * Math.sin(Math.PI * t)) * (0.85 + 0.3 * r());
    circ.push({x: ox + clamp(w * t + (r() - 0.5) * w * 0.05, rr, w - rr), y: oy + h * 0.66, r: rr});
  }
  const nm = Math.max(3, Math.round(wU / 11));
  for (let i = 0; i < nm; i++){
    const t = (i + 0.5) / nm, rr = h * (0.22 + 0.17 * Math.sin(Math.PI * t)) * (0.8 + 0.4 * r());
    circ.push({x: ox + clamp(w * (0.1 + 0.8 * t) + (r() - 0.5) * 8, rr, w - rr), y: oy + h * (0.48 - 0.1 * Math.sin(Math.PI * t)), r: rr});
  }
  for (let k = 0; k < (opts.towers || 2); k++){ const rr = h * (0.19 + 0.08 * r()); circ.push({x: ox + w * (0.28 + 0.44 * r()), y: oy + rr + h * 0.06, r: rr}); }
  const base = circ.length;
  for (let k = 0; k < (opts.bumps || 22); k++){
    const c = circ[(r() * base) | 0], a = -Math.PI * (0.1 + 0.8 * r()), rr = c.r * (0.22 + 0.2 * r());
    const cy = c.y + Math.sin(a) * c.r * 0.82;
    if (cy < oy + h * 0.78) circ.push({x: c.x + Math.cos(a) * c.r * 0.82, y: cy, r: rr});
  }
  const N = W2 * H2, cover = new Float32Array(N), hgt = new Float32Array(N);
  const fe = Math.max(1.2, U * 0.35);
  for (const c of circ){
    const x0 = Math.max(0, Math.floor(c.x - c.r - fe)), x1 = Math.min(W2 - 1, Math.ceil(c.x + c.r + fe));
    const y0 = Math.max(0, Math.floor(c.y - c.r - fe)), y1 = Math.min(H2 - 1, Math.ceil(c.y + c.r + fe));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++){
      const dx = x + 0.5 - c.x, dy = y + 0.5 - c.y, d = Math.sqrt(dx * dx + dy * dy), i = y * W2 + x;
      const cv = clamp((c.r - d) / fe + 0.5, 0, 1);
      if (cv > cover[i]) cover[i] = cv;
      if (d < c.r){ const hh = Math.sqrt(c.r * c.r - d * d); if (hh > hgt[i]) hgt[i] = hh; }
    }
  }
  const col = canvas(W2, H2), cx = col.getContext('2d'), img = cx.createImageData(W2, H2), dd = img.data;
  const alpha = new Uint8ClampedArray(N);
  const top = opts.top, bot = opts.bottom, hmax = h * 0.38;
  for (let y = 0; y < H2; y++){
    const baseY = oy + h * 0.86;
    for (let x = 0; x < W2; x++){
      const i = y * W2 + x;
      let cv = cover[i];
      if (cv <= 0) continue;
      const nz = NOISE((x / U) * 0.3 + seed, (y / U) * 0.3, 5);
      const by = baseY + (NOISE(x / U * 0.12 + seed * 3, 7, 3) - 0.5) * h * 0.14;
      if (y > by) cv *= clamp(1 - (y - by) / (fe * 2.5), 0, 1);
      cv *= clamp(0.75 + nz * 0.6, 0, 1) > 0.55 || cv > 0.98 ? 1 : 0.8;
      if (cv <= 0.01) continue;
      hgt[i] += (nz - 0.5) * h * 0.06;
      const t = clamp((y - oy) / h, 0, 1);
      let c3 = mixc(top, bot, smooth(0.15, 1.0, t));
      const k = clamp(0.72 + 0.4 * (hgt[i] / hmax), 0.5, 1.15) * (0.9 + 0.2 * nz);
      c3 = [c3[0] * k, c3[1] * k, c3[2] * k];
      if (cv < 0.95 && t < 0.65) c3 = mixc(c3, [255, 255, 255], 0.25);   // borde iluminado
      const o = i * 4;
      dd[o] = clamp(c3[0], 0, 255); dd[o + 1] = clamp(c3[1], 0, 255); dd[o + 2] = clamp(c3[2], 0, 255);
      dd[o + 3] = alpha[i] = Math.round(cv * 255);
    }
  }
  cx.putImageData(img, 0, 0);
  const nrm = normalFromHeight(hgt, W2, H2, opts.normal || 1.2, alpha);
  return {col, nrm, wU: wU + pad * 2, hU: hU + pad * 2};
}

/* ---------- avión de línea ---------- */
function airliner(U, c){
  const k = U / 2, w = Math.ceil(60 * k), h = Math.ceil(25 * k);
  const col = canvas(w, h), x = col.getContext('2d');
  const hc = canvas(w, h), y = hc.getContext('2d');
  x.scale(k, k); y.scale(k, k);
  const grad = (ctx, y0, y1, stops) => { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, s]) => g.addColorStop(o, s)); return g; };
  const cyl = (ctx, y0, y1) => grad(ctx, y0, y1, [[0, '#262626'], [0.4, '#ffffff'], [0.6, '#f0f0f0'], [1, '#262626']]);

  // deriva
  const fin = new Path2D(); fin.moveTo(2, 1); fin.lineTo(8.5, 1); fin.lineTo(18, 10); fin.lineTo(5, 11.2); fin.closePath();
  x.fillStyle = grad(x, 0, 11, [[0, c.tail], [1, c.tailD]]); x.fill(fin);
  y.fillStyle = '#9a9a9a'; y.fill(fin);
  // logo en la cola
  x.save(); x.clip(fin);
  x.fillStyle = c.logo; x.beginPath(); x.moveTo(5, 9.6); x.lineTo(7.6, 2.4); x.lineTo(10.2, 9.6); x.lineTo(8.8, 9.6); x.lineTo(7.6, 5.6); x.lineTo(6.4, 9.6); x.closePath(); x.fill();
  x.fillStyle = 'rgba(255,255,255,0.25)'; x.fillRect(0, 1, 30, 0.6);
  x.restore();
  // estabilizador horizontal
  const stab = new Path2D(); stab.moveTo(1, 12); stab.lineTo(10, 11.4); stab.lineTo(13.5, 13); stab.lineTo(4, 13.8); stab.closePath();
  x.fillStyle = grad(x, 11, 14, [[0, c.tail], [1, c.tailD]]); x.fill(stab); y.fillStyle = '#8a8a8a'; y.fill(stab);
  // fuselaje
  const body = new Path2D();
  body.moveTo(3, 10.6); body.lineTo(44, 9); body.bezierCurveTo(51, 9, 55.5, 10.6, 57.5, 13.4);
  body.bezierCurveTo(56.6, 16.6, 53, 17.6, 46, 17.6); body.lineTo(18, 17.6); body.bezierCurveTo(10, 17.4, 5, 15.4, 3, 12.6); body.closePath();
  x.fillStyle = grad(x, 9, 17.6, [[0, c.top], [0.35, c.mid], [0.75, c.bot], [1, c.belly]]); x.fill(body);
  y.fillStyle = cyl(y, 9, 17.6); y.fill(body);
  x.save(); x.clip(body);
  // franja de librea
  x.fillStyle = grad(x, 13.8, 16.4, [[0, c.livery], [1, c.liveryD]]);
  x.beginPath(); x.moveTo(0, 14.6); x.lineTo(46, 13.8); x.bezierCurveTo(52, 13.8, 55, 14.6, 58, 16); x.lineTo(58, 16.6); x.lineTo(0, 16.4); x.closePath(); x.fill();
  x.fillStyle = 'rgba(255,255,255,0.7)'; x.fillRect(0, 13.75, 46, 0.25);
  // ventanillas
  x.fillStyle = c.glass;
  for (let wx = 15.5; wx < 44; wx += 1.55){ x.beginPath(); x.ellipse(wx, 11.6, 0.36, 0.5, 0, 0, TAU); x.fill(); }
  // puertas
  x.strokeStyle = 'rgba(60,70,90,0.55)'; x.lineWidth = 0.18;
  for (const dx of [14, 44.6]){ x.beginPath(); x.roundRect(dx, 10.2, 1.4, 4.6, 0.4); x.stroke(); }
  // cabina
  x.fillStyle = c.glass;
  x.beginPath(); x.moveTo(49.2, 10.6); x.lineTo(53.4, 11.1); x.lineTo(54.6, 12.5); x.lineTo(49.6, 12.5); x.closePath(); x.fill();
  x.fillStyle = 'rgba(190,220,255,0.75)'; x.fillRect(50.4, 11.1, 1.3, 0.35);
  // brillo superior y radomo
  x.fillStyle = 'rgba(255,255,255,0.75)'; x.fillRect(8, 9.45, 38, 0.35);
  x.fillStyle = 'rgba(0,0,0,0.12)'; x.beginPath(); x.ellipse(57, 13.6, 1.2, 2.6, 0, 0, TAU); x.fill();
  x.restore();
  // ala cercana: perfil delgado con flecha, raíz en la panza del fuselaje
  const wing = new Path2D(); wing.moveTo(36, 16.3); wing.lineTo(23, 16.6); wing.lineTo(14.6, 19.0); wing.lineTo(18.2, 19.2); wing.closePath();
  x.fillStyle = grad(x, 16, 19.4, [[0, c.wing], [1, c.wingD]]); x.fill(wing);
  y.fillStyle = '#9a9a9a'; y.fill(wing);
  x.fillStyle = 'rgba(255,255,255,0.6)'; x.beginPath(); x.moveTo(36, 16.3); x.lineTo(23, 16.6); x.lineTo(22.6, 16.9); x.lineTo(35.6, 16.6); x.fill();
  // pilón y motor colgado DEBAJO y adelante del ala
  const pyl = new Path2D(); pyl.moveTo(30.5, 16.7); pyl.lineTo(36.8, 16.5); pyl.lineTo(38.2, 18.2); pyl.lineTo(32, 18.4); pyl.closePath();
  x.fillStyle = grad(x, 16.5, 18.4, [[0, c.mid], [1, c.bot]]); x.fill(pyl); y.fillStyle = '#8a8a8a'; y.fill(pyl);
  const eng = new Path2D(); eng.moveTo(31.2, 18.6); eng.bezierCurveTo(32.5, 17.7, 38.5, 17.5, 40.6, 17.9); eng.lineTo(40.6, 22.3);
  eng.bezierCurveTo(38.5, 22.7, 32.5, 22.5, 31.2, 21.6); eng.closePath();
  x.fillStyle = grad(x, 17.6, 22.6, [[0, c.top], [0.4, c.mid], [1, c.belly]]); x.fill(eng);
  y.fillStyle = cyl(y, 17.6, 22.6); y.fill(eng);
  x.fillStyle = c.livery; x.fillRect(33.5, 18.9, 6.2, 0.75);
  x.fillStyle = 'rgba(255,255,255,0.7)'; x.fillRect(32.5, 18.1, 7.5, 0.3);
  x.fillStyle = '#c8ccd4'; x.beginPath(); x.ellipse(40.6, 20.1, 0.7, 2.2, 0, 0, TAU); x.fill();          // labio de la toma
  x.fillStyle = '#1a1e2a'; x.beginPath(); x.ellipse(40.8, 20.1, 0.45, 1.75, 0, 0, TAU); x.fill();
  x.fillStyle = '#3a3e48'; x.beginPath(); x.moveTo(31.3, 19.0); x.lineTo(29.2, 20.1); x.lineTo(31.3, 21.2); x.closePath(); x.fill(); // tobera
  x.fillStyle = '#8a8e98'; x.fillRect(29.8, 19.9, 0.9, 0.4);

  // alturas → normales
  const hd = y.getImageData(0, 0, w, h).data, ad = x.getImageData(0, 0, w, h).data;
  const hgt = new Float32Array(w * h), alpha = new Uint8ClampedArray(w * h);
  for (let i = 0; i < w * h; i++){ hgt[i] = hd[i * 4] / 255 * 2.2 * k; alpha[i] = ad[i * 4 + 3]; }
  const nrm = normalFromHeight(hgt, w, h, 1.0, alpha);
  return {col, nrm, wU: 30, hU: 12.5};
}

/* ---------- cielo ---------- */
function sky(Wp, Hp, stops, stars, seed){
  const c = canvas(Wp, Hp), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, Hp);
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  x.fillStyle = g; x.fillRect(0, 0, Wp, Hp);
  // grano suave para evitar bandas
  const id = x.getImageData(0, 0, Wp, Hp), d = id.data, r = mulberry(seed);
  for (let i = 0; i < d.length; i += 4){ const n = (r() - 0.5) * 3; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  x.putImageData(id, 0, 0);
  if (stars){
    for (let i = 0; i < Wp * Hp / 900; i++){
      const sx = r() * Wp, sy = r() * Hp * 0.75, s = r();
      x.fillStyle = `rgba(${200 + r() * 55},${210 + r() * 45},255,${0.3 + s * 0.7})`;
      x.beginPath(); x.arc(sx, sy, 0.4 + s * s * 1.4, 0, TAU); x.fill();
    }
  }
  return c;
}
function glowTex(size, inner){
  const c = canvas(size, size), x = c.getContext('2d'), g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(inner || 0.25, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, size, size); return c;
}
function moonTex(size){
  const c = canvas(size, size), x = c.getContext('2d'), r = size / 2;
  const g = x.createRadialGradient(r * 0.8, r * 0.8, 0, r, r, r);
  g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#c8d0ec');
  x.fillStyle = g; x.beginPath(); x.arc(r, r, r * 0.96, 0, TAU); x.fill();
  x.fillStyle = 'rgba(120,130,170,0.35)';
  [[0.7,0.7,0.18],[1.25,0.95,0.13],[0.95,1.35,0.1],[1.35,1.4,0.07]].forEach(([a, b, s]) => { x.beginPath(); x.arc(a * r, b * r, s * size, 0, TAU); x.fill(); });
  return c;
}

/* ---------- tiras de fondo (se repiten cada PW unidades) ---------- */
const per = (x, kk, ph, PW) => Math.sin(TAU * kk * x / PW + ph);

function mountains(U, PW, A){
  const Wp = Math.round(PW * U), Hp = Math.ceil(A * U) + 2, c = canvas(Wp, Hp), x = c.getContext('2d');
  const id = x.createImageData(Wp, Hp), d = id.data;
  const cells = 64;
  const hSm = wx => A * (0.42 + 0.22 * per(wx, 2, 0.3, PW) + 0.13 * per(wx, 5, 1.3, PW) + 0.07 * per(wx, 11, 2.1, PW) + 0.04 * per(wx, 23, 0.4, PW));
  const hAt = wx => hSm(wx) + A * 0.08 * (NOISE(wx / PW * cells, 3.3, 4, cells) - 0.5);
  // cumbres (máximos locales) y la cumbre "dueña" de cada columna
  const peaks = [];
  for (let wx = 0; wx < PW; wx += 0.5){ const h0 = hSm(wx); if (h0 > hSm(wx - 0.5) && h0 >= hSm(wx + 0.5)) peaks.push({x: wx, h: h0}); }
  const ext = peaks.concat(peaks.map(p => ({x: p.x - PW, h: p.h})), peaks.map(p => ({x: p.x + PW, h: p.h})));
  const snowLine = A * 0.62;
  for (let px = 0; px < Wp; px++){
    const wx = px / U, hh = hAt(wx), top = Hp - hh * U;
    let own = ext[0], own2 = ext[1], v1 = -1e9, v2 = -1e9;
    for (const p of ext){ const v = p.h - Math.abs(wx - p.x) * 0.95;
      if (v > v1){ v2 = v1; own2 = own; v1 = v; own = p; } else if (v > v2){ v2 = v; own2 = p; } }
    for (let py = Math.max(0, Math.floor(top)); py < Hp; py++){
      const depth = (py - top) / U, alt = (Hp - py) / U, dp = (Hp - py) / U;
      const litOf = p => { const ridge = p.x + (NOISE(depth * 0.12, p.x * 0.37, 3) - 0.5) * Math.max(0, p.h - dp) * 0.9; return clamp((ridge - wx) / 1.2 + 0.5, 0, 1); };
      const wgt = clamp(0.5 + (v1 - v2) / (1.5 + depth * 1.2), 0.5, 1);
      const lit = litOf(own) * wgt + litOf(own2) * (1 - wgt);
      const g = NOISE(wx * 0.22 + (lit > 0.5 ? -1 : 1) * depth * 0.18, depth * 0.35, 4);
      const s = clamp(lerp(0.22, 0.86, lit) + (g - 0.5) * 0.45, 0, 1);
      let col = mixc([78, 92, 128], [184, 196, 222], s);
      const snowDepth = (hh - snowLine) * 0.75 + (g - 0.5) * 5;
      if (alt > snowLine - 3 && depth < snowDepth) col = mixc([160, 178, 216], [252, 253, 255], s);
      col = mixc(col, [196, 210, 232], Math.pow(py / Hp, 1.8) * 0.8);           // bruma atmosférica
      const o = (py * Wp + px) * 4, aa = clamp(py - top + 1, 0, 1);
      d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = aa * 255;
    }
  }
  x.putImageData(id, 0, 0);
  return c;
}

function city(U, PW, A){
  const Wp = Math.round(PW * U), Hp = Math.ceil(A * U) + Math.ceil(10 * U), c = canvas(Wp, Hp), x = c.getContext('2d');
  const win = canvas(Wp, Hp), wx2 = win.getContext('2d');
  const r = mulberry(99);
  x.scale(U, U); wx2.scale(U, U);
  const base = Hp / U;
  let px = 0;
  while (px < PW){
    const bw = 7 + r() * 13, bh = A * (0.25 + r() * 0.65);
    if (px + bw > PW - 2) break;
    const y0 = base - bh, tone = 112 + r() * 46, tint = r();
    const g = x.createLinearGradient(px, 0, px + bw, 0);
    g.addColorStop(0, `rgb(${tone + 30},${tone + 34},${tone + 44 + tint * 10})`); g.addColorStop(0.18, `rgb(${tone},${tone + 6},${tone + 18})`);
    g.addColorStop(1, `rgb(${tone - 35},${tone - 30},${tone - 15})`);
    x.fillStyle = g; x.fillRect(px, y0, bw, bh);
    x.fillStyle = 'rgba(255,255,255,0.3)'; x.fillRect(px, y0, bw, 0.4);
    if (r() < 0.4){ x.fillStyle = `rgb(${tone - 40},${tone - 36},${tone - 24})`; x.fillRect(px + bw * 0.2, y0 - 1.6, bw * 0.35, 1.6); }
    const rows = Math.floor((bh - 2) / 2.2), colsN = Math.floor((bw - 1.6) / 1.8);
    for (let i = 0; i < rows; i++) for (let j = 0; j < colsN; j++){
      const wxp = px + 1.1 + j * 1.8, wyp = y0 + 1.4 + i * 2.2;
      x.fillStyle = `rgba(40,55,80,${0.35 + r() * 0.25})`; x.fillRect(wxp, wyp, 0.9, 1.2);
      if (r() < 0.45){ wx2.fillStyle = r() < 0.8 ? 'rgba(255,214,120,1)' : 'rgba(200,230,255,1)'; wx2.fillRect(wxp, wyp, 0.9, 1.2); }
    }
    if (r() < 0.3){ x.fillStyle = '#556'; x.fillRect(px + bw / 2 - 0.1, y0 - 4, 0.2, 4); wx2.fillStyle = '#ff3a3a'; wx2.beginPath(); wx2.arc(px + bw / 2, y0 - 4, 0.4, 0, TAU); wx2.fill(); }
    px += bw + 0.6 + r() * 3;
  }
  return {col: c, win};
}

function hills(U, PW, A){
  const Wp = Math.round(PW * U), Hp = Math.ceil((A + 8) * U), c = canvas(Wp, Hp), x = c.getContext('2d');
  const id = x.createImageData(Wp, Hp), d = id.data, tops = new Float32Array(Wp);
  const hAt = wx => A * (0.5 + 0.25 * per(wx, 3, 0.7, PW) + 0.15 * per(wx, 7, 2, PW) + 0.08 * per(wx, 17, 1.1, PW));
  for (let px = 0; px < Wp; px++){
    const wx = px / U, hh = hAt(wx), top = Hp - hh * U; tops[px] = top;
    for (let py = Math.max(0, Math.floor(top)); py < Hp; py++){
      const n = NOISE(wx * 0.6, py / U * 0.6, 5), dep = (py - top) / U;
      let col = mixc([88, 160, 74], [52, 112, 58], clamp(dep / A, 0, 1));
      col = col.map(v => v * (0.85 + n * 0.3));
      if (dep < 0.7) col = mixc(col, [170, 220, 120], 0.5);
      const o = (py * Wp + px) * 4; d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = clamp(py - top + 1, 0, 1) * 255;
    }
  }
  x.putImageData(id, 0, 0);
  const r = mulberry(5);
  x.scale(U, U);
  for (let i = 0; i < 90; i++){
    const tx = r() * (PW - 6) + 3, tp = tops[Math.round(tx * U)] / U, s = 1.6 + r() * 2.4, ty = tp + 0.6 + r() * 3;
    if (r() < 0.12){ // casita
      x.fillStyle = '#e8e0d0'; x.fillRect(tx - 1.6, ty - 1.8, 3.2, 1.8);
      x.fillStyle = '#b8443a'; x.beginPath(); x.moveTo(tx - 2, ty - 1.8); x.lineTo(tx, ty - 3.2); x.lineTo(tx + 2, ty - 1.8); x.closePath(); x.fill();
      continue;
    }
    x.fillStyle = '#5a4030'; x.fillRect(tx - 0.2, ty - s * 0.6, 0.4, s * 0.6);
    for (const [dx, dy, rr, cc] of [[0, -s, s * 0.75, '#2e6a34'], [-s * 0.3, -s * 0.85, s * 0.5, '#3a7c3c'], [s * 0.15, -s * 1.25, s * 0.45, '#4f9446'], [-s * 0.2, -s * 1.35, s * 0.22, '#7ab85a']]){
      x.fillStyle = cc; x.beginPath(); x.arc(tx + dx, ty + dy, rr, 0, TAU); x.fill();
    }
  }
  return c;
}

function ground(U, PW, G){
  const Wp = Math.round(PW * U), Hp = Math.ceil(G * U), c = canvas(Wp, Hp), x = c.getContext('2d');
  const id = x.createImageData(Wp, Hp), d = id.data;
  for (let py = 0; py < Hp; py++) for (let px = 0; px < Wp; px++){
    const wx = px / U, wy = py / U, n = NOISE(wx * 0.8, wy * 0.8 + 50, 4);
    const band = Math.floor((wx + wy * 1.4) / 6) % 2;
    let col = band ? [104, 176, 72] : [88, 158, 62];
    col = mixc(col, [64, 118, 48], wy / G * 0.7).map(v => v * (0.85 + n * 0.3));
    if (wy < 0.6) col = mixc(col, [180, 226, 130], 0.6);
    const o = (py * Wp + px) * 4; d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255;
  }
  x.putImageData(id, 0, 0);
  // alambrado de campo
  x.scale(U, U); x.fillStyle = '#7a5a3a';
  for (let fx = 2; fx < PW; fx += 8) x.fillRect(fx, 1.2, 0.35, 2.2);
  x.fillStyle = 'rgba(90,70,50,0.6)'; x.fillRect(0, 1.8, PW, 0.12); x.fillRect(0, 2.7, PW, 0.12);
  return c;
}

function puff(size){
  const c = canvas(size, size), x = c.getContext('2d'), g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.5, 'rgba(255,255,255,0.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, size, size); return c;
}

global.TormentaArt = {cloud, airliner, sky, glowTex, moonTex, mountains, city, hills, ground, puff, mulberry, canvas, TAU};
})(window);

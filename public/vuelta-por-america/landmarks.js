/* ============================================================
   TORMENTA — íconos de las capitales, cartel de Aviacionline y mapa de ruta
   Dibujos vectoriales pintados en canvas (unidades de juego × U).
   ============================================================ */
(function (global) {
'use strict';
const {canvas, TAU} = global.TormentaArt;

function lg(x, x0, y0, x1, y1, stops){ const g = x.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
const side = (x, x0, x1, light, dark) => lg(x, x0, 0, x1, 0, [[0, light], [0.45, light], [1, dark]]);
function poly(x, pts, fill){ x.beginPath(); x.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]); x.closePath(); x.fillStyle = fill; x.fill(); }
function rect(x, a, b, w, h, fill){ x.fillStyle = fill; x.fillRect(a, b, w, h); }
function windows(x, x0, y0, w, h, cw, ch, gx, gy, col){ x.fillStyle = col; for (let yy = y0; yy + ch <= y0 + h; yy += ch + gy) for (let xx = x0; xx + cw <= x0 + w; xx += cw + gx) x.fillRect(xx, yy, cw, ch); }

// cada ícono: [ancho, alto, dibujo(x, W, H)] — base apoyada en y = H
const MARKS = {
  obelisco: [16, 76, (x, W, H) => {
    rect(x, 1, H - 2, 14, 2, '#b8b0a0');
    const c = W / 2;
    poly(x, [c - 3, H - 2, c - 1.9, H - 66, c, H - 74, c + 1.9, H - 66, c + 3, H - 2], side(x, c - 3, c + 3, '#f2eee4', '#a8a296'));
    rect(x, c - 0.4, H - 62, 0.8, 1.4, '#4a4a56');
  }],
  salvo: [24, 80, (x, W, H) => {
    const st = '#e4d6bc', sd = '#a8967a';
    rect(x, 0, H - 36, 24, 36, side(x, 0, 24, st, sd)); windows(x, 1.5, H - 34, 21, 32, 1.2, 1.8, 1.2, 1.4, 'rgba(60,60,80,0.55)');
    rect(x, 3, H - 54, 18, 18, side(x, 3, 21, st, sd)); windows(x, 4.4, H - 52, 15, 15, 1.2, 1.8, 1.2, 1.4, 'rgba(60,60,80,0.55)');
    rect(x, 6.5, H - 64, 11, 10, side(x, 6.5, 17.5, st, sd));
    x.fillStyle = side(x, 8, 16, '#eadfc8', '#9a8a70'); x.beginPath(); x.ellipse(12, H - 64, 4.5, 5, 0, Math.PI, TAU); x.fill();
    rect(x, 11.4, H - 78, 1.2, 10, '#8a8070');
    x.fillStyle = '#6a6a7a'; x.beginPath(); x.arc(12, H - 78, 1, 0, TAU); x.fill();
  }],
  congreso: [64, 50, (x, W, H) => {
    rect(x, 0, H - 7, 64, 7, side(x, 0, 64, '#eef0f2', '#a4a8b0'));
    rect(x, 0, H - 7, 64, 0.6, '#ffffff');
    x.fillStyle = lg(x, 0, H - 14, 0, H - 7, [[0, '#f6f7f8'], [1, '#b8bcc4']]);
    x.beginPath(); x.moveTo(8, H - 14); x.quadraticCurveTo(15, H - 4, 22, H - 14); x.closePath(); x.fill();          // cuenco hacia arriba
    x.beginPath(); x.ellipse(15, H - 14, 7, 1, 0, 0, TAU); x.fillStyle = '#d8dce2'; x.fill();
    x.fillStyle = lg(x, 42, 0, 56, 0, [[0, '#f6f7f8'], [1, '#a8acb4']]);
    x.beginPath(); x.ellipse(49, H - 7, 6.5, 6, 0, Math.PI, TAU); x.fill();                                            // cúpula
    for (const tx of [30, 35.6]) rect(x, tx, H - 50, 4, 43, side(x, tx, tx + 4, '#f0f2f4', '#9ca2ac'));
    rect(x, 29.6, H - 34, 10.4, 1.4, '#c8ccd2');
    windows(x, 30.6, H - 49, 2.8, 41, 2.8, 0.5, 0, 1.1, 'rgba(80,100,130,0.35)');
    windows(x, 36.2, H - 49, 2.8, 41, 2.8, 0.5, 0, 1.1, 'rgba(80,100,130,0.35)');
  }],
  lopez: [56, 36, (x, W, H) => {
    rect(x, 0, H - 16, 56, 16, side(x, 0, 56, '#f6f2ea', '#b8b0a2'));
    rect(x, 0, H - 17, 56, 1.4, '#e0d8c8');
    for (let i = 0; i < 12; i++){ const ax = 2.2 + i * 4.4; x.fillStyle = 'rgba(90,80,70,0.45)'; x.beginPath(); x.moveTo(ax, H - 2); x.lineTo(ax, H - 6.5); x.arc(ax + 1.2, H - 6.5, 1.2, Math.PI, 0); x.lineTo(ax + 2.4, H - 2); x.fill();
      x.fillRect(ax + 0.2, H - 14, 2, 3.4); }
    rect(x, 23, H - 28, 10, 12, side(x, 23, 33, '#f8f4ec', '#b4ac9e'));
    rect(x, 25.4, H - 34, 5.2, 6, side(x, 25.4, 30.6, '#f8f4ec', '#b4ac9e'));
    x.fillStyle = side(x, 25, 31, '#ece4d4', '#a09684'); x.beginPath(); x.ellipse(28, H - 34, 2.8, 2.4, 0, Math.PI, TAU); x.fill();
    rect(x, 27.7, H - 36.8, 0.6, 1.2, '#8a8070');
    x.fillStyle = '#d23a32'; x.fillRect(27.9, H - 40, 1.6, 0.6); x.fillStyle = '#ffffff'; x.fillRect(27.9, H - 39.4, 1.6, 0.5); x.fillStyle = '#2a4aa8'; x.fillRect(27.9, H - 38.9, 1.6, 0.6);
    rect(x, 27.8, H - 40, 0.2, 3, '#555');
  }],
  costanera: [34, 100, (x, W, H) => {
    rect(x, 0, H - 30, 9, 30, side(x, 0, 9, '#8ea4bc', '#4a5c74')); windows(x, 1, H - 28, 7, 26, 1, 1, 0.8, 1, 'rgba(220,235,255,0.35)');
    rect(x, 25, H - 40, 9, 40, side(x, 25, 34, '#9ab0c8', '#4a5c74')); windows(x, 26, H - 38, 7, 36, 1, 1, 0.8, 1, 'rgba(220,235,255,0.35)');
    const g = lg(x, 11, 0, 23, 0, [[0, '#cfe2f4'], [0.4, '#7ea6cc'], [1, '#2c4a70']]);
    x.fillStyle = g; x.beginPath(); x.moveTo(11, H); x.lineTo(11.6, H - 88); x.quadraticCurveTo(17, H - 98, 22.4, H - 88); x.lineTo(23, H); x.closePath(); x.fill();
    x.strokeStyle = 'rgba(255,255,255,0.22)'; x.lineWidth = 0.15; for (let yy = H - 86; yy < H; yy += 1.6){ x.beginPath(); x.moveTo(11.5, yy); x.lineTo(22.5, yy); x.stroke(); }
    x.strokeStyle = '#3a4a60'; x.lineWidth = 0.3; for (let i = 0; i < 5; i++){ x.beginPath(); x.moveTo(12.5 + i * 2.2, H - 89); x.lineTo(13 + i * 2, H - 95); x.stroke(); }
  }],
  illimani: [130, 74, (x, W, H) => {
    const rock = lg(x, 0, H - 74, 0, H, [[0, '#8a96b4'], [1, '#5c6684']]);
    poly(x, [0, H, 26, H - 50, 38, H - 58, 50, H - 52, 64, H - 72, 78, H - 56, 92, H - 66, 108, H - 44, 130, H], rock);
    x.fillStyle = '#f8fbff';
    poly(x, [19, H - 40, 26, H - 50, 38, H - 58, 50, H - 52, 64, H - 72, 78, H - 56, 92, H - 66, 102, H - 50, 96, H - 46, 88, H - 54, 80, H - 46, 72, H - 54, 64, H - 46, 56, H - 52, 48, H - 44, 38, H - 50, 30, H - 40], '#f6f9ff');
    poly(x, [64, H - 72, 78, H - 56, 72, H - 54, 66, H - 62], 'rgba(150,165,200,0.6)');
    // teleférico
    x.strokeStyle = '#2a2e3a'; x.lineWidth = 0.35;
    x.beginPath(); x.moveTo(4, H - 6); x.quadraticCurveTo(60, H - 14, 126, H - 34); x.stroke();
    const cab = ['#d8282a', '#f2c418', '#1aa04a', '#d8282a', '#f2c418'];
    cab.forEach((c, i) => { const t = 0.12 + i * 0.18, px = 4 + (126 - 4) * t, py = (1 - t) * (1 - t) * (H - 6) + 2 * (1 - t) * t * (H - 14) + t * t * (H - 34);
      x.fillStyle = '#2a2e3a'; x.fillRect(px - 0.1, py, 0.2, 1.4); x.fillStyle = c; x.beginPath(); x.roundRect(px - 1.6, py + 1.4, 3.2, 2.6, 0.6); x.fill();
      x.fillStyle = 'rgba(200,230,255,0.8)'; x.fillRect(px - 1.1, py + 1.9, 2.2, 0.9); });
  }],
  catedral: [44, 48, (x, W, H) => {
    const w = '#e8c878', d = '#a8843c';
    rect(x, 9, H - 26, 26, 26, side(x, 9, 35, w, d));
    poly(x, [9, H - 26, 22, H - 34, 35, H - 26], side(x, 9, 35, '#f0d48a', d));
    for (const tx of [1, 34]){
      rect(x, tx, H - 38, 9, 38, side(x, tx, tx + 9, w, d));
      rect(x, tx + 1, H - 44, 7, 6, side(x, tx + 1, tx + 8, '#f0d48a', d));
      x.fillStyle = 'rgba(70,50,30,0.55)'; x.beginPath(); x.arc(tx + 4.5, H - 39.5, 1.6, Math.PI, 0); x.fillRect(tx + 2.9, H - 39.5, 3.2, 2.5); x.fill();
      x.fillStyle = side(x, tx + 1, tx + 8, '#d4d8de', '#8a909a'); x.beginPath(); x.ellipse(tx + 4.5, H - 44, 3.5, 3, 0, Math.PI, TAU); x.fill();
      rect(x, tx + 4.2, H - 49, 0.6, 2.4, '#6a6a6a');
    }
    x.fillStyle = 'rgba(70,50,30,0.6)'; x.beginPath(); x.moveTo(19, H); x.lineTo(19, H - 9); x.arc(22, H - 9, 3, Math.PI, 0); x.lineTo(25, H); x.fill();
    x.beginPath(); x.arc(22, H - 19, 2, 0, TAU); x.fill();
  }],
  basilica: [44, 66, (x, W, H) => {
    const w = '#b4b0aa', d = '#6a6660';
    rect(x, 10, H - 34, 24, 34, side(x, 10, 34, w, d));
    poly(x, [10, H - 34, 22, H - 44, 34, H - 34], side(x, 10, 34, '#c4c0b8', d));
    for (const tx of [2, 33]){
      rect(x, tx, H - 50, 9, 50, side(x, tx, tx + 9, w, d));
      poly(x, [tx, H - 50, tx + 4.5, H - 64, tx + 9, H - 50], side(x, tx, tx + 9, '#c8c4bc', d));
      for (let k = 0; k < 3; k++){ x.fillStyle = 'rgba(40,40,50,0.55)'; x.beginPath(); x.moveTo(tx + 3, H - 12 - k * 12); x.lineTo(tx + 3, H - 16 - k * 12); x.lineTo(tx + 4.5, H - 18.5 - k * 12); x.lineTo(tx + 6, H - 16 - k * 12); x.lineTo(tx + 6, H - 12 - k * 12); x.fill(); }
    }
    x.fillStyle = '#4a5a8a'; x.beginPath(); x.arc(22, H - 26, 4, 0, TAU); x.fill();
    x.strokeStyle = '#d8d4cc'; x.lineWidth = 0.35; for (let k = 0; k < 8; k++){ const a = k / 8 * TAU; x.beginPath(); x.moveTo(22, H - 26); x.lineTo(22 + Math.cos(a) * 4, H - 26 + Math.sin(a) * 4); x.stroke(); }
    x.fillStyle = 'rgba(40,40,50,0.6)'; x.beginPath(); x.moveTo(18.5, H); x.lineTo(18.5, H - 9); x.lineTo(22, H - 14); x.lineTo(25.5, H - 9); x.lineTo(25.5, H); x.fill();
  }],
  colpatria: [80, 78, (x, W, H) => {
    x.fillStyle = lg(x, 0, H - 42, 0, H, [[0, '#4f9a4a'], [1, '#2a5a34']]);
    x.beginPath(); x.moveTo(0, H); x.quadraticCurveTo(14, H - 44, 30, H - 40); x.quadraticCurveTo(44, H - 36, 56, H); x.closePath(); x.fill();
    rect(x, 22, H - 46, 10, 6, side(x, 22, 32, '#ffffff', '#b8bcc4'));
    poly(x, [21, H - 46, 27, H - 50, 33, H - 46], '#c8443a');
    rect(x, 26, H - 54, 2.4, 6, '#f4f4f4'); poly(x, [25.6, H - 54, 27.2, H - 57, 28.8, H - 54], '#c8443a');
    rect(x, 60, H - 76, 13, 76, side(x, 60, 73, '#9ab0c4', '#3a4c64'));
    ['#e83a3a', '#f2c418', '#3ab4e8', '#9a4ae8'].forEach((c, i) => rect(x, 60, H - 76 + i * 0.9, 13, 0.6, c));
    windows(x, 61, H - 72, 11, 70, 1.4, 0.7, 0.6, 0.8, 'rgba(220,235,255,0.3)');
  }],
  parquecentral: [40, 88, (x, W, H) => {
    for (const tx of [3, 24]){
      rect(x, tx, H - 80, 13, 80, side(x, tx, tx + 13, '#8a8a92', '#3e3e48'));
      windows(x, tx + 1, H - 78, 11, 76, 0.6, 1.2, 0.6, 0.6, 'rgba(30,30,40,0.6)');
      rect(x, tx + 6.2, H - 87, 0.6, 7, '#555'); x.fillStyle = '#ff3a3a'; x.beginPath(); x.arc(tx + 6.5, H - 87, 0.6, 0, TAU); x.fill();
    }
    rect(x, 16, H - 20, 8, 20, side(x, 16, 24, '#7a7a84', '#40404a'));
  }],
  puente: [130, 34, (x, W, H) => {
    const steel = '#3a8a7a';
    x.strokeStyle = steel; x.lineWidth = 1.2;
    x.beginPath(); x.moveTo(24, H - 12); x.quadraticCurveTo(65, H - 52, 106, H - 12); x.stroke();
    x.lineWidth = 0.4;
    for (let i = 1; i < 14; i++){ const t = i / 14, px = 24 + 82 * t, py = (1 - t) * (1 - t) * (H - 12) + 2 * (1 - t) * t * (H - 52) + t * t * (H - 12); x.beginPath(); x.moveTo(px, py); x.lineTo(px, H - 12); x.stroke(); }
    rect(x, 0, H - 13, 130, 1.8, '#5a6068'); rect(x, 0, H - 13, 130, 0.5, '#9aa0a8');
    for (const px of [10, 24, 106, 120]) rect(x, px - 1, H - 11.2, 2, 11.2, side(x, px - 1, px + 1, '#a8a49c', '#6a6660'));
    for (const px of [40, 54, 66]){ /* coches */ x.fillStyle = ['#e8402a', '#f2c418', '#ffffff'][(px / 13 | 0) % 3]; x.fillRect(px, H - 14.4, 2.4, 1.2); }
  }],
  angel: [26, 72, (x, W, H) => {
    rect(x, 3, H - 8, 20, 8, side(x, 3, 23, '#e8e2d4', '#9a9282'));
    rect(x, 6, H - 14, 14, 6, side(x, 6, 20, '#ece6d8', '#a0988a'));
    rect(x, 11, H - 56, 4, 42, side(x, 11, 15, '#f0eadc', '#a0988a'));
    rect(x, 10, H - 58, 6, 2.2, '#d8d0c0');
    const gold = side(x, 8, 18, '#ffe27a', '#c08a1a');
    poly(x, [12, H - 58, 12.4, H - 64, 13.6, H - 64, 14, H - 58], gold);
    poly(x, [12.6, H - 63, 6, H - 70, 9, H - 64.5, 12.6, H - 61], gold);
    poly(x, [13.4, H - 63, 20, H - 70, 17, H - 64.5, 13.4, H - 61], gold);
    x.fillStyle = gold; x.beginPath(); x.arc(13, H - 65, 1, 0, TAU); x.fill();
    rect(x, 13.6, H - 70, 0.4, 6, '#d8a830');
  }],
  capitolio: [64, 60, (x, W, H) => {
    const w = '#eee8da', d = '#a49c8a';
    rect(x, 0, H - 16, 64, 16, side(x, 0, 64, w, d)); windows(x, 2, H - 13, 60, 10, 1.4, 3, 1.6, 2, 'rgba(80,70,60,0.4)');
    rect(x, 22, H - 22, 20, 6, side(x, 22, 42, w, d)); poly(x, [21, H - 22, 32, H - 27, 43, H - 22], side(x, 21, 43, w, d));
    rect(x, 26, H - 34, 12, 8, side(x, 26, 38, w, d)); windows(x, 26.8, H - 33, 10.4, 6, 0.8, 5, 1, 1, 'rgba(80,70,60,0.45)');
    x.fillStyle = side(x, 26, 38, '#f4eee2', '#9a927e'); x.beginPath(); x.ellipse(32, H - 34, 6.5, 13, 0, Math.PI, TAU); x.fill();
    rect(x, 30.6, H - 52, 2.8, 5, side(x, 30.6, 33.4, w, d));
    x.fillStyle = '#c8a040'; x.beginPath(); x.ellipse(32, H - 52, 1.6, 2.4, 0, Math.PI, TAU); x.fill(); rect(x, 31.8, H - 58, 0.4, 4, '#a08030');
  }],
};

function landmark(kind, U){
  const [w, h, draw] = MARKS[kind];
  const c = canvas(w * U, h * U), x = c.getContext('2d'); x.scale(U, U);
  draw(x, w, h);
  return {col: c, wU: w, hU: h};
}

// cartel de ruta con el logo de Aviacionline (con reflectores para la noche)
function billboard(U, logoImg){
  const w = 50, h = 36, c = canvas(w * U, h * U), x = c.getContext('2d'); x.scale(U, U);
  const lit = canvas(w * U, h * U), l = lit.getContext('2d'); l.scale(U, U);
  const P0 = 5, PH = 19; // panel: y de 5 a 24
  for (const px of [12, 36]){ rect(x, px, P0 + PH, 1.8, h - P0 - PH, side(x, px, px + 1.8, '#8a8e96', '#4a4e56')); }
  rect(x, 8, P0 + PH + 2.4, 34, 0.7, '#5a5e66'); rect(x, 8, P0 + PH + 2.4, 0.4, 2.4, '#5a5e66'); rect(x, 41.6, P0 + PH + 2.4, 0.4, 2.4, '#5a5e66');
  x.fillStyle = '#1a1e28'; x.beginPath(); x.roundRect(0, P0, w, PH + 0.8, 0.9); x.fill();
  const panel = (ctx) => {
    ctx.fillStyle = '#f4f4f4'; ctx.beginPath(); ctx.roundRect(0.8, P0 + 0.8, w - 1.6, PH - 0.8, 0.5); ctx.fill();
    if (logoImg){ const r = Math.min(42 / logoImg.width, 11 / logoImg.height), lw = logoImg.width * r, lh = logoImg.height * r;
      ctx.drawImage(logoImg, (w - lw) / 2, P0 + (PH - lh) / 2 + 0.4, lw, lh); }
    else { ctx.fillStyle = '#333'; ctx.font = '900 6px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AVIACIONLINE', w / 2, P0 + PH / 2); }
  };
  panel(x);
  // reflectores
  for (const lx of [9, 25, 41]){
    x.strokeStyle = '#4a4e56'; x.lineWidth = 0.4; x.beginPath(); x.moveTo(lx, P0); x.lineTo(lx, P0 - 2.6); x.lineTo(lx + 1.6, P0 - 3.4); x.stroke();
    x.fillStyle = '#2a2e36'; x.beginPath(); x.ellipse(lx + 2, P0 - 3.2, 1.3, 0.7, -0.4, 0, TAU); x.fill();
  }
  // versión iluminada: el panel bañado de luz desde los reflectores (se suma de noche)
  panel(l);
  l.globalCompositeOperation = 'source-atop';
  const g = l.createLinearGradient(0, P0, 0, P0 + PH); g.addColorStop(0, 'rgba(255,240,200,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0.25)');
  l.fillStyle = g; l.fillRect(0, P0, w, PH);
  l.globalCompositeOperation = 'source-over';
  for (const lx of [9, 25, 41]){ l.fillStyle = '#fff6d8'; l.beginPath(); l.ellipse(lx + 2, P0 - 3.2, 1.1, 0.55, -0.4, 0, TAU); l.fill(); }
  return {col: c, lit, wU: w, hU: h};
}

// cartel de ruta con una frase (ancho variable: si la frase es larga, el cartel también — es parte del chiste)
function textBoard(U, text, logoImg, font){
  const FS = 6.5, P0 = 5, PH = 19, h = 36;
  const m = canvas(8, 8).getContext('2d'); m.font = FS + 'px ' + font;
  const tw = Math.ceil(m.measureText(text).width);
  let lw = 0, lh = 0; if (logoImg){ const r = Math.min(34 / logoImg.width, 8 / logoImg.height); lw = logoImg.width * r; lh = logoImg.height * r; }
  const w = Math.ceil(6 + tw + (lw ? 7 + lw + 5 : 6));
  const c = canvas(w * U, h * U), x = c.getContext('2d'); x.scale(U, U);
  const lit = canvas(w * U, h * U), l = lit.getContext('2d'); l.scale(U, U);
  // patas: una cada ~26 unidades (los carteles largos tienen muchas)
  const nLegs = Math.max(2, Math.round(w / 26) + 1), legX = i => 4 + (w - 9.8) * i / (nLegs - 1);
  for (let i = 0; i < nLegs; i++){ const px = legX(i); rect(x, px, P0 + PH, 1.8, h - P0 - PH, side(x, px, px + 1.8, '#8a8e96', '#4a4e56')); }
  rect(x, 3, P0 + PH + 2.4, w - 6, 0.7, '#5a5e66');
  x.fillStyle = '#1a1e28'; x.beginPath(); x.roundRect(0, P0, w, PH + 0.8, 0.9); x.fill();
  const panel = (ctx) => {
    ctx.fillStyle = '#f4f4f4'; ctx.beginPath(); ctx.roundRect(0.8, P0 + 0.8, w - 1.6, PH - 0.8, 0.5); ctx.fill();
    ctx.fillStyle = '#1f62d6'; ctx.fillRect(0.8, P0 + PH - 2.2, w - 1.6, 1.4);
    ctx.fillStyle = '#14182a'; ctx.font = FS + 'px ' + font; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.fillText(text, 6, P0 + PH / 2 - 0.4);
    if (logoImg){ const lx = 6 + tw + 7; ctx.fillStyle = '#c8ccd6'; ctx.fillRect(lx - 3.6, P0 + 4, 0.5, PH - 8); ctx.drawImage(logoImg, lx, P0 + (PH - lh) / 2 - 0.6, lw, lh); }
  };
  panel(x);
  const refl = []; for (let rx = 5; rx < w - 6; rx += 16) refl.push(rx);
  for (const lx of refl){
    x.strokeStyle = '#4a4e56'; x.lineWidth = 0.4; x.beginPath(); x.moveTo(lx, P0); x.lineTo(lx, P0 - 2.6); x.lineTo(lx + 1.6, P0 - 3.4); x.stroke();
    x.fillStyle = '#2a2e36'; x.beginPath(); x.ellipse(lx + 2, P0 - 3.2, 1.3, 0.7, -0.4, 0, TAU); x.fill();
  }
  panel(l);
  l.globalCompositeOperation = 'source-atop';
  const g = l.createLinearGradient(0, P0, 0, P0 + PH); g.addColorStop(0, 'rgba(255,240,200,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0.25)');
  l.fillStyle = g; l.fillRect(0, P0, w, PH);
  l.globalCompositeOperation = 'source-over';
  for (const lx of refl){ l.fillStyle = '#fff6d8'; l.beginPath(); l.ellipse(lx + 2, P0 - 3.2, 1.1, 0.55, -0.4, 0, TAU); l.fill(); }
  return {col: c, lit, wU: w, hU: h};
}

// avión visto desde arriba (para el mapa)
function planeTop(px){
  const c = canvas(px, px), x = c.getContext('2d'), s = px / 20; x.scale(s, s); x.translate(10, 10);
  x.fillStyle = 'rgba(0,0,0,0.35)'; x.save(); x.translate(0.8, 1.2); shape(); x.restore();
  x.fillStyle = '#ffffff'; shape();
  x.fillStyle = '#1f62d6'; x.fillRect(-8, -0.5, 2.6, 1); x.beginPath(); x.moveTo(-7.4, 0); x.lineTo(-9.4, -3.4); x.lineTo(-8.4, -3.4); x.lineTo(-6, 0); x.lineTo(-8.4, 3.4); x.lineTo(-9.4, 3.4); x.closePath(); x.fill();
  function shape(){ x.beginPath(); x.ellipse(0, 0, 9, 1.4, 0, 0, TAU); x.fill(); x.beginPath(); x.moveTo(1.8, 0); x.lineTo(-2.6, -8.6); x.lineTo(-4, -8.6); x.lineTo(-2.4, 0); x.lineTo(-4, 8.6); x.lineTo(-2.6, 8.6); x.closePath(); x.fill(); }
  return c;
}

// mapa de Latinoamérica con proyección Mercator
const BOX = {w: -127, e: -33, s: -56.5, n: 51.5};
const merc = lat => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));
function mapProjection(bw, bh){
  const xs = (BOX.e - BOX.w) * Math.PI / 180, ys = merc(BOX.n) - merc(BOX.s);
  const k = Math.min(bw / xs, bh / ys), ox = (bw - xs * k) / 2, oy = (bh - ys * k) / 2;
  return {k, w: bw, h: bh, p: (lon, lat) => [ox + (lon - BOX.w) * Math.PI / 180 * k, oy + (merc(BOX.n) - merc(lat)) * k]};
}
function mapTexture(bw, bh, scale){
  const pr = mapProjection(bw, bh), c = canvas(bw, bh), x = c.getContext('2d'), r = 18 * scale;
  x.save(); x.beginPath(); x.roundRect(0, 0, bw, bh, r); x.clip();
  x.fillStyle = lg(x, 0, 0, 0, bh, [[0, '#123a72'], [1, '#0a2048']]); x.fillRect(0, 0, bw, bh);
  // graticula
  x.strokeStyle = 'rgba(255,255,255,0.07)'; x.lineWidth = 1 * scale;
  for (let lon = -110; lon <= -40; lon += 10){ const [a] = pr.p(lon, 0); x.beginPath(); x.moveTo(a, 0); x.lineTo(a, bh); x.stroke(); }
  for (let lat = -50; lat <= 30; lat += 10){ const [, b] = pr.p(-80, lat); x.beginPath(); x.moveTo(0, b); x.lineTo(bw, b); x.stroke(); }
  const [, eq] = pr.p(-80, 0); x.strokeStyle = 'rgba(242,189,25,0.22)'; x.setLineDash([6 * scale, 6 * scale]); x.beginPath(); x.moveTo(0, eq); x.lineTo(bw, eq); x.stroke(); x.setLineDash([]);
  const drawSet = (lat, fill, stroke, shadow) => {
    for (const poly of global.TORMENTA_MAP){
      if (poly.l !== lat) continue;
      const q = poly.p; x.beginPath();
      for (let i = 0; i < q.length; i += 2){ const [a, b] = pr.p(q[i], q[i + 1]); i ? x.lineTo(a, b) : x.moveTo(a, b); }
      x.closePath();
      if (shadow){ x.save(); x.shadowColor = 'rgba(0,0,20,0.5)'; x.shadowBlur = 10 * scale; x.shadowOffsetY = 3 * scale; x.fillStyle = fill; x.fill(); x.restore(); }
      else { x.fillStyle = fill; x.fill(); }
      x.strokeStyle = stroke; x.lineWidth = 0.8 * scale; x.stroke();
    }
  };
  drawSet(0, '#2c3c62', 'rgba(255,255,255,0.08)', false);
  drawSet(1, lg(x, 0, 0, bw, bh, [[0, '#f4e6c0'], [1, '#dcc48a']]), 'rgba(150,110,50,0.55)', true);
  x.restore();
  x.strokeStyle = 'rgba(242,189,25,0.6)'; x.lineWidth = 2 * scale; x.beginPath(); x.roundRect(1 * scale, 1 * scale, bw - 2 * scale, bh - 2 * scale, r); x.stroke();
  return {col: c, proj: pr};
}

global.TormentaMarks = {landmark, billboard, textBoard, planeTop, mapTexture, mapProjection, KINDS: Object.keys(MARKS)};
})(window);

/* ---------- aeropuerto: torre de control + terminal (con capa de luces nocturnas) ---------- */
(function (global) {
const {canvas, TAU} = global.TormentaArt;
function airport(U){
  const w = 70, h = 44, c = canvas(w * U, h * U), x = c.getContext('2d'), lc = canvas(w * U, h * U), l = lc.getContext('2d');
  x.scale(U, U); l.scale(U, U);
  const grad = (x0, x1, a, b) => { const g = x.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, a); g.addColorStop(0.45, a); g.addColorStop(1, b); return g; };
  // terminal
  x.fillStyle = grad(14, 66, '#e4e6ea', '#9a9ea8'); x.fillRect(14, h - 11, 52, 11);
  x.fillStyle = '#c8ccd4'; x.fillRect(13, h - 12.2, 54, 1.4);
  const gg = x.createLinearGradient(0, h - 9, 0, h - 3); gg.addColorStop(0, '#6a9cc8'); gg.addColorStop(1, '#2a4a6a');
  x.fillStyle = gg; x.fillRect(16, h - 9, 48, 5);
  x.strokeStyle = 'rgba(255,255,255,0.35)'; x.lineWidth = 0.2; for (let xx = 18; xx < 64; xx += 3){ x.beginPath(); x.moveTo(xx, h - 9); x.lineTo(xx, h - 4); x.stroke(); }
  l.fillStyle = 'rgba(255,214,140,0.95)'; for (let xx = 16.4; xx < 63.5; xx += 3) l.fillRect(xx, h - 8.6, 2.4, 4.2);
  // manga
  x.fillStyle = '#b8bcc4'; x.fillRect(54, h - 6, 10, 2); x.fillStyle = '#8a8e96'; x.fillRect(63, h - 6, 1, 6);
  // torre
  x.fillStyle = grad(3, 8, '#eceef2', '#8e929c'); x.beginPath(); x.moveTo(3, h); x.lineTo(3.6, h - 33); x.lineTo(7.4, h - 33); x.lineTo(8, h); x.closePath(); x.fill();
  x.fillStyle = '#d0d4da'; x.fillRect(1, h - 34.4, 9, 1.4);
  const cg = x.createLinearGradient(0, h - 39, 0, h - 34.4); cg.addColorStop(0, '#5ab4a8'); cg.addColorStop(1, '#1e5a58');
  x.fillStyle = cg; x.beginPath(); x.moveTo(0, h - 39.2); x.lineTo(11, h - 39.2); x.lineTo(9.8, h - 34.4); x.lineTo(1.2, h - 34.4); x.closePath(); x.fill();
  x.fillStyle = '#e8eaee'; x.fillRect(-0.2, h - 40.4, 11.4, 1.3);
  x.fillStyle = '#6a6e78'; x.fillRect(5.3, h - 44, 0.4, 3.6);
  l.fillStyle = 'rgba(160,255,230,0.9)'; l.beginPath(); l.moveTo(0.4, h - 39); l.lineTo(10.6, h - 39); l.lineTo(9.6, h - 34.6); l.lineTo(1.4, h - 34.6); l.closePath(); l.fill();
  l.fillStyle = '#ff3a3a'; l.beginPath(); l.arc(5.5, h - 44, 0.6, 0, TAU); l.fill();
  // manga de viento
  x.fillStyle = '#6a6e78'; x.fillRect(68, h - 9, 0.3, 9);
  ['#ff6a1a', '#ffffff', '#ff6a1a'].forEach((col, i) => { x.fillStyle = col; x.beginPath(); x.moveTo(68.3 - i * 1.4, h - 9 + i * 0.15); x.lineTo(66.9 - i * 1.4, h - 9 + i * 0.3); x.lineTo(66.9 - i * 1.4, h - 7.6 - i * 0.3); x.lineTo(68.3 - i * 1.4, h - 7.4 - i * 0.15); x.fill(); });
  return {col: c, lights: lc, wU: w, hU: h};
}
global.TormentaMarks.airport = airport;
})(window);

/* ---------- Isla de Pascua, barco, océano y lluvia ---------- */
(function (global) {
const {canvas, TAU} = global.TormentaArt;
const M = global.TormentaMarks;
function moai(U){
  const w = 70, h = 36, c = canvas(w * U, h * U), x = c.getContext('2d'); x.scale(U, U);
  const g = x.createLinearGradient(0, h - 5, 0, h); g.addColorStop(0, '#8a8478'); g.addColorStop(1, '#5a554c');
  x.fillStyle = g; x.fillRect(0, h - 5, w, 5);                                   // ahu (plataforma)
  const hs = [27, 30, 26, 31, 28];
  hs.forEach((mh, i) => {
    const cx = 9 + i * 13, top = h - 5 - mh;
    const sg = x.createLinearGradient(cx - 4, 0, cx + 4, 0); sg.addColorStop(0, '#7a7266'); sg.addColorStop(0.45, '#6a6258'); sg.addColorStop(1, '#3e3a34');
    x.fillStyle = sg;
    x.beginPath(); x.moveTo(cx - 4.4, h - 5); x.lineTo(cx - 3.8, top + 10); x.lineTo(cx - 3.6, top + 2); x.quadraticCurveTo(cx, top - 1, cx + 3.4, top + 2);
    x.lineTo(cx + 3.6, top + 10); x.lineTo(cx + 4.4, h - 5); x.closePath(); x.fill();
    x.fillStyle = '#2e2a26'; x.fillRect(cx - 3.2, top + 4.2, 6.4, 1.2);                // ceja
    x.beginPath(); x.moveTo(cx + 0.2, top + 5); x.lineTo(cx + 2.8, top + 10.5); x.lineTo(cx + 0.4, top + 10.5); x.closePath(); x.fill(); // nariz
    x.fillRect(cx - 2, top + 12.2, 4.4, 0.7);                                         // boca
    x.fillStyle = '#4a4540'; x.fillRect(cx - 4.4, top + 4, 1, 8); x.fillRect(cx + 3.4, top + 4, 1, 8); // orejas
    if (i % 2 === 1){ x.fillStyle = '#9a4a32'; x.beginPath(); x.ellipse(cx, top - 0.6, 3.6, 2, 0, 0, TAU); x.fill(); } // pukao
  });
  return {col: c, wU: w, hU: h};
}
function ship(U){
  const w = 70, h = 18, c = canvas(w * U, h * U), x = c.getContext('2d'); x.scale(U, U);
  const hg = x.createLinearGradient(0, 8, 0, 18); hg.addColorStop(0, '#2a2e3a'); hg.addColorStop(1, '#14161e');
  x.fillStyle = hg; x.beginPath(); x.moveTo(1, 8); x.lineTo(64, 8); x.lineTo(70, 6.5); x.lineTo(66, 18); x.lineTo(4, 18); x.closePath(); x.fill();
  x.fillStyle = '#b83a32'; x.fillRect(3, 15, 63, 3);
  x.fillStyle = '#e8eaee'; x.fillRect(1, 8, 64, 0.8);
  x.fillStyle = '#dfe2e8'; x.fillRect(4, 2, 10, 6); x.fillRect(6, -0.5, 6, 2.6);
  x.fillStyle = '#2a3446'; for (let i = 0; i < 4; i++) x.fillRect(5 + i * 2.3, 3.4, 1.4, 1.2);
  x.fillStyle = '#5a5e68'; x.fillRect(58, 0, 0.5, 8);
  return {col: c, wU: w, hU: h};
}
function ocean(U, PW, G){
  const Wp = Math.round(PW * U), Hp = Math.ceil(G * U), c = canvas(Wp, Hp), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, Hp); g.addColorStop(0, '#2a5a86'); g.addColorStop(1, '#0a2440');
  x.fillStyle = g; x.fillRect(0, 0, Wp, Hp);
  const r = global.TormentaArt.mulberry(77);
  x.scale(U, U);
  for (let i = 0; i < PW * 1.6; i++){
    const wx = r() * PW, wy = r() * G, len = 2 + r() * 6;
    x.fillStyle = `rgba(${170 + r() * 60},${210 + r() * 40},255,${0.12 + (1 - wy / G) * 0.35})`;
    x.fillRect(wx, wy, len, 0.3);
  }
  x.fillStyle = 'rgba(220,240,255,0.55)'; x.fillRect(0, 0, PW, 0.4);
  return c;
}
function drop(){
  const c = canvas(4, 48), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 48);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,0.95)');
  x.fillStyle = g; x.fillRect(1, 0, 2, 48); return c;
}
const base = M.landmark;
M.landmark = (kind, U) => kind === 'moai' ? moai(U) : base(kind, U);
M.KINDS = M.KINDS.concat(['moai']);
Object.assign(M, {ship, ocean, drop});
})(window);

/* ---------- íconos de Centro y Norteamérica (dibujos propios de monumentos públicos) ---------- */
(function (global) {
const {canvas, TAU} = global.TormentaArt;
const LMk = global.TormentaMarks;
const lg = (x, x0, y0, x1, y1, st) => { const g = x.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, c]) => g.addColorStop(o, c)); return g; };
const side = (x, a, b, l, d) => lg(x, a, 0, b, 0, [[0, l], [0.45, l], [1, d]]);
const poly = (x, p, f) => { x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.closePath(); x.fillStyle = f; x.fill(); };
const R = (x, a, b, w, h, f) => { x.fillStyle = f; x.fillRect(a, b, w, h); };
const C = (x, a, b, r, f) => { x.fillStyle = f; x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); };
const win = (x, x0, y0, w, h, cw, ch, gx, gy, col) => { x.fillStyle = col; for (let yy = y0; yy + ch <= y0 + h; yy += ch + gy) for (let xx = x0; xx + cw <= x0 + w; xx += cw + gx) x.fillRect(xx, yy, cw, ch); };
function palm(x, px, base, h, lean){
  x.strokeStyle = '#7a5a3a'; x.lineWidth = 1.1; x.beginPath(); x.moveTo(px, base); x.quadraticCurveTo(px + lean * 0.3, base - h * 0.6, px + lean, base - h); x.stroke();
  const tx = px + lean, ty = base - h; x.fillStyle = '#2e8a3e';
  for (const a of [-2.6, -2.0, -1.2, -0.5, 0.2]){ x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * 5, ty + Math.sin(a) * 5 - 1, tx + Math.cos(a) * 8, ty + Math.sin(a) * 5 + 3); x.lineTo(tx + Math.cos(a) * 3, ty + 1); x.fill(); }
}
const NEW = {
  miami: [44, 36, (x, W, H) => {
    R(x, 8, H - 26, 26, 26, side(x, 8, 34, '#f6c8d0', '#c4909a'));
    x.fillStyle = '#f6c8d0'; x.beginPath(); x.arc(21, H - 26, 7, Math.PI, 0); x.fill();
    for (const y of [H - 20, H - 13, H - 6]) R(x, 9, y, 24, 1, '#4ad0c8');
    win(x, 11, H - 24, 20, 20, 2, 2, 2.4, 1.6, 'rgba(40,60,90,0.5)');
    palm(x, 4, H, 22, 2); palm(x, 40, H, 26, -3);
  }],
  washington: [24, 84, (x, W, H) => {
    const c = 12; poly(x, [c - 2.6, H - 3, c - 1.7, H - 74, c, H - 80, c + 1.7, H - 74, c + 2.6, H - 3], side(x, c - 2.6, c + 2.6, '#f4f2ec', '#a8a49a'));
    R(x, 0, H - 3, 24, 3, '#c8c2b4');
    for (let i = 0; i < 6; i++){ const fx = 1.5 + i * 4.2; R(x, fx, H - 11, 0.3, 8, '#666'); R(x, fx + 0.3, H - 11, 2, 1.2, i % 2 ? '#c83a3a' : '#2a4a9a'); }
  }],
  libertad: [26, 80, (x, W, H) => {
    poly(x, [3, H, 5, H - 26, 21, H - 26, 23, H], side(x, 3, 23, '#d8ccb0', '#8a7e66'));
    poly(x, [6, H - 26, 7.5, H - 34, 18.5, H - 34, 20, H - 26], side(x, 6, 20, '#ddd2b8', '#928670'));
    const g = side(x, 9, 18, '#7ac8a8', '#3a7a64');
    poly(x, [9, H - 34, 10.5, H - 56, 15.5, H - 56, 17, H - 34], g);
    C(x, 13, H - 59, 2.6, '#7ac8a8');
    x.fillStyle = '#7ac8a8'; for (let i = 0; i < 5; i++){ const a = -Math.PI * (0.15 + i * 0.175); poly(x, [13 + Math.cos(a) * 2.2, H - 60 + Math.sin(a) * 2.2, 13 + Math.cos(a - 0.15) * 5.5, H - 60 + Math.sin(a - 0.15) * 5.5, 13 + Math.cos(a + 0.15) * 2.2, H - 60 + Math.sin(a + 0.15) * 2.2], '#7ac8a8'); }
    poly(x, [15, H - 52, 17.6, H - 72, 19, H - 71.6, 16.8, H - 52], '#6ab898');
    poly(x, [17.2, H - 72, 18.2, H - 76.5, 19.6, H - 72], '#ffd23a');
    poly(x, [8.4, H - 46, 6.8, H - 44, 8, H - 40, 9.6, H - 42], '#5aa888');
  }],
  ottawa: [56, 66, (x, W, H) => {
    R(x, 0, H - 18, 56, 18, side(x, 0, 56, '#d8c8a8', '#9a8a6c')); win(x, 2, H - 15, 52, 12, 1.4, 3, 1.6, 2, 'rgba(60,50,40,0.45)');
    R(x, 23, H - 52, 10, 34, side(x, 23, 33, '#dccca8', '#968466'));
    C(x, 28, H - 44, 2.8, '#f4f0e6'); R(x, 27.8, H - 46, 0.4, 2, '#333');
    poly(x, [22.5, H - 52, 28, H - 66, 33.5, H - 52], side(x, 22.5, 33.5, '#6abca0', '#2e7a64'));
    for (const px of [3, 50]) poly(x, [px, H - 18, px + 1.5, H - 24, px + 3, H - 18], '#5aac90');
  }],
  cntower: [20, 104, (x, W, H) => {
    const c = 10; poly(x, [c - 4, H, c - 1.4, H - 62, c + 1.4, H - 62, c + 4, H], side(x, c - 4, c + 4, '#e4e4e8', '#9a9aa4'));
    x.fillStyle = side(x, c - 5, c + 5, '#d8d8de', '#8a8a94'); x.beginPath(); x.ellipse(c, H - 66, 5.4, 4.4, 0, 0, TAU); x.fill();
    R(x, c - 5, H - 67, 10, 1.2, '#3a4a6a');
    R(x, c - 1.2, H - 84, 2.4, 14, side(x, c - 1.2, c + 1.2, '#e4e4e8', '#9a9aa4')); C(x, c, H - 82, 1.8, '#c8c8d0');
    R(x, c - 0.4, H - 104, 0.8, 20, '#b8b8c0');
  }],
  chicago: [28, 96, (x, W, H) => {
    const d = (a, b, w) => R(x, a, H - b, w, b, side(x, a, a + w, '#4a4e5a', '#1e2028'));
    d(4, 70, 20); d(7, 82, 14); d(10, 88, 8);
    win(x, 5, H - 68, 18, 66, 0.8, 0.6, 0.6, 0.8, 'rgba(200,220,255,0.18)');
    R(x, 11, H - 96, 0.6, 8, '#bbb'); R(x, 16.4, H - 96, 0.6, 8, '#bbb');
  }],
  spaceneedle: [26, 92, (x, W, H) => {
    x.strokeStyle = '#d8dce4'; x.lineWidth = 1.4;
    for (const s of [-1, 1]){ x.beginPath(); x.moveTo(13 + s * 8, H); x.quadraticCurveTo(13 + s * 1, H - 40, 13 + s * 2.4, H - 64); x.stroke(); }
    R(x, 11.6, H - 64, 2.8, 64, '#c8ccd4');
    x.fillStyle = side(x, 1, 25, '#f4f4f6', '#9aa0ac'); x.beginPath(); x.moveTo(1, H - 68); x.lineTo(25, H - 68); x.lineTo(20, H - 62); x.lineTo(6, H - 62); x.closePath(); x.fill();
    x.fillStyle = '#f2a83a'; x.beginPath(); x.ellipse(13, H - 69.5, 10, 2, 0, 0, TAU); x.fill();
    R(x, 12.6, H - 92, 0.8, 22, '#c0c4cc');
  }],
  goldengate: [130, 56, (x, W, H) => {
    const red = '#d8502a';
    for (const tx of [30, 100]){ R(x, tx - 2, H - 56, 4, 56, side(x, tx - 2, tx + 2, '#e8683e', '#a83a1e')); R(x, tx - 2.4, H - 44, 4.8, 1.2, red); R(x, tx - 2.4, H - 30, 4.8, 1.2, red); }
    x.strokeStyle = red; x.lineWidth = 0.7;
    x.beginPath(); x.moveTo(0, H - 30); x.quadraticCurveTo(15, H - 32, 30, H - 54); x.quadraticCurveTo(65, H - 16, 100, H - 54); x.quadraticCurveTo(115, H - 32, 130, H - 30); x.stroke();
    x.lineWidth = 0.25; for (let px = 34; px < 98; px += 4){ const t = (px - 30) / 70, cy = (1 - t) * (1 - t) * (H - 54) + 2 * (1 - t) * t * (H - 16) + t * t * (H - 54); x.beginPath(); x.moveTo(px, cy); x.lineTo(px, H - 18); x.stroke(); }
    R(x, 0, H - 19, 130, 2, '#b8442a');
  }],
  lax: [44, 34, (x, W, H) => {
    x.strokeStyle = '#f4f4f0'; x.lineWidth = 1.6;
    x.beginPath(); x.moveTo(2, H); x.quadraticCurveTo(22, H - 64, 42, H); x.stroke();
    x.strokeStyle = '#d4d4d0'; x.beginPath(); x.moveTo(8, H); x.quadraticCurveTo(22, H - 50, 36, H); x.stroke();
    x.fillStyle = side(x, 10, 34, '#f8f8f4', '#a8acb4'); x.beginPath(); x.ellipse(22, H - 17, 12, 3.2, 0, 0, TAU); x.fill();
    R(x, 11, H - 17, 22, 1, '#3a6ab8'); R(x, 19, H - 14, 6, 14, side(x, 19, 25, '#e8e8e4', '#a0a4ac'));
  }],
  dallas: [20, 76, (x, W, H) => {
    R(x, 8, H - 60, 4, 60, side(x, 8, 12, '#d8d4cc', '#8a867e'));
    x.fillStyle = side(x, 3, 17, '#e8e8ea', '#9a9aa4'); x.beginPath(); x.arc(10, H - 66, 7, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,220,140,0.9)'; for (let a = 0; a < 10; a++) for (let r = 0; r < 3; r++){ const ang = a * 0.63 + r, rr = 2 + r * 2; C(x, 10 + Math.cos(ang) * rr, H - 66 + Math.sin(ang) * rr, 0.35, 'rgba(255,220,140,0.9)'); }
  }],
  silla: [110, 48, (x, W, H) => {
    poly(x, [0, H, 22, H - 30, 30, H - 46, 40, H - 32, 55, H - 24, 70, H - 34, 78, H - 44, 90, H - 26, 110, H], lg(x, 0, H - 46, 0, H, [[0, '#8a7a6a'], [1, '#5a5048']]));
    poly(x, [30, H - 46, 40, H - 32, 34, H - 30, 28, H - 38], 'rgba(255,255,255,0.12)');
  }],
  piramide: [54, 40, (x, W, H) => {
    const st = '#c8b48a', sd = '#8a7656';
    for (let i = 0; i < 6; i++){ const w = 54 - i * 7, h = 5; R(x, (54 - w) / 2, H - (i + 1) * h, w, h, side(x, (54 - w) / 2, (54 + w) / 2, st, sd)); R(x, (54 - w) / 2, H - (i + 1) * h, w, 0.4, '#e0d0a8'); }
    R(x, 22, H - 36, 10, 6, side(x, 22, 32, '#d0bc92', sd)); R(x, 25.5, H - 34, 3, 4, 'rgba(40,30,20,0.6)');
    poly(x, [24, H, 25.6, H - 30, 28.4, H - 30, 30, H], 'rgba(90,70,50,0.35)');
  }],
  guatemala: [80, 60, (x, W, H) => {
    poly(x, [10, H, 38, H - 58, 44, H - 58, 72, H], lg(x, 0, H - 58, 0, H, [[0, '#6a6a7a'], [1, '#3e4a3e']]));
    poly(x, [36, H - 54, 38, H - 58, 44, H - 58, 46, H - 54], '#e8e8ee');
    R(x, 20, H - 20, 40, 20, side(x, 20, 60, '#f2d24a', '#b8922a'));
    x.fillStyle = 'rgba(70,50,30,0.7)'; x.beginPath(); x.moveTo(33, H); x.lineTo(33, H - 9); x.arc(40, H - 9, 7, Math.PI, 0); x.lineTo(47, H); x.fill();
    R(x, 36, H - 27, 8, 7, side(x, 36, 44, '#f2d24a', '#b8922a')); C(x, 40, H - 23.5, 2, '#f8f4e8'); poly(x, [35, H - 27, 40, H - 30, 45, H - 27], '#c84a3a');
  }],
  salvador: [24, 74, (x, W, H) => {
    R(x, 2, H - 6, 20, 6, side(x, 2, 22, '#e8e4dc', '#9a968c'));
    R(x, 9.5, H - 52, 5, 46, side(x, 9.5, 14.5, '#f0ece4', '#a09a90'));
    C(x, 12, H - 56, 4.6, '#4a8ac8'); x.strokeStyle = 'rgba(255,255,255,0.5)'; x.lineWidth = 0.3; x.beginPath(); x.ellipse(12, H - 56, 4.6, 1.4, 0, 0, TAU); x.stroke();
    poly(x, [10.6, H - 60, 11, H - 70, 13, H - 70, 13.4, H - 60], '#f4f0e8'); C(x, 12, H - 71.4, 1.4, '#f4f0e8');
    poly(x, [8.6, H - 67, 15.4, H - 67, 15.4, H - 66, 8.6, H - 66], '#f4f0e8');
  }],
  picacho: [90, 62, (x, W, H) => {
    x.fillStyle = lg(x, 0, H - 40, 0, H, [[0, '#4a8a4a'], [1, '#2a5a32']]); x.beginPath(); x.moveTo(0, H); x.quadraticCurveTo(45, H - 64, 90, H); x.closePath(); x.fill();
    const c = 45, b = H - 33; R(x, c - 1.6, b - 18, 3.2, 18, '#f4f4f0'); C(x, c, b - 20, 1.8, '#f4f4f0');
    poly(x, [c - 10, b - 15.5, c + 10, b - 15.5, c + 10, b - 14, c - 10, b - 14], '#f4f4f0');
    poly(x, [c - 3, b, c - 1.6, b - 8, c + 1.6, b - 8, c + 3, b], '#e4e4e0');
  }],
  arboles: [64, 40, (x, W, H) => {
    const cols = ['#f2c418', '#e83a8a', '#3ab4e8', '#f2c418', '#8ad03a'];
    cols.forEach((c, i) => {
      const tx = 6 + i * 13, h = 26 + (i % 2) * 8; x.strokeStyle = c; x.lineWidth = 0.9;
      x.beginPath(); x.moveTo(tx, H); x.lineTo(tx, H - h); x.stroke();
      for (let k = 0; k < 4; k++){ const yy = H - h + k * 5, r = 4 + k * 1.2; x.beginPath(); x.arc(tx - r, yy, r, -0.4, Math.PI * 0.6); x.stroke(); x.beginPath(); x.arc(tx + r, yy, r, Math.PI * 0.4, Math.PI * 1.4); x.stroke(); }
      for (let k = 0; k < 6; k++) C(x, tx + Math.cos(k) * 6, H - h + 6 + Math.sin(k * 2) * 6, 0.5, '#fff6c8');
    });
  }],
  teatro: [50, 40, (x, W, H) => {
    R(x, 0, H - 22, 50, 22, side(x, 0, 50, '#efe6d2', '#a89c84'));
    for (let i = 0; i < 6; i++) R(x, 14 + i * 4.4, H - 20, 1.8, 18, '#f8f2e4');
    poly(x, [12, H - 22, 25, H - 31, 38, H - 22], side(x, 12, 38, '#efe6d2', '#a89c84'));
    C(x, 25, H - 34, 1.6, '#c8a040'); C(x, 13, H - 25, 1.2, '#c8a040'); C(x, 37, H - 25, 1.2, '#c8a040');
    win(x, 2, H - 18, 10, 14, 2, 3, 1.6, 2.4, 'rgba(70,60,50,0.5)'); win(x, 39, H - 18, 10, 14, 2, 3, 1.6, 2.4, 'rgba(70,60,50,0.5)');
  }],
  kingston: [70, 44, (x, W, H) => {
    poly(x, [0, H - 14, 20, H - 40, 34, H - 30, 50, H - 44, 70, H - 18, 70, H, 0, H], lg(x, 0, H - 44, 0, H, [[0, '#4a6a9a'], [1, '#2e4a5e']]));
    ['#f2c418', '#2ad05a', '#e8503a', '#3ab4e8'].forEach((c, i) => { const hx = 6 + i * 12; R(x, hx, H - 10, 9, 10, c); poly(x, [hx - 1, H - 10, hx + 4.5, H - 14, hx + 10, H - 10], '#8a4a3a'); R(x, hx + 3.5, H - 5, 2, 5, 'rgba(40,30,20,0.6)'); });
    palm(x, 60, H, 20, -2);
  }],
  faro: [100, 30, (x, W, H) => {
    poly(x, [0, H, 10, H - 14, 90, H - 14, 100, H], side(x, 0, 100, '#c8b8a0', '#7a6a58'));
    poly(x, [36, H - 14, 42, H - 24, 58, H - 24, 64, H - 14], side(x, 36, 64, '#d0c0a8', '#84745e'));
    x.fillStyle = 'rgba(255,250,220,0.25)'; for (const [a, b] of [[44, 4], [50, 0], [56, 4]]) poly(x, [a - 1, H - 24, b - 4 + a - 44 + 44, 0, b + 4 + a - 44 + 44, 0, a + 1, H - 24], 'rgba(255,250,220,0.18)');
  }],
  morro: [70, 50, (x, W, H) => {
    poly(x, [0, H, 0, H - 16, 52, H - 16, 64, H], side(x, 0, 64, '#d8c8a8', '#8a7a5e'));
    R(x, 40, H - 26, 8, 10, side(x, 40, 48, '#e0d0b0', '#948466')); x.fillStyle = side(x, 39, 49, '#e8d8b8', '#948466'); x.beginPath(); x.arc(44, H - 26, 4.6, Math.PI, 0); x.fill();
    R(x, 43.4, H - 33, 1.2, 3, '#a89878'); R(x, 42.6, H - 23, 2.8, 4, 'rgba(40,30,20,0.6)');
    R(x, 12, H - 46, 6, 30, side(x, 12, 18, '#f4f2ec', '#a8a49a')); R(x, 11, H - 50, 8, 4, '#3a3e48'); C(x, 15, H - 48, 1.6, '#ffe48a');
  }],
  nassau: [44, 56, (x, W, H) => {
    poly(x, [12, H, 14, H - 44, 22, H - 44, 24, H], side(x, 12, 24, '#f4f2ec', '#a8a49a'));
    for (const y of [H - 36, H - 22, H - 8]) R(x, 12.6, y, 10.8, 5, '#d8302a');
    R(x, 13, H - 50, 10, 6, '#2a2e38'); C(x, 18, H - 47, 2, '#ffe48a'); poly(x, [12, H - 50, 18, H - 56, 24, H - 50], '#d8302a');
    palm(x, 36, H, 24, 3); palm(x, 4, H, 18, -2);
  }],
};
const base = LMk.landmark;
LMk.landmark = (kind, U) => {
  if (!NEW[kind]) return base(kind, U);
  const [w, h, draw] = NEW[kind]; const c = canvas(w * U, h * U), x = c.getContext('2d'); x.scale(U, U); draw(x, w, h);
  return {col: c, wU: w, hU: h};
};
LMk.KINDS = LMk.KINDS.concat(Object.keys(NEW));
})(window);

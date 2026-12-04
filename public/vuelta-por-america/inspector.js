/* ============================================================
   Inspector de la autoridad aeronáutica (personaje original)
   y carpeta de expediente para la interfaz.
   Diseño en un lienzo de 120 × 150; k = escala en píxeles.
   ============================================================ */
(function (global) {
'use strict';
const TAU = Math.PI * 2;
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const SKIN = '#eec39a', SKIN_D = '#c8956a', NAVY = '#1e2e52', NAVY_D = '#121c36', GOLD = '#e8b830';

// libreta abierta: zona de escritura (en coordenadas de diseño)
const PAGE = {x0: 30, x1: 62, y0: 109, lines: 5, gap: 5.4};

function body(k){
  const c = cv(120 * k, 150 * k), x = c.getContext('2d'); x.scale(k, k);
  const g = (x0, y0, x1, y1, a, b) => { const gr = x.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, a); gr.addColorStop(1, b); return gr; };
  // torso con saco de uniforme
  x.fillStyle = g(0, 92, 0, 150, NAVY, NAVY_D);
  x.beginPath(); x.moveTo(14, 150); x.quadraticCurveTo(16, 102, 40, 96); x.lineTo(80, 96); x.quadraticCurveTo(104, 102, 106, 150); x.closePath(); x.fill();
  x.fillStyle = '#f4f4f0'; x.beginPath(); x.moveTo(50, 96); x.lineTo(60, 118); x.lineTo(70, 96); x.closePath(); x.fill();       // camisa
  x.fillStyle = '#7a1e2a'; x.beginPath(); x.moveTo(57, 99); x.lineTo(63, 99); x.lineTo(62.4, 104); x.lineTo(64, 120); x.lineTo(60, 124); x.lineTo(56, 120); x.lineTo(57.6, 104); x.closePath(); x.fill(); // corbata
  x.fillStyle = GOLD; x.beginPath(); x.moveTo(78, 108); x.lineTo(86, 106); x.lineTo(86, 114); x.lineTo(82, 117); x.lineTo(78, 114); x.closePath(); x.fill(); // placa
  x.fillStyle = NAVY_D; x.fillRect(81, 109, 2, 4);
  for (const yy of [112, 124, 136]){ x.fillStyle = GOLD; x.beginPath(); x.arc(66, yy, 1.4, 0, TAU); x.fill(); }
  // cuello y cabeza
  x.fillStyle = SKIN_D; x.fillRect(53, 84, 14, 14);
  x.fillStyle = SKIN; x.beginPath(); x.ellipse(60, 64, 20, 24, 0, 0, TAU); x.fill();
  x.beginPath(); x.ellipse(40, 66, 3.4, 5.4, 0, 0, TAU); x.fill(); x.beginPath(); x.ellipse(80, 66, 3.4, 5.4, 0, 0, TAU); x.fill();
  x.fillStyle = 'rgba(160,80,60,0.18)'; x.beginPath(); x.ellipse(48, 74, 4, 2.4, 0, 0, TAU); x.fill(); x.beginPath(); x.ellipse(72, 74, 4, 2.4, 0, 0, TAU); x.fill();
  // gorra con alas
  x.fillStyle = g(0, 28, 0, 48, '#2a3e6a', NAVY); x.beginPath(); x.moveTo(36, 48); x.quadraticCurveTo(34, 30, 60, 28); x.quadraticCurveTo(86, 30, 84, 48); x.closePath(); x.fill();
  x.fillStyle = '#0c1222'; x.beginPath(); x.moveTo(36, 47); x.quadraticCurveTo(60, 55, 86, 47); x.quadraticCurveTo(60, 51, 36, 47); x.fill();
  x.fillStyle = '#0c1222'; x.beginPath(); x.ellipse(61, 49, 25, 4, 0.05, 0, Math.PI); x.fill();
  x.fillStyle = GOLD; x.fillRect(38, 44, 44, 1.6);
  x.beginPath(); x.arc(60, 37, 2.6, 0, TAU); x.fill();
  for (const s of [-1, 1]){ x.beginPath(); x.moveTo(60 + s * 2, 36); x.quadraticCurveTo(60 + s * 8, 32, 60 + s * 12, 35); x.lineTo(60 + s * 9, 37); x.quadraticCurveTo(60 + s * 6, 36, 60 + s * 2, 38.4); x.fill(); }
  // anteojos, cejas severas, bigote
  x.strokeStyle = '#2a2a30'; x.lineWidth = 1.3;
  x.beginPath(); x.arc(52, 63, 5.4, 0, TAU); x.stroke(); x.beginPath(); x.arc(68, 63, 5.4, 0, TAU); x.stroke();
  x.beginPath(); x.moveTo(57.4, 63); x.lineTo(62.6, 63); x.stroke();
  x.fillStyle = 'rgba(200,230,255,0.25)'; x.beginPath(); x.arc(52, 63, 4.8, 0, TAU); x.fill(); x.beginPath(); x.arc(68, 63, 4.8, 0, TAU); x.fill();
  x.fillStyle = '#2a2a30'; x.beginPath(); x.arc(53, 64.6, 1.3, 0, TAU); x.fill(); x.beginPath(); x.arc(69, 64.6, 1.3, 0, TAU); x.fill();
  x.lineWidth = 2.2; x.strokeStyle = '#6a6a6a';
  x.beginPath(); x.moveTo(46, 55); x.lineTo(57, 57.6); x.stroke(); x.beginPath(); x.moveTo(74, 55); x.lineTo(63, 57.6); x.stroke();
  x.fillStyle = SKIN_D; x.beginPath(); x.moveTo(60, 64); x.lineTo(57.6, 72); x.lineTo(62, 72); x.closePath(); x.fill();
  x.fillStyle = '#8a8a8a'; x.beginPath(); x.moveTo(50, 77); x.quadraticCurveTo(60, 72, 70, 77); x.quadraticCurveTo(66, 80, 60, 78); x.quadraticCurveTo(54, 80, 50, 77); x.fill();
  x.strokeStyle = '#7a3a2e'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(55, 82.4); x.lineTo(65, 82.4); x.stroke();
  // libreta abierta sostenida con la mano izquierda
  x.save(); x.translate(46, 122); x.rotate(-0.06);
  x.fillStyle = '#3a2a1e'; x.fillRect(-26, -18, 52, 36);
  x.fillStyle = '#fbf6e4'; x.fillRect(-24, -16.5, 48, 33);
  x.strokeStyle = 'rgba(80,120,200,0.35)'; x.lineWidth = 0.5;
  for (let i = 0; i < 6; i++){ x.beginPath(); x.moveTo(-22, -11 + i * 5.4); x.lineTo(22, -11 + i * 5.4); x.stroke(); }
  x.strokeStyle = 'rgba(210,60,60,0.5)'; x.beginPath(); x.moveTo(-18, -16); x.lineTo(-18, 16); x.stroke();
  x.fillStyle = '#9aa0aa'; for (let i = 0; i < 8; i++){ x.beginPath(); x.arc(-21 + i * 6, -17.4, 1.3, 0, TAU); x.fill(); }
  x.restore();
  x.fillStyle = SKIN; x.beginPath(); x.ellipse(22, 136, 6.4, 5.4, -0.4, 0, TAU); x.fill();
  x.fillStyle = NAVY; x.fillRect(12, 136, 10, 14);
  return c;
}
// mano derecha con lapicera (la punta queda en el origen del sprite: 8% / 92%)
function hand(k){
  const c = cv(34 * k, 30 * k), x = c.getContext('2d'); x.scale(k, k);
  x.strokeStyle = '#1a1a24'; x.lineWidth = 2; x.lineCap = 'round'; x.beginPath(); x.moveTo(3, 27); x.lineTo(15, 9); x.stroke();
  x.strokeStyle = GOLD; x.lineWidth = 0.8; x.beginPath(); x.moveTo(13.4, 11.4); x.lineTo(15.6, 8); x.stroke();
  x.fillStyle = SKIN; x.beginPath(); x.ellipse(18, 13, 7, 6, -0.5, 0, TAU); x.fill();
  x.fillStyle = SKIN_D; x.beginPath(); x.ellipse(14.6, 15.4, 2.4, 1.6, -0.5, 0, TAU); x.fill();
  x.fillStyle = NAVY; x.beginPath(); x.moveTo(22, 6); x.lineTo(34, 2); x.lineTo(34, 18); x.lineTo(24, 20); x.closePath(); x.fill();
  x.fillStyle = '#f4f4f0'; x.fillRect(22, 7, 2.4, 12);
  return c;
}
// carpeta de expediente para el HUD (llena o vacía)
function folder(px, filled){
  const c = cv(px, px * 0.8), x = c.getContext('2d'), s = px / 20; x.scale(s, s);
  x.fillStyle = filled ? '#d8a840' : 'rgba(255,255,255,0.15)';
  x.strokeStyle = filled ? '#7a5a1a' : 'rgba(255,255,255,0.6)'; x.lineWidth = 1;
  x.beginPath(); x.moveTo(1, 3); x.lineTo(7, 3); x.lineTo(9, 5); x.lineTo(19, 5); x.lineTo(19, 15); x.lineTo(1, 15); x.closePath(); x.fill(); x.stroke();
  if (filled){ x.fillStyle = '#f4e8c8'; x.fillRect(3, 7, 14, 6); x.fillStyle = '#c82a2a'; x.fillRect(4, 8.4, 8, 1.2); x.fillRect(4, 10.6, 11, 1.2); }
  return c;
}
global.TormentaInspector = {body, hand, folder, PAGE};
})(window);

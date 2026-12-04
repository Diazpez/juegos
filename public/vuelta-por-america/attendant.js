// Azafata en 32 bits (grilla de 64×72, sombreado en 4 tonos, contorno automático, escalado sin suavizado)
// frame(p, hyp, k): p = progreso de la máscara (0 colgando, 1 puesta); hyp = hipoxia (0 normal, 1 cara violeta)
(() => {
  const GW = 64, GH = 72;
  const mix = (a, b, t) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    const c = [16, 8, 0].map(sh => Math.round(((pa >> sh) & 255) * (1 - t) + ((pb >> sh) & 255) * t));
    return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); };
  const R = (x, c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
  const E = (x, c, cx, cy, rx, ry) => { x.fillStyle = c; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); x.fill(); };
  const P = (x, c, pts) => { x.fillStyle = c; x.beginPath(); x.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]); x.closePath(); x.fill(); };
  const L = (x, c, pts, w = 1) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]); x.stroke(); };
  const lerp = (a, b, t) => a + (b - a) * t, cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = t => t * t * (3 - 2 * t);

  const draw = (x, p, hyp) => {
    // piel: normal → pálida → violeta
    const SK = ['#f2c6a0', '#ffdcc0', '#dca07c', '#b97c5e'], SV = ['#9a78c8', '#b898e0', '#7a58a8', '#5c3e88'];
    const sk = SK.map((c, i) => mix(c, SV[i], hyp));
    const lip = mix('#c83a4e', '#5a2a80', hyp);
    // tubo de oxígeno que baja del panel
    const mp = ease(cl((p - 0.3) / 0.55, 0, 1));                    // la máscara viaja hacia la cara
    const mx = lerp(48, 32, mp), my = lerp(10, 42, mp);
    // pelo de atrás y rodete
    E(x, '#3a2418', 32, 30, 14, 15); E(x, '#3a2418', 32, 15, 6.5, 6); E(x, '#5a3a28', 30, 13, 3, 2.5); E(x, '#241610', 35, 17, 3, 2);
    // torso: saco azul con solapas, pañuelo rojo e insignia
    P(x, '#1e2c5e', [6, 72, 7, 60, 12, 53, 22, 50, 42, 50, 52, 53, 57, 60, 58, 72]);
    P(x, '#2e4488', [7, 72, 8, 60, 12, 54, 18, 52, 16, 72]); P(x, '#141e44', [58, 72, 57, 60, 52, 54, 47, 52, 49, 72]);
    P(x, '#16224c', [24, 50, 32, 62, 28, 70, 20, 56]); P(x, '#16224c', [40, 50, 32, 62, 36, 70, 44, 56]);
    R(x, '#f4f0e8', 28, 50, 8, 5);
    P(x, '#d0283a', [25, 51, 39, 51, 34, 57, 32, 62, 30, 57]); P(x, '#f04a5a', [26, 51, 31, 51, 30, 55]); P(x, '#a01828', [36, 52, 39, 51, 34, 57]);
    R(x, '#F2BD19', 40, 59, 7, 1); R(x, '#F2BD19', 42, 58, 3, 3); R(x, '#fff3a0', 42, 58, 1, 1);
    for (const by of [63, 68]){ R(x, '#c9a227', 31, by, 2, 2); R(x, '#fff3a0', 31, by, 1, 1); }
    // cuello y cabeza
    R(x, sk[2], 28, 44, 8, 7); R(x, sk[0], 28, 44, 5, 6);
    E(x, sk[0], 32, 34, 11, 13); E(x, sk[2], 38, 37, 5, 9); E(x, sk[0], 35, 35, 6, 10); E(x, sk[1], 27, 30, 3.5, 4);
    E(x, sk[0], 21, 35, 2.2, 3.2); E(x, sk[2], 43, 35, 2.2, 3.2); R(x, '#F2BD19', 20, 38, 2, 2); R(x, '#F2BD19', 43, 38, 2, 2);
    // pelo: flequillo prolijo y costados
    P(x, '#3a2418', [20, 32, 22, 24, 28, 20, 36, 20, 42, 24, 44, 32, 41, 26, 34, 24, 27, 25, 23, 29]);
    R(x, '#3a2418', 20, 28, 3, 9); R(x, '#3a2418', 41, 28, 3, 9); P(x, '#5a3a28', [24, 24, 30, 21, 34, 21, 28, 23]);
    // gorrito con banda dorada
    P(x, '#1e2c5e', [25, 21, 26, 15, 38, 15, 39, 21]); R(x, '#2e4488', 26, 15, 4, 6); R(x, '#F2BD19', 25, 19, 14, 2); R(x, '#fff3a0', 27, 19, 3, 1);
    // ojos (se entrecierran con la hipoxia) y cejas
    const lid = Math.round(hyp * 2);
    for (const ex of [26, 35]){
      R(x, '#ffffff', ex, 32, 4, 3); R(x, '#3a5a8a', ex + 1, 32, 2, 3); R(x, '#101020', ex + 1, 33, 2, 2); R(x, '#ffffff', ex + 1, 32, 1, 1);
      if (lid) R(x, sk[2], ex, 32, 4, lid);
      R(x, '#2a1810', ex - 1, 31, 6, 1);
    }
    R(x, '#2a1810', 25, 29, 5, 1); R(x, '#2a1810', 35, 29, 5, 1);
    R(x, sk[3], 32, 36, 2, 3); R(x, sk[1], 31, 36, 1, 2);
    if (mp < 0.95){ R(x, lip, 29, 41, 7, 2); R(x, mix(lip, '#ffffff', 0.3), 30, 41, 3, 1); }
    E(x, mix('#f4a0a0', '#b080d0', hyp), 25, 39, 2, 1); E(x, mix('#f4a0a0', '#b080d0', hyp), 39, 39, 2, 1);
    // brazo: sube a buscar la máscara y la sostiene contra la cara
    const reach = ease(cl(p / 0.35, 0, 1)), hold = p >= 1 ? 0 : 1;
    const hx = lerp(46, mx + 6, reach), hy = lerp(66, my + 2, reach);
    if (hold){
      L(x, '#1e2c5e', [52, 56, lerp(54, hx + 2, 0.5), lerp(62, hy + 6, 0.5), hx + 1, hy + 3], 5);
      L(x, '#2e4488', [51, 56, lerp(53, hx + 1, 0.5), lerp(61, hy + 5, 0.5)], 2);
    }
    // tubo transparente y máscara amarilla
    L(x, '#a8c4e0', [mx + 3, my - 4, lerp(mx + 6, 50, 0.5), lerp(my - 10, 4, 0.5), 50, 0], 1.5);
    if (mp > 0.85){ L(x, '#e8dcb0', [mx - 7, my - 1, 21, 33], 1); L(x, '#e8dcb0', [mx + 7, my - 1, 43, 33], 1); }   // elástico
    const bag = mp > 0.9 ? 0.6 : 1;
    R(x, '#cfe0f0', mx - 3, my + 5, 6, Math.round(5 * bag + 2)); R(x, '#ffffff', mx - 2, my + 6, 1, 3);           // bolsa reservorio
    E(x, '#d8a810', mx, my, 7, 6); E(x, '#ffd23a', mx - 0.5, my - 0.5, 6, 5); E(x, '#fff08a', mx - 2.5, my - 2.5, 2, 1.5);
    R(x, '#d8a810', mx - 2, my + 1, 4, 1);
    if (hold) { E(x, sk[0], hx, hy, 3.6, 3.2); R(x, sk[2], hx - 2, hy + 1, 5, 1); R(x, sk[1], hx - 2, hy - 2, 2, 1); }
  };
  const render = (p, hyp, k) => {
    const c = document.createElement('canvas'); c.width = GW; c.height = GH; const x = c.getContext('2d');
    draw(x, p, hyp);
    const d = x.getImageData(0, 0, GW, GH), a = d.data;
    for (let i = 3; i < a.length; i += 4) a[i] = a[i] > 110 ? 255 : 0;
    const out = [];
    for (let y = 0; y < GH; y++) for (let xx = 0; xx < GW; xx++){
      const i = y * GW + xx; if (a[i * 4 + 3]) continue;
      if ((xx > 0 && a[(i - 1) * 4 + 3]) || (xx < GW - 1 && a[(i + 1) * 4 + 3]) || (y > 0 && a[(i - GW) * 4 + 3]) || (y < GH - 1 && a[(i + GW) * 4 + 3])) out.push(i);
    }
    for (const i of out){ a[i * 4] = 12; a[i * 4 + 1] = 10; a[i * 4 + 2] = 28; a[i * 4 + 3] = 255; }
    x.putImageData(d, 0, 0);
    const big = document.createElement('canvas'); big.width = GW * k; big.height = GH * k;
    const b = big.getContext('2d'); b.imageSmoothingEnabled = false; b.drawImage(c, 0, 0, GW * k, GH * k);
    return big;
  };
  window.TormentaAttendant = {GW, GH, P_STEPS: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1], H_STEPS: [0, 0.35, 0.7, 1], frame: render};
})();

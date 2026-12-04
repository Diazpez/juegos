// Personajes en 16 bits (grilla de 64×88, sombreado en 3 tonos, contorno automático, escalado sin suavizado)
// A: el inspector · B: la inspectora · D: el auditor (gestoría oculta, con variante sonriente)
(() => {
  const GW = 64, GH = 88, OUT = '#0c0a1c';
  const shape = (x, col, f) => { x.fillStyle = col; x.beginPath(); f(x); x.fill(); };
  const R = (x, c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
  const E = (x, c, cx, cy, rx, ry) => shape(x, c, x => x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2));
  const P = (x, c, pts) => shape(x, c, x => { x.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]); x.closePath(); });
  const pxl = (x, c, list) => { x.fillStyle = c; for (let i = 0; i < list.length; i += 2) x.fillRect(list[i], list[i + 1], 1, 1); };

  // torso genérico con hombros redondeados
  const torso = (x, base, light, shade, top = 54) => {
    P(x, base, [8, 88, 9, top + 8, 14, top + 1, 24, top - 2, 40, top - 2, 50, top + 1, 55, top + 8, 56, 88]);
    P(x, light, [9, 88, 10, top + 8, 14, top + 2, 20, top, 18, 88]);
    P(x, shade, [56, 88, 55, top + 8, 50, top + 2, 46, top + 1, 48, 88]);
  };
  const head = (x, cx, cy, skin, skinL, skinS) => {
    E(x, skin, cx, cy, 11, 13);
    E(x, skinS, cx + 6, cy + 3, 5, 9); E(x, skin, cx + 3, cy + 1, 6, 10);
    E(x, skinL, cx - 5, cy - 4, 3, 4);
    E(x, skin, cx - 11, cy + 1, 2.2, 3.2); E(x, skinS, cx + 11, cy + 1, 2.2, 3.2);  // orejas
    R(x, skinS, cx - 4, cy + 12, 8, 4); R(x, skin, cx - 4, cy + 12, 5, 3);         // cuello
  };
  const notebook = (x, ox, oy) => {
    R(x, '#5a3a22', ox - 1, oy - 1, 30, 20);                       // tapas
    R(x, '#f6f2e6', ox, oy, 28, 18); R(x, '#e4dccb', ox + 14, oy, 2, 18); R(x, '#d8d0bc', ox, oy + 16, 28, 2);
    for (let i = 0; i < 4; i++){ R(x, '#a8c0ec', ox + 1, oy + 4 + i * 3, 12, 1); R(x, '#a8c0ec', ox + 16, oy + 4 + i * 3, 11, 1); }
    R(x, '#e8a0a0', ox + 3, oy, 1, 18);
    for (let i = 0; i < 7; i++){ R(x, '#9aa0b0', ox + 2 + i * 4, oy - 2, 2, 3); R(x, '#e8ecf4', ox + 2 + i * 4, oy - 2, 1, 1); }
  };
  const holdHand = (x, hx, hy, skin, skinS) => { E(x, skin, hx, hy, 3.4, 3); R(x, skinS, hx - 2, hy + 1, 4, 1); };

  const DRAW = {
    A(x){
      torso(x, '#23346e', '#3a52a4', '#172452');
      P(x, '#e8eef8', [26, 52, 38, 52, 32, 66]); P(x, '#c8d0e0', [32, 52, 38, 52, 32, 66]);
      P(x, '#c02a34', [31, 54, 33, 54, 34, 66, 32, 69, 30, 66]); R(x, '#e04a50', 31, 55, 1, 8);
      P(x, '#1a2858', [24, 52, 31, 66, 27, 70, 20, 56]); P(x, '#1a2858', [40, 52, 33, 66, 37, 70, 44, 56]);   // solapas
      R(x, '#F2BD19', 12, 58, 8, 2); R(x, '#F2BD19', 44, 58, 8, 2); R(x, '#a87a08', 12, 60, 8, 1); R(x, '#a87a08', 44, 60, 8, 1);
      pxl(x, '#F2BD19', [42, 63, 43, 62, 44, 62, 45, 63, 46, 62, 47, 62, 48, 63, 45, 64]);                 // alas en el pecho
      head(x, 32, 36, '#f0c49a', '#ffdcb8', '#d49a74');
      R(x, '#9a9aa4', 20, 32, 3, 7); R(x, '#9a9aa4', 41, 32, 3, 7); R(x, '#c4c4cc', 20, 32, 1, 5);
      // anteojos y ojos
      R(x, '#1a1c2a', 23, 33, 8, 6); R(x, '#1a1c2a', 33, 33, 8, 6); R(x, '#1a1c2a', 31, 34, 2, 1);
      R(x, '#cfe6ff', 24, 34, 6, 4); R(x, '#cfe6ff', 34, 34, 6, 4); R(x, '#ffffff', 24, 34, 2, 1); R(x, '#ffffff', 34, 34, 2, 1);
      R(x, '#1a1c2a', 27, 35, 2, 2); R(x, '#1a1c2a', 36, 35, 2, 2);
      P(x, '#6a6a74', [22, 31, 30, 32, 30, 33, 22, 32]); P(x, '#6a6a74', [42, 31, 34, 32, 34, 33, 42, 32]);   // cejas severas
      R(x, '#d49a74', 32, 38, 2, 4); R(x, '#ffdcb8', 31, 38, 1, 3);
      P(x, '#8a8a94', [25, 44, 39, 44, 41, 46, 36, 45, 32, 46, 28, 45, 23, 46]); R(x, '#b4b4bc', 27, 44, 4, 1); // bigote
      R(x, '#a04a40', 29, 47, 6, 1);
      // gorra
      P(x, '#23346e', [17, 18, 47, 18, 45, 27, 19, 27]); P(x, '#3a52a4', [18, 18, 30, 18, 28, 27, 20, 27]); R(x, '#172452', 40, 19, 6, 8);
      R(x, '#0e1430', 19, 26, 26, 3); P(x, '#0e1430', [17, 29, 47, 29, 49, 31, 15, 31]); R(x, '#4a5a90', 20, 29, 10, 1);
      R(x, '#F2BD19', 19, 28, 26, 1);
      pxl(x, '#F2BD19', [28, 21, 29, 20, 30, 20, 31, 21, 32, 21, 33, 20, 34, 20, 35, 21, 31, 22, 32, 22, 31, 23, 32, 23]);
      pxl(x, '#fff0a0', [29, 20, 33, 20]);
      notebook(x, 18, 62); holdHand(x, 18, 79, '#f0c49a', '#d49a74');
    },
    B(x){
      // rodete y pelo detrás
      E(x, '#6a3418', 32, 31, 14, 15); E(x, '#6a3418', 32, 12, 7, 6); E(x, '#8e4a24', 30, 10, 3, 3); E(x, '#4a220e', 35, 14, 3, 2);
      torso(x, '#5e6474', '#7c8294', '#444a58');
      P(x, '#ffffff', [25, 52, 39, 52, 32, 62]); P(x, '#dfe4ee', [32, 52, 39, 52, 32, 62]);
      P(x, '#4e5464', [23, 52, 31, 63, 27, 70, 19, 56]); P(x, '#4e5464', [41, 52, 33, 63, 37, 70, 45, 56]);
      R(x, '#3a7aff', 27, 56, 1, 10); R(x, '#3a7aff', 37, 56, 1, 10);                 // cinta de credencial
      head(x, 32, 36, '#ecb88e', '#ffd4b0', '#c98e68');
      // flequillo y pelo a los costados
      P(x, '#6a3418', [20, 30, 23, 23, 30, 21, 38, 21, 44, 26, 44, 34, 40, 27, 32, 26, 25, 28, 22, 36]);
      R(x, '#6a3418', 19, 30, 4, 14); R(x, '#6a3418', 41, 30, 4, 14); R(x, '#8e4a24', 25, 23, 6, 1); R(x, '#4a220e', 42, 32, 2, 10);
      pxl(x, '#F2BD19', [21, 44, 43, 44]);                                              // aros
      // anteojos rojos
      R(x, '#c82a2a', 23, 33, 8, 6); R(x, '#c82a2a', 33, 33, 8, 6); R(x, '#c82a2a', 31, 34, 2, 1);
      R(x, '#ffffff', 24, 34, 6, 4); R(x, '#ffffff', 34, 34, 6, 4); R(x, '#4a2a1a', 27, 35, 2, 2); R(x, '#4a2a1a', 36, 35, 2, 2);
      R(x, '#1a1c2a', 27, 35, 1, 1); R(x, '#1a1c2a', 36, 35, 1, 1);
      P(x, '#4a220e', [23, 31, 30, 31, 30, 32, 23, 32]); P(x, '#4a220e', [34, 30, 38, 28, 41, 30, 40, 31, 38, 29, 34, 31]); // ceja levantada
      R(x, '#c98e68', 32, 39, 2, 3);
      R(x, '#b83a4a', 28, 45, 8, 2); R(x, '#d85a6a', 29, 45, 3, 1);
      E(x, '#f4a0a0', 25, 42, 2, 1); E(x, '#f4a0a0', 39, 42, 2, 1);
      notebook(x, 18, 62); holdHand(x, 18, 79, '#ecb88e', '#c98e68');
      R(x, '#e8eef8', 44, 64, 7, 9); R(x, '#3a7aff', 44, 64, 7, 2); R(x, '#a8b0c0', 45, 67, 5, 1); R(x, '#a8b0c0', 45, 69, 3, 1); // credencial
    },
    D(x, smile){
      // piloto
      torso(x, '#a88a5e', '#c8a878', '#7a6040', 53);
      P(x, '#8a6e48', [22, 50, 32, 60, 26, 72, 16, 56]); P(x, '#8a6e48', [42, 50, 32, 60, 38, 72, 48, 56]);     // cuello alzado
      P(x, '#c8a878', [22, 50, 26, 54, 20, 60, 17, 56]);
      R(x, '#4a3622', 8, 76, 48, 3); R(x, '#d8b860', 30, 76, 4, 3);                                                // cinturón
      R(x, '#3a3a46', 29, 55, 6, 10);
      head(x, 32, 36, '#dcaa88', '#f4c8a8', '#b88868');
      // sombra del ala sobre los ojos
      P(x, '#5a3a2e', [20, 28, 44, 28, 43, 35, 21, 35]);
      // anteojos: solo brillan
      R(x, '#14141c', 23, 31, 8, 4); R(x, '#14141c', 33, 31, 8, 4); R(x, '#14141c', 31, 32, 2, 1);
      R(x, '#ffffff', 24, 32, 2, 1); R(x, '#ffffff', 34, 32, 2, 1); R(x, '#8a9ab8', 26, 32, 3, 1); R(x, '#8a9ab8', 36, 32, 3, 1);
      R(x, '#b88868', 32, 37, 2, 4);
      pxl(x, '#9a7a62', [24, 44, 26, 45, 37, 45, 39, 44, 28, 47, 35, 47, 31, 48]);                                // barba de tres días
      if (smile){
        P(x, '#5a1a1a', [25, 41, 39, 41, 36, 46, 28, 46]); R(x, '#ffffff', 27, 42, 10, 2); R(x, '#F2BD19', 34, 42, 2, 2);  // sonrisa con diente de oro
        pxl(x, '#b88868', [24, 40, 40, 40]);
        pxl(x, '#fff6a0', [46, 30, 47, 29, 47, 31, 48, 30, 47, 30]);                                               // destello
      } else R(x, '#7a4a3a', 28, 44, 8, 1);
      // sombrero
      P(x, '#2e2e38', [12, 28, 52, 28, 50, 31, 14, 31]); R(x, '#6a6a78', 15, 28, 18, 1);
      P(x, '#4a4a56', [18, 28, 19, 15, 24, 12, 32, 14, 40, 12, 45, 15, 46, 28]); P(x, '#6a6a78', [19, 27, 20, 15, 24, 13, 26, 14, 24, 27]);
      P(x, '#2e2e38', [40, 13, 45, 15, 46, 28, 41, 28]); R(x, '#1a1a22', 19, 23, 27, 4); R(x, '#8a3a3a', 39, 23, 3, 4);
      // carpeta gruesa con sello
      R(x, '#c0a048', 16, 61, 32, 22); R(x, '#d8b860', 16, 61, 32, 19); R(x, '#e8cc7a', 16, 61, 32, 2); R(x, '#a88a38', 46, 61, 2, 22);
      R(x, '#f4f0e4', 18, 80, 28, 2);
      R(x, '#c82a2a', 21, 66, 22, 9); R(x, '#d8b860', 22, 67, 20, 7); R(x, '#c82a2a', 24, 69, 16, 3);
      holdHand(x, 16, 72, '#dcaa88', '#b88868'); holdHand(x, 48, 72, '#dcaa88', '#b88868');
    },
  };
  // área de escritura (grilla) y mano con lapicera
  const PAGE = {x0: 19, x1: 45, y0: 65, lines: 4, gap: 3};
  const render = (draw, k) => {
    const c = document.createElement('canvas'); c.width = GW; c.height = GH; const x = c.getContext('2d');
    draw(x);
    const d = x.getImageData(0, 0, GW, GH), a = d.data, solid = i => a[i * 4 + 3] > 120;
    for (let i = 0; i < GW * GH; i++) a[i * 4 + 3] = solid(i) ? 255 : 0;
    // contorno de 1 píxel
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
  const handSprite = (k, skin, shade) => {
    const c = document.createElement('canvas'); c.width = 12; c.height = 12; const x = c.getContext('2d');
    R(x, '#0c0a1c', 0, 10, 2, 2); R(x, '#F2BD19', 1, 7, 2, 3); R(x, '#F2BD19', 2, 5, 2, 3); R(x, '#a87a08', 2, 8, 1, 2);
    E(x, skin, 7, 5, 4, 3.6); R(x, shade, 4, 7, 6, 1); R(x, '#ffffff', 6, 3, 2, 1);
    R(x, OUT, 3, 9, 1, 1);
    const d = x.getImageData(0, 0, 12, 12); for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 120 ? 255 : 0; x.putImageData(d, 0, 0);
    const big = document.createElement('canvas'); big.width = big.height = 12 * k;
    const b = big.getContext('2d'); b.imageSmoothingEnabled = false; b.drawImage(c, 0, 0, 12 * k, 12 * k);
    return big;
  };
  window.TormentaChars = {
    GW, GH, PAGE,
    sprite: (id, k, smile) => render(x => DRAW[id](x, smile), k),
    hand: (k, id) => id === 'B' ? handSprite(k, '#ecb88e', '#c98e68') : handSprite(k, '#f0c49a', '#d49a74'),
    HAND_TIP: [0.5, 11.5],
  };
})();

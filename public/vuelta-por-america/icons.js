// Íconos de 8 bits para la tienda (16×16, dibujados píxel a píxel y escalados sin suavizado)
(() => {
  const PAL = {k: '#0a0c22', g: '#2ad05a', G: '#0c5a24', d: '#06361a', w: '#ffffff', y: '#F2BD19', Y: '#a87a08', o: '#ff9a20',
    r: '#e8342a', b: '#3a7aff', B: '#1a2a7a', s: '#8a98c8', S: '#4a5276', l: '#bfe9ff'};
  const make = (draw) => {
    const P = []; for (let y = 0; y < 16; y++) P.push(Array(16).fill(null));
    const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 16 && y >= 0 && y < 16) P[y][x] = c; };
    draw(px);
    return P;
  };
  const DIG = {x: ['101', '010', '101', '010', '101'], 2: ['111', '001', '111', '100', '111']};
  const glyph = (px, ch, x0, y0, c) => DIG[ch].forEach((row, j) => [...row].forEach((v, i) => v === '1' && px(x0 + i, y0 + j, c)));
  const ICONS = {
    radar: make(px => {
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++){
        const dx = x - 7.5, dy = y - 7.5, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
        if (r > 7.9) continue;
        if (r > 6.9){ px(x, y, 'k'); continue; }
        let c = 'd';
        const sw = ((a + Math.PI * 0.75) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        if (sw < 0.9) c = sw < 0.25 ? 'g' : 'G';
        if (Math.abs(r - 3.6) < 0.5) c = c === 'd' ? 'G' : c;
        if (Math.abs(dx) < 0.6 || Math.abs(dy) < 0.6) c = c === 'd' ? 'G' : c;
        px(x, y, c);
      }
      px(11, 4, 'y'); px(10, 4, 'o'); px(4, 10, 'r'); px(5, 10, 'r');
    }),
    x2: make(px => {
      // dos relojes superpuestos: horas dobles
      const clock = (cx, cy, R, face, hand) => {
        for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++){
          const r = Math.hypot(x - cx, y - cy);
          if (r <= R) px(x, y, r > R - 1 ? 'k' : face);
        }
        for (let i = 0; i <= Math.round(R * 0.55); i++) px(cx, cy - i, hand);
        for (let i = 0; i <= Math.round(R * 0.45); i++) px(cx + i, cy, hand);
        px(cx, cy - R + 1.6, 'Y'); px(cx + R - 1.6, cy, 'Y'); px(cx, cy + R - 1.6, 'Y'); px(cx - R + 1.6, cy, 'Y');
      };
      clock(5, 5, 4.6, 's', 'k'); clock(10, 10, 5.6, 'y', 'k'); px(8, 6, 'w'); px(7, 7, 'w');
    }),
    autoland: make(px => {
      // pista en perspectiva con luces
      for (let y = 10; y < 16; y++){ const h = (y - 10) * 0.85 + 2.2; const x0 = Math.round(7.5 - h), x1 = Math.round(7.5 + h); for (let x = x0; x <= x1; x++) px(x, y, x === x0 || x === x1 ? 'w' : 'S'); }
      px(7, 11, 'w'); px(8, 11, 'w'); px(7, 14, 'w'); px(8, 14, 'w'); px(7, 15, 'w'); px(8, 15, 'w');
      // avión de frente/lado, en descenso hacia la pista
      const plane = ['....k.....', '...kwk....', 'kkkkwwkkkk', 'kbbwwwwbbk', '.kk.wwkkk.', '....kk....'];
      plane.forEach((row, j) => [...row].forEach((c, i) => c !== '.' && px(3 + i, 2 + j, c)));
      // flecha de senda
      [[13, 1], [13, 2], [13, 3], [13, 4], [11, 4], [12, 5], [13, 5], [14, 5], [15, 4], [13, 6]].forEach(([x, y]) => px(x, y, 'g'));
    }),
    insure: make(px => {
      const rows = [[3, 12], [2, 13], [2, 13], [2, 13], [2, 13], [2, 13], [2, 13], [3, 12], [3, 12], [4, 11], [5, 10], [6, 9], [7, 8]];
      rows.forEach(([a, b], j) => { for (let x = a; x <= b; x++) px(x, 1 + j, x === a || x === b || j === 0 ? 'k' : x < 8 ? 'b' : 'B'); });
      for (let x = 2; x <= 13; x++) px(x, 1, 'k'); px(7, 14, 'k'); px(8, 14, 'k');
      [[4, 7], [5, 8], [6, 9], [7, 8], [8, 7], [9, 6], [10, 5], [11, 4]].forEach(([x, y]) => { px(x, y, 'w'); px(x, y + 1, 'w'); });
      px(4, 3, 'l'); px(4, 4, 'l'); px(5, 3, 'l');
    }),
    god: make(px => {
      // insignia de piloto: estrella sobre las alas (sin aureola)
      [[7, 1], [8, 1], [6, 2], [7, 2], [8, 2], [9, 2], [7, 3], [8, 3], [6, 4], [9, 4]].forEach(([x, y]) => px(x, y, 'y')); px(7, 1, 'w');
      // alas
      const wing = ['.......kk', '.....kkwk', '...kkwwwk', '.kkwwwswk', 'kwwwwswk.', 'kwwswwk..', '.kwwk....', '..kk.....'];
      wing.forEach((row, j) => [...row].forEach((c, i) => { if (c !== '.'){ px(7 - i, 6 + j, c); px(8 + i, 6 + j, c); } }));
      px(7, 7, 'y'); px(8, 7, 'y'); px(7, 8, 'Y'); px(8, 8, 'Y');
    }),
    sound: make(px => {
      // parlante con ondas
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++){ const r = Math.hypot(x - 7.5, y - 7.5); if (r <= 7.9) px(x, y, r > 7 ? 'y' : 'B'); }
      for (let y = 6; y <= 9; y++) for (let x = 3; x <= 4; x++) px(x, y, 'w');
      for (let i = 0; i < 4; i++) for (let y = 6 - i; y <= 9 + i; y++) px(5 + i, y, i < 3 ? 'w' : 's');
      [[10, 6], [10, 7], [10, 8], [10, 9], [12, 4], [12, 5], [13, 6], [13, 7], [13, 8], [13, 9], [12, 10], [12, 11]].forEach(([x, y]) => px(x, y, 'y'));
    }),
    myplane: make(px => {
      // gorra de comandante con alas doradas y anteojos de aviador
      const cap = ['....kkkkkkkk....', '..kkBBBBBBBBkk..', '.kBBBBByyBBBBBk.', '.kBBByyyyyyBBBk.', '.kBBBBByyBBBBBk.', '..kkkkkkkkkkkk..', '.kyyyyyyyyyyyyk.', 'kkkkkkkkkkkkkkkk', '.kSSSSSSSSSSSSk.'];
      cap.forEach((row, j) => [...row].forEach((c, i) => c !== '.' && px(i, 1 + j, c)));
      const gl = ['.kkkkk..kkkkk.', 'kSSSSSkkSSSSSk', 'kSwSSSk.kSwSSk', '.kSSSk...kSSk.', '..kkk.....kk..'];
      gl.forEach((row, j) => [...row].forEach((c, i) => c !== '.' && px(1 + i, 10 + j, c)));
    }),
  };
  const canvas = (key, size) => {
    const P = ICONS[key], c = document.createElement('canvas'); c.width = c.height = size;
    const x = c.getContext('2d'), k = size / 16;
    P.forEach((row, j) => row.forEach((col, i) => { if (col){ x.fillStyle = PAL[col]; x.fillRect(Math.floor(i * k), Math.floor(j * k), Math.ceil(k), Math.ceil(k)); } }));
    return c;
  };
  window.TormentaIcons = {canvas, keys: Object.keys(ICONS)};
})();

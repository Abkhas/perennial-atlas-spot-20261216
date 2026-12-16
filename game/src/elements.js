// Painted element library for THE PERENNIAL ATLAS: 35 landmark and prop
// painters, canvas paths only — no assets, no network. Each painter gets
// the house palette and, on the re-printed plate, the mutation Vane
// applied, so a difference is a real change in the painting: rungs
// vanish, stripes thin, hues turn, crowns shrink, shadows swap sides,
// windmill sails recount, fountain jets multiply, snowman buttons go.

const INK = '#2b2118';

function poly(ctx, pts, fill) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();
}
function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
}
function circ(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();
}
function line(ctx, x1, y1, x2, y2, colour, w = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = colour;
  ctx.lineWidth = w;
  ctx.lineCap = 'round';
  ctx.stroke();
}

// A house-like body shared by chapel, inn, house, market.
function building(ctx, p, m, opts = {}) {
  const wall = m.recolor || opts.wall || '#f7e8c8';
  rect(ctx, -26, -6, 52, 44, wall);
  poly(ctx, [[-32, -6], [0, -34], [32, -6]], opts.roof || p.accent);
  const lit = m.toggle ? '#3a3f4a' : '#ffd76a';
  rect(ctx, -18, 6, 12, 14, lit);
  rect(ctx, 8, 6, 12, 14, lit);
  rect(ctx, -6, 16, 12, 22, m.flip ? '#7a4a2b' : '#5b3a22');
  if (opts.chimney) {
    rect(ctx, 14, -30, 9, 18, '#9a5a44');
    if (!m.toggle) {
      circ(ctx, 20, -38, 6, 'rgba(255,255,255,0.9)');
      circ(ctx, 27, -47, 8, 'rgba(255,255,255,0.75)');
    }
  }
  if (opts.cross) {
    const lean = m.flip ? 5 : -5;
    line(ctx, lean, -52, 0, -34, INK, 3);
    line(ctx, lean - 7, -46, lean + 7, -46, INK, 3);
  }
  if (opts.sign) {
    const sx = m.shift ? 14 : 0;
    line(ctx, 26 + sx, -2, 26 + sx, 20, INK, 3);
    rect(ctx, 18 + sx, -14, 18, 13, m.recolor || '#f2c14e');
    circ(ctx, 27 + sx, -7, 3.5, p.accent);
  }
  if (opts.stripes) {
    const n = m.count || 5;
    for (let i = 0; i < n; i++) {
      rect(ctx, -30 + i * (60 / n), -16, 30 / n, 12, i % 2 ? '#fff6e0' : p.accent);
    }
  }
  if (opts.dovecote) {
    const n = m.count || 4;
    for (let i = 0; i < n; i++) circ(ctx, -18 + i * 12, -22, 3.4, '#3a3f4a');
  }
}

function tree(ctx, p, m, blossom) {
  rect(ctx, -4, 8, 8, 30, '#6b4429');
  const crown = m.recolor || blossom || '#3e9d4a';
  circ(ctx, 0, -16, 24, crown);
  circ(ctx, -18, -2, 16, crown);
  circ(ctx, 18, -2, 16, crown);
  const fruit = m.count || 6;
  for (let i = 0; i < fruit; i++) {
    const a = (i / fruit) * Math.PI * 2 + 0.4;
    circ(ctx, Math.cos(a) * 17, -14 + Math.sin(a) * 15, 3.6, '#e4572e');
  }
}

const PAINTERS = {
  chapel: (c, p, m) => { building(c, p, m, { cross: true, roof: '#31517d', wall: '#f2f4ee' }); },
  inn: (c, p, m) => { building(c, p, m, { chimney: true, sign: true, roof: '#8a4b2a' }); },
  house: (c, p, m) => { building(c, p, m, { chimney: true, dovecote: true }); },
  market: (c, p, m) => { building(c, p, m, { stripes: true, wall: '#fff0cc' }); },
  pagoda: (c, p, m) => {
    rect(c, -16, 2, 32, 36, m.recolor || '#f0e2c4');
    poly(c, [[-28, 4], [0, -14], [28, 4]], p.accent);
    rect(c, -11, -26, 22, 14, '#f0e2c4');
    poly(c, [[-20, -25], [0, -40], [20, -25]], p.accent);
    rect(c, -6, 16, 12, 22, '#5b3a22');
    circ(c, 0, -46, 4, '#f2c14e');
  },
  observatory: (c, p, m) => {
    rect(c, -24, 0, 48, 38, '#e2e6f0');
    c.beginPath(); c.arc(0, 0, 26, Math.PI, 0); c.closePath();
    c.fillStyle = m.recolor || '#46527a'; c.fill();
    c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    const dir = m.flip ? -1 : 1;
    poly(c, [[0, -24], [dir * 34, -40], [dir * 38, -32], [4, -14]], '#f2c14e');
    rect(c, -7, 14, 14, 24, '#3a3f4a');
  },
  telescope: (c, p, m) => {
    const dir = m.flip ? -1 : 1;
    line(c, 0, 6, -16, 38, INK, 4); line(c, 0, 6, 16, 38, INK, 4);
    c.save(); c.translate(0, -4); c.rotate(dir * -0.6);
    rect(c, -8, -9, 52, 15, m.recolor || '#c99a44');
    rect(c, 40, -11, 9, 19, '#7a5a26'); c.restore();
    circ(c, -24, -30, 3, '#ffffff'); circ(c, 20, -38, 2.4, '#ffffff');
  },
  lighthouse: (c, p, m) => {
    const n = m.count || 4;
    for (let i = 0; i < n; i++) {
      const y = 38 - (i + 1) * (76 / n);
      poly(c, [[-13 + i * 1.6, y + 76 / n], [13 - i * 1.6, y + 76 / n],
               [11 - i * 1.6, y], [-11 + i * 1.6, y]],
           i % 2 ? '#fff6e0' : (m.recolor || '#d93b3b'));
    }
    rect(c, -10, -48, 20, 12, m.toggle ? '#3a3f4a' : '#ffd76a');
    poly(c, [[-13, -48], [0, -60], [13, -48]], INK);
    const dir = m.flip ? -1 : 1;
    poly(c, [[dir * 10, -44], [dir * 58, -58], [dir * 58, -28]],
         'rgba(255,215,106,0.5)');
  },
  pine: (c, p, m) => {
    rect(c, -3, 22, 6, 16, '#5b3a22');
    const green = m.recolor || '#2e8b57';
    poly(c, [[-24, 24], [0, -8], [24, 24]], green);
    poly(c, [[-19, 6], [0, -26], [19, 6]], green);
    poly(c, [[-13, -12], [0, -42], [13, -12]], green);
    if (!m.toggle) poly(c, [[-8, -30], [0, -42], [8, -30]], '#ffffff');
  },
  tree: (c, p, m) => tree(c, p, m),
  vine: (c, p, m) => {
    line(c, -34, 34, -34, -20, INK, 3); line(c, 34, 34, 34, -20, INK, 3);
    line(c, -34, -14, 34, -14, INK, 2);
    const arms = m.count || 5;
    for (let i = 0; i < arms; i++) {
      const x = -28 + i * (56 / Math.max(1, arms - 1 || 1));
      circ(c, x, 2 + (i % 2) * 12, 10, m.recolor || '#4a9d3a');
      circ(c, x + 4, 16 + (i % 2) * 10, 4, '#7b2d5b');
      circ(c, x - 3, 22 + (i % 2) * 10, 4, '#7b2d5b');
    }
  },
  boat: (c, p, m) => {
    poly(c, [[-34, 18], [34, 18], [24, 36], [-24, 36]], m.recolor || '#a65a2a');
    line(c, 0, 18, 0, -38, INK, 3);
    const dir = m.flip ? -1 : 1;
    poly(c, [[0, -38], [0, 12], [dir * 26, 12]], '#fff6e0');
    poly(c, [[0, -30], [0, 12], [-dir * 18, 12]], p.accent);
    circ(c, -14, 26, 3.4, '#ffd76a'); circ(c, 4, 26, 3.4, '#ffd76a');
    circ(c, 20, 26, 3.4, '#ffd76a');
  },
  bridge: (c, p, m) => {
    const stones = m.count || 6;
    c.beginPath(); c.arc(0, 34, 38, Math.PI, 0);
    c.strokeStyle = '#b09a7a'; c.lineWidth = 13; c.stroke();
    c.beginPath(); c.arc(0, 34, 38, Math.PI, 0);
    c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    for (let i = 0; i < stones; i++) {
      const a = Math.PI + (i + 0.5) / stones * Math.PI;
      line(c, Math.cos(a) * 31, 34 + Math.sin(a) * 31,
           Math.cos(a) * 45, 34 + Math.sin(a) * 45, INK, 2);
    }
    rect(c, -42, -12, 84, 7, '#8a6a44');
    line(c, -42, -22, 42, -22, INK, 3);
    for (let i = 0; i < 5; i++) line(c, -36 + i * 18, -22, -36 + i * 18, -12, INK, 2.4);
  },
  fairwheel: (c, p, m) => {
    const spokes = m.count || 8;
    line(c, 0, 0, -20, 40, INK, 4); line(c, 0, 0, 20, 40, INK, 4);
    c.beginPath(); c.arc(0, -6, 34, 0, Math.PI * 2);
    c.strokeStyle = p.accent; c.lineWidth = 4; c.stroke();
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * Math.PI * 2;
      line(c, 0, -6, Math.cos(a) * 34, -6 + Math.sin(a) * 34, INK, 2);
      circ(c, Math.cos(a) * 34, -6 + Math.sin(a) * 34, 5,
           i % 2 ? '#f2c14e' : '#e86a92');
    }
    circ(c, 0, -6, 6, '#ffd76a');
  },
  tent: (c, p, m) => {
    const n = m.count || 5;
    for (let i = 0; i < n; i++) {
      const x0 = -36 + i * (72 / n);
      poly(c, [[x0, 38], [0, -34], [x0 + 72 / n, 38]],
           i % 2 ? '#fff6e0' : (m.recolor || p.accent));
    }
    poly(c, [[-9, 38], [0, 8], [9, 38]], '#3a2a1c');
    line(c, 0, -34, 0, -48, INK, 2.4);
    poly(c, [[0, -48], [m.flip ? -16 : 16, -43], [0, -38]], '#f2c14e');
  },
  cart: (c, p, m) => {
    rect(c, -30, -4, 56, 20, m.recolor || '#c07a35');
    circ(c, -18, -12, 10, '#f2c14e'); circ(c, 2, -14, 11, '#f2c14e');
    circ(c, 20, -11, 9, '#f2c14e');
    const spokes = m.count || 6;
    for (const wx of [-18, 18]) {
      circ(c, wx, 26, 13, '#6b4429');
      for (let i = 0; i < spokes; i++) {
        const a = (i / spokes) * Math.PI * 2;
        line(c, wx, 26, wx + Math.cos(a) * 12, 26 + Math.sin(a) * 12, '#e8d9b8', 2);
      }
    }
    line(c, 26, 6, 44, -4, INK, 3);
  },
  ladder: (c, p, m) => {
    c.save(); c.rotate(0.32);
    line(c, -10, -44, -10, 40, '#8a6a44', 4);
    line(c, 10, -44, 10, 40, '#8a6a44', 4);
    const rungs = m.count || 6;
    for (let i = 0; i < rungs; i++) {
      const y = -36 + i * (72 / Math.max(1, rungs - 1 || 1));
      line(c, -10, y, 10, y, '#c07a35', 3.4);
    }
    c.restore();
    circ(c, 26, -30, 15, '#3e9d4a'); circ(c, 34, -16, 11, '#3e9d4a');
  },
  well: (c, p, m) => {
    rect(c, -22, 8, 44, 30, '#b09a7a');
    poly(c, [[-28, -18], [0, -38], [28, -18]], m.recolor || p.accent);
    line(c, -20, 8, -20, -18, INK, 3); line(c, 20, 8, 20, -18, INK, 3);
    const drop = m.shrink ? 2 : 16;
    line(c, 0, -18, 0, drop, INK, 2);
    poly(c, [[-7, drop], [7, drop], [5, drop + 11], [-5, drop + 11]], '#6b7a8a');
  },
  fence: (c, p, m) => {
    const rails = m.count || 5;
    for (let i = 0; i < rails; i++) {
      const x = -36 + i * (72 / Math.max(1, rails - 1 || 1));
      rect(c, x - 3, -16, 6, 52, '#a67a4a');
      poly(c, [[x - 3, -16], [x, -24], [x + 3, -16]], '#a67a4a');
    }
    line(c, -40, -4, 40, -4, '#7a5a3a', 4);
    line(c, -40, 18, 40, 18, '#7a5a3a', 4);
  },
  lamp: (c, p, m) => {
    line(c, 0, 40, 0, -26, INK, 4);
    poly(c, [[-11, -26], [0, -40], [11, -26]], INK);
    rect(c, -9, -26, 18, 20, m.toggle ? '#3a3f4a' : (m.recolor || '#ffd76a'));
    if (!m.toggle) circ(c, 0, -16, 17, 'rgba(255,215,106,0.4)');
    rect(c, -12, 36, 24, 5, INK);
  },
  lantern: (c, p, m) => {
    line(c, -40, -34, 40, -34, INK, 2);
    const n = m.count || 5;
    for (let i = 0; i < n; i++) {
      const x = -32 + i * (64 / Math.max(1, n - 1 || 1));
      line(c, x, -34, x, -24, INK, 1.6);
      circ(c, x, -12, 10, i % 2 ? '#f2c14e' : (m.recolor || '#e4572e'));
      line(c, x - 7, -18, x + 7, -18, INK, 1.4);
      line(c, x - 7, -6, x + 7, -6, INK, 1.4);
    }
    line(c, -40, -34, -40, 38, INK, 3); line(c, 40, -34, 40, 38, INK, 3);
  },
  signpost: (c, p, m) => {
    const sx = m.shift ? 10 : 0;
    line(c, sx, 40, sx, -36, '#7a5a3a', 5);
    const dir = m.flip ? -1 : 1;
    poly(c, [[sx, -36], [sx + dir * 34, -30], [sx, -22]], m.recolor || '#f2c14e');
    poly(c, [[sx, -18], [sx - dir * 28, -12], [sx, -5]], '#fff0cc');
    circ(c, sx, -40, 4, p.accent);
    rect(c, sx - 8, 30, 16, 10, '#b09a7a');
  },
  beehive: (c, p, m) => {
    const boxes = m.count || 4;
    for (let i = 0; i < boxes; i++) {
      rect(c, -20 + i * 2, 30 - (i + 1) * 15, 40 - i * 4, 15,
           i % 2 ? '#f2c14e' : '#ffd76a');
    }
    poly(c, [[-24, 30 - boxes * 15], [0, 16 - boxes * 15], [24, 30 - boxes * 15]], '#8a6a44');
    circ(c, 26, -18, 2.6, INK); circ(c, 32, -6, 2.6, INK); circ(c, -28, -10, 2.6, INK);
  },
  barrel: (c, p, m) => {
    const n = m.count ? Math.min(4, Math.max(2, m.count - 2)) : 3;
    for (let i = 0; i < n; i++) {
      const x = -26 + i * 26;
      rect(c, x - 11, -2, 22, 40, m.recolor || '#a66a35');
      line(c, x - 11, 8, x + 11, 8, INK, 2.4);
      line(c, x - 11, 28, x + 11, 28, INK, 2.4);
    }
    circ(c, 0, -14, 9, '#7b2d5b');
  },
  umbrella: (c, p, m) => {
    c.beginPath(); c.arc(0, -6, 36, Math.PI, 0); c.closePath();
    c.fillStyle = m.recolor || p.accent; c.fill();
    c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    for (let i = 0; i < 4; i++) {
      const a = Math.PI + (i + 0.5) / 4 * Math.PI;
      line(c, 0, -6, Math.cos(a) * 36, -6 + Math.sin(a) * 36, INK, 1.6);
    }
    line(c, 0, -6, 0, 34, INK, 3.4);
    c.beginPath(); c.arc(6, 34, 6, 0, Math.PI); c.strokeStyle = INK; c.stroke();
  },
  dune: (c, p, m) => {
    poly(c, [[-44, 38], [-8, -22], [30, 10], [44, 38]], m.recolor || '#f0c070');
    poly(c, [[-8, -22], [30, 10], [10, 38], [-20, 38]], '#e8b36a');
    line(c, -30, 22, 6, -8, '#c98a3a', 2.4);
    circ(c, 30, -30, 9, '#ffd76a');
  },
  // --- the twelve new painters of this atlas ---
  windmill: (c, p, m) => {
    poly(c, [[-18, 40], [-10, -18], [10, -18], [18, 40]], m.recolor || '#f0e2c4');
    poly(c, [[-14, -18], [0, -32], [14, -18]], p.accent);
    rect(c, -6, 18, 12, 22, '#5b3a22');
    const sails = m.count || 4;
    for (let i = 0; i < sails; i++) {
      const a = (i / sails) * Math.PI * 2 + 0.6;
      const x = Math.cos(a) * 38; const y = -26 + Math.sin(a) * 38;
      line(c, 0, -26, x, y, INK, 3);
      poly(c, [[x, y], [x - Math.sin(a) * 12, y + Math.cos(a) * 12],
               [x * 0.55, -26 + (y + 26) * 0.55]], '#fff6e0');
    }
    circ(c, 0, -26, 5, '#f2c14e');
  },
  fountain: (c, p, m) => {
    c.beginPath(); c.ellipse(0, 30, 36, 10, 0, 0, Math.PI * 2);
    c.fillStyle = '#7ec8e3'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    rect(c, -5, -6, 10, 34, '#b09a7a');
    c.beginPath(); c.ellipse(0, -8, 20, 6, 0, 0, Math.PI * 2);
    c.fillStyle = '#a8dcf0'; c.fill(); c.stroke();
    const jets = m.count || 5;
    for (let i = 0; i < jets; i++) {
      const x = jets === 1 ? 0 : -24 + i * (48 / (jets - 1));
      c.beginPath();
      c.moveTo(0, -14);
      c.quadraticCurveTo(x * 0.5, -44, x, 24);
      c.strokeStyle = m.recolor || '#3a9ad9'; c.lineWidth = 2.6; c.stroke();
      circ(c, x, 24, 2.6, '#7ec8e3');
    }
    circ(c, 0, -18, 5, '#f2c14e');
  },
  clocktower: (c, p, m) => {
    rect(c, -15, -34, 30, 74, m.recolor || '#e8dcc0');
    poly(c, [[-20, -34], [0, -54], [20, -34]], p.accent);
    circ(c, 0, -16, 13, '#fff6e0');
    const dir = m.flip ? -1 : 1;
    line(c, 0, -16, dir * 8, -16, INK, 3);
    line(c, 0, -16, 0, -26, INK, 3);
    rect(c, -6, 16, 12, 24, '#5b3a22');
    rect(c, -8, 2, 16, 10, m.toggle ? '#3a3f4a' : '#ffd76a');
  },
  pier: (c, p, m) => {
    rect(c, -42, 6, 84, 8, '#a67a4a');
    const posts = m.count || 5;
    for (let i = 0; i < posts; i++) {
      const x = posts === 1 ? 0 : -36 + i * (72 / (posts - 1));
      rect(c, x - 3, 12, 6, 28, '#7a5a3a');
    }
    line(c, -42, -8, 42, -8, INK, 2.6);
    for (let i = 0; i < 5; i++) line(c, -36 + i * 18, -8, -36 + i * 18, 6, INK, 2.2);
    circ(c, 34, -18, 7, m.toggle ? '#3a3f4a' : '#ffd76a');
    line(c, 34, -11, 34, 6, INK, 2.6);
    c.beginPath(); c.arc(-24, 34, 12, Math.PI, 0);
    c.strokeStyle = '#3a9ad9'; c.lineWidth = 3; c.stroke();
  },
  kite: (c, p, m) => {
    const dir = m.flip ? -1 : 1;
    poly(c, [[0, -42], [dir * 22, -18], [0, 8], [-dir * 22, -18]], m.recolor || p.accent);
    line(c, 0, -42, 0, 8, INK, 1.8);
    line(c, -22, -18, 22, -18, INK, 1.8);
    const tail = m.shrink ? 3 : 6;
    let x = 0; let y = 8;
    for (let i = 0; i < tail; i++) {
      const nx = x + (i % 2 ? 8 : -8); const ny = y + 7;
      line(c, x, y, nx, ny, INK, 1.8);
      circ(c, nx, ny, 3, i % 2 ? '#f2c14e' : '#e86a92');
      x = nx; y = ny;
    }
  },
  snowman: (c, p, m) => {
    circ(c, 0, 22, 20, '#ffffff');
    circ(c, 0, -4, 14, '#ffffff');
    circ(c, 0, -24, 10, '#ffffff');
    const buttons = m.count || 3;
    for (let i = 0; i < buttons; i++) circ(c, 0, 8 + i * 10, 2.6, INK);
    circ(c, -3.5, -27, 1.8, INK); circ(c, 3.5, -27, 1.8, INK);
    poly(c, [[0, -24], [m.flip ? -13 : 13, -21], [0, -19]], '#e4572e');
    rect(c, -11, -38, 22, 5, m.recolor || INK);
    rect(c, -7, -50, 14, 13, m.recolor || INK);
    line(c, -13, -4, -30, -18, '#7a5a3a', 3);
    line(c, 13, -4, 30, -14, '#7a5a3a', 3);
  },
  scarecrow: (c, p, m) => {
    line(c, 0, 40, 0, -20, '#7a5a3a', 4);
    line(c, -30, -8, 30, -14, '#7a5a3a', 4);
    poly(c, [[-14, 18], [14, 18], [10, -16], [-10, -16]], m.recolor || '#c96a1e');
    circ(c, 0, -26, 10, '#f2d492');
    poly(c, [[-16, -32], [16, -32], [0, -48]], m.recolor || '#e8b84b');
    circ(c, -30, -20, 3, INK); circ(c, 30, -26, 3, INK);
    for (let i = 0; i < 5; i++) line(c, -12 + i * 6, 18, -14 + i * 7, 28, '#e8b84b', 2.2);
  },
  sundial: (c, p, m) => {
    rect(c, -8, 8, 16, 32, '#b09a7a');
    c.beginPath(); c.ellipse(0, 4, 34, 12, 0, 0, Math.PI * 2);
    c.fillStyle = m.recolor || '#f2d492'; c.fill();
    c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    for (let i = 0; i < 7; i++) {
      const a = Math.PI + i * (Math.PI / 6);
      line(c, Math.cos(a) * 24, 4 + Math.sin(a) * 8,
           Math.cos(a) * 32, 4 + Math.sin(a) * 11, INK, 1.8);
    }
    const dir = m.flip ? -1 : 1;
    poly(c, [[0, 4], [dir * 20, -16], [dir * 4, 4]], '#8a6a44');
    circ(c, 26, -30, 8, '#ffd76a');
  },
};

export const ELEMENT_NAMES = Object.keys(PAINTERS);

// Draw one element centred at (x, y). `diff` is null on the true plate;
// on Vane's re-printing it carries the mutation to apply.
export function drawElement(ctx, name, x, y, scale, palette, diff, variantFlip = false) {
  const m = {};
  if (diff) {
    if (diff.mutation === 'flip') m.flip = true;
    if (diff.mutation === 'toggle') m.toggle = true;
    if (diff.mutation === 'count' || diff.mutation === 'pattern') m.count = diff.b;
    if (diff.mutation === 'recolor') {
      m.recolor = { crimson: '#c0392b', ochre: '#d9930d', teal: '#17877b',
        violet: '#7b4ba6', amber: '#e8a013', indigo: '#31517d',
        scarlet: '#e4572e', sage: '#7d9b76' }[diff.b] || '#c0392b';
    }
    if (diff.mutation === 'shrink') { m.shrink = true; scale *= diff.b / 100 + 0.25; }
    if (diff.mutation === 'shift') { m.shift = true; x += diff.b * 4; }
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(variantFlip ? -scale : scale, scale);
  ctx.beginPath();
  ctx.ellipse(m.flip ? -14 : 14, 40, 30, 6, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(43,33,24,0.18)';
  ctx.fill();
  (PAINTERS[name] || PAINTERS.house)(ctx, palette, m);
  ctx.restore();
}

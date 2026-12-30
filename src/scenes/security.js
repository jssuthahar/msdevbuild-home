// SEC-101 Spot and stop cyber attacks: one hand-made stick-figure scene per lesson (id = sec-<lesson slug>).
// Runtime and drawing kit: @msdevbuild/config scenes/stick.js and kit.js. Shown by components/security/SecScene.astro.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, fig, inkFill, rr, ln, circle, text, seg, breathe, pill, tickBadge } = R;
  const { bump, faded, xMark, lock } = window.STICK_KIT;
  const BAD = { ink: '#b3261e', far: '#e9b4b0' }, HELP = { ink: '#2563eb', far: '#bfdbfe' };
  const YEL = '#fde68a', GRN = '#dafbe1', BLU = '#dbeafe', RED = '#fecaca';
  const REST = () => P({ hF: [12, -60], hB: [-4, -52], head: [8, -116] });
  const on = (S, d) => (S.on ? S.u * d : -1);
  /** 0 → 1 between a and b, back to 0 between c and d; 0 while idle. */
  const hold = (T, a, b, c, d) => (T < 0 ? 0 : bump(T, a, b, c, d));
  const who = (g, S, x, sx, col, aim, k = 0) => {
    const rest = breathe(REST(), S.t + x * 0.01);
    const pose = k > 0.001 ? mix(rest, P({ hF: aim, hB: [-4, -52], head: [10, -115], chest: [3, -90] }), k) : rest;
    return fig(g, legs(pose, 0, 0, { arms: false }), x, 0, col ? { sx, ...col } : { sx, wave: S.wave, wt: S.wt });
  };
  const box = (g, x, y, w, h, t, col = '#fff', size = 8.5, tc = C.ink) => { rr(g, x - w / 2, y - h / 2, w, h, 5); inkFill(g, col, 1.4); if (t) text(g, t, x, y + 3, size, tc); };
  const note = (g, x, y, t, col = '#fff', size = 8.5) => box(g, x, y, R.tw(g, t, size) + 16, 22, t, col, size);
  const phone = (g, x, y, col = '#e0f2fe', w = 40, h = 70) => { rr(g, x - w / 2, y - h, w, h, 7); inkFill(g, '#111827', 1.3); rr(g, x - w / 2 + 4, y - h + 7, w - 8, h - 14, 3); inkFill(g, col, 0.8); };
  const table = (g, x, w, h = 42) => { rr(g, x - w / 2, -h, w, h, 3); inkFill(g, C.wood, 1.4); };
  const laptop = (g, x, y, col, w = 76) => { rr(g, x - w / 2, y - 48, w, 46, 4); inkFill(g, '#111827', 1.3); rr(g, x - w / 2 + 4, y - 44, w - 8, 38, 2); inkFill(g, col, 0.8); rr(g, x - w / 2 - 6, y - 3, w + 12, 5, 2); inkFill(g, '#cbd5e1', 1.1); };
  const line = (g, pts, col, w = 1.6) => { for (let i = 1; i < pts.length; i++) ln(g, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], w, col); };
  /** Point at k (0..1) along a polyline. */
  const along = (pts, k) => { const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); let d = k * L.reduce((a, b) => a + b, 0); for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const q = L[i] ? Math.min(1, d / L[i]) : 1; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q]; } d -= L[i]; } return pts[0]; };
  const dot = (g, p, col, r = 6) => { circle(g, p[0], p[1], r); inkFill(g, col, 1.2); };
  const good = (g, x, y, t, a) => faded(g, a, () => pill(g, x, y, t, GRN, C.greenInk, 9));
  const bad = (g, x, y, t, a) => faded(g, a, () => pill(g, x, y, t, RED, C.redInk, 9));
  const waves = (g, x, y, n, a, col) => faded(g, a, () => { for (let i = 1; i <= n; i++) { g.beginPath(); g.arc(x, y, i * 9, -Math.PI * 0.8, -Math.PI * 0.2); g.lineWidth = 1.8; g.strokeStyle = col; g.stroke(); } });

  /* 1. Fishing: story, hurry and request hang on one hook */
  SC['sec-how-cyber-attacks-work'] = {
    dur: 8.4, width: 400,
    label: 'An attacker fishes with a message as bait. It has a story, a hurry and a request. You see the hook, raise your hand and do not bite.',
    draw(g, S) {
      const T = on(S, this.dur), down = hold(T, 0.3, 1.4, 6.6, 7.8), stop = hold(T, 4.4, 4.9, 6.6, 7.2);
      const J = who(g, S, 160, -1, BAD, [30, -84], 1);
      const h = J && J.w && J.w.handF ? J.w.handF : [134, -74];
      ln(g, h[0], h[1], 40, -186, 2.6, C.umber);
      const y = -168 + down * 34;
      ln(g, 40, -186, 40, y, 1.1, C.ink);
      ['a story', 'a hurry', 'a request'].forEach((t, i) => box(g, 40, y + 10 + i * 24, 74, 21, t, [BLU, YEL, RED][i], 9));
      g.beginPath(); g.arc(46, y + 74, 7, 0, Math.PI); g.lineWidth = 2.2; g.strokeStyle = C.ink; g.stroke();
      who(g, S, -120, 1, null, [36, -92], stop);
      good(g, -112, -160, 'I see the hook. Stop.', stop);
    },
  };

  /* 1b. One key for every door, then a key for each door */
  SC['sec-how-accounts-get-hacked'] = {
    dur: 9, width: 400,
    label: 'A thief has one stolen key. It opens your shop, your email and your Facebook, because all three use the same password. Then every door gets its own key, and only the shop opens.',
    draw(g, S) {
      const T = on(S, this.dur), X = [-38, 28, 94], N = ['shop', 'email', 'Facebook'];
      const own = hold(T, 4.2, 4.8, 8.0, 8.7), first = [0, 1, 2].map((i) => hold(T, 1.0 + i * 0.8, 1.3 + i * 0.8, 3.9, 4.3)), again = hold(T, 5.2, 5.5, 8.0, 8.7);
      X.forEach((x, i) => {
        const open = Math.max(first[i], i === 0 ? again : 0);
        rr(g, x - 24, -104, 48, 104, 4); inkFill(g, open > 0.5 ? RED : own > 0.5 ? GRN : '#fff', 1.5);
        circle(g, x, -46, 9); inkFill(g, own > 0.5 ? [YEL, BLU, '#ddd6fe'][i] : YEL, 1.3); text(g, open > 0.5 ? 'open' : 'closed', x, -72, 9, open > 0.5 ? C.redInk : C.ink); text(g, N[i], x, -112, 10, C.ink);
      });
      who(g, S, -132, 1, BAD, [36, -80], T < 0 ? 0 : Math.max(hold(T, 0.3, 0.8, 3.6, 4.2), hold(T, 4.9, 5.2, 7.2, 7.8)));
      const k = T < 0 ? 0 : T < 4.2 ? seg(T, 0.8, 3.0) : seg(T, 5.0, 6.6), show = Math.max(hold(T, 0.5, 0.8, 3.6, 4.0), hold(T, 4.8, 5.0, 7.0, 7.4));
      faded(g, show, () => { const x = -92 + k * 186; circle(g, x, -46, 6); inkFill(g, YEL, 1.5); ln(g, x + 6, -46, x + 20, -46, 2.4, C.ink); ln(g, x + 16, -46, x + 16, -40, 2, C.ink); });
      who(g, S, 158, -1, null, [12, -120], hold(T, 6.8, 7.2, 8.0, 8.6));
      bad(g, 28, -150, 'one password, every door', first[2]); good(g, 40, -150, 'one key opens one door', hold(T, 6.6, 7.0, 8.0, 8.7));
    },
  };

  /* 2. A ghost reads your chats until you log it out */
  SC['sec-whatsapp-linked-device-scam'] = {
    dur: 8.2, width: 400,
    label: 'Your chats are copied to a ghost that sits behind you and reads along. You open the list of linked devices, log it out, and the ghost disappears.',
    draw(g, S) {
      const T = on(S, this.dur), out = hold(T, 4.4, 5.4, 7.2, 8), tap = hold(T, 3.2, 3.8, 5.4, 6);
      rr(g, -28, -172, 112, 148, 8); inkFill(g, '#111827', 1.4); rr(g, -22, -164, 100, 132, 4); inkFill(g, '#f0fdf4', 0.8);
      text(g, 'Linked devices', 28, -148, 9, C.ink);
      box(g, 28, -126, 88, 24, 'my laptop', '#fff', 9); box(g, 28, -96, 88, 24, out > 0.5 ? 'logged out' : 'unknown?', out > 0.5 ? GRN : RED, 9);
      if (T >= 0 && T < 4.2) for (let i = 0; i < 3; i++) { const k = seg(T, 0.4 + i * 1.1, 1.6 + i * 1.1); if (k > 0 && k < 1) note(g, 88 + k * 44, -72 - Math.sin(k * 3.1) * 22, 'chat', BLU, 8); }
      faded(g, 1 - out, () => {
        const y = -14 + Math.sin(S.t * 1.6) * 3 - out * 30;
        g.beginPath(); g.arc(152, y - 72, 23, Math.PI, 0); g.lineTo(175, y - 14); for (let i = 0; i < 4; i++) g.lineTo(175 - (i + 0.5) * 11.5, y - (i % 2 ? 14 : 24)); g.lineTo(129, y - 14); g.closePath(); inkFill(g, '#f8fafc', 1.5);
        circle(g, 144, y - 74, 3); inkFill(g, C.ink, 0); circle(g, 158, y - 74, 3); inkFill(g, C.ink, 0);
      });
      who(g, S, -92, 1, null, [40, -92], tap);
      good(g, 150, -150, 'ghost gone', out);
    },
  };

  /* 3. One code turns the track, and your calls go to him */
  SC['sec-call-forwarding-code-scam'] = {
    dur: 8.6, width: 400,
    label: 'Calls run along a track to your phone. You dial a code for a stranger and the track turns: your calls go to him. A second code turns the track back.',
    draw(g, S) {
      const T = on(S, this.dur), turned = hold(T, 1.4, 2.0, 5.0, 5.6);
      const end = [92, -137 + turned * 77], start = [-150, -137], mid = [-20, -137];
      line(g, [start, mid], '#94a3b8', 5); line(g, [mid, end], turned > 0.5 ? '#dc2626' : '#94a3b8', 5);
      dot(g, mid, YEL, 9);
      text(g, 'your calls', -112, -150, 9, C.ink);
      phone(g, 116, -112, turned > 0.5 ? '#e5e7eb' : GRN, 34, 50); text(g, 'you', 116, -170, 9, C.ink);
      phone(g, 116, -34, turned > 0.5 ? RED : '#e5e7eb', 34, 50); text(g, 'him', 116, -22, 9, C.ink);
      if (T >= 0) [0.1, 2.2, 3.4, 5.9].forEach((t) => { const k = seg(T, t, t + 1.1); if (k > 0 && k < 1) dot(g, along([start, mid, end], k), T > 2 && T < 5 ? '#f87171' : '#4ade80', 7); });
      who(g, S, -60, 1, null, [34, -78], Math.max(hold(T, 0.9, 1.3, 1.8, 2.3), hold(T, 4.5, 4.9, 5.4, 5.9)));
      who(g, S, 172, -1, BAD);
      bad(g, -20, -170, 'you dialled his code', hold(T, 1.4, 1.8, 4.2, 4.6)); good(g, -20, -170, 'forwarding switched off', hold(T, 5.0, 5.4, 7.6, 8.2));
    },
  };

  /* 4. The loud small tower */
  SC['sec-fake-phone-tower-sms'] = {
    dur: 8.2, width: 400,
    label: 'A small fake tower shouts louder than the real one and sends a text that says it is your bank. You do not touch the text. You open your own bank app, and everything is fine.',
    draw(g, S) {
      const T = on(S, this.dur), app = hold(T, 4.2, 4.8, 7.2, 7.9), sent = T < 0 ? 0 : seg(T, 0.8, 2.2);
      const tower = (x, h, col) => { line(g, [[x - 14, 0], [x, -h], [x + 14, 0]], col, 2.2); line(g, [[x - 9, -h * 0.35], [x + 9, -h * 0.35]], col, 1.6); circle(g, x, -h, 4); inkFill(g, col, 1); };
      tower(-172, 120, '#475569'); text(g, 'real', -172, -146, 9, C.ink);
      tower(-104, 74, '#b3261e'); text(g, 'fake', -132, -70, 9, C.redInk);
      waves(g, -104, -78, 3, T < 0 ? 0.35 : hold(T, 0.2, 0.6, 3.6, 4.2) * 0.9 + 0.1, '#dc2626');
      rr(g, 0, -174, 96, 142, 8); inkFill(g, '#111827', 1.4); rr(g, 5, -166, 86, 126, 4); inkFill(g, app > 0.5 ? '#eff6ff' : '#fff', 0.8);
      if (app > 0.5) { text(g, 'my bank app', 48, -148, 9, C.ink); tickBadge(g, 48, -110, app, 14); text(g, 'all fine', 48, -76, 9.5, C.greenInk); }
      else { text(g, 'BANK', 48, -148, 9.5, C.ink); if (sent >= 1) { box(g, 48, -122, 76, 24, 'card blocked!', RED, 8.5); box(g, 48, -94, 76, 22, 'tap here', YEL, 8.5); } }
      if (sent > 0 && sent < 1) note(g, -92 + sent * 80, -100 - Math.sin(sent * 3.1) * 24, 'BANK', RED, 8);
      who(g, S, 152, -1, null, [44, -84], app);
      good(g, 150, -150, 'I open the app', app);
    },
  };

  /* 5. The counter: a good story, then a PIN */
  SC['sec-sim-swap-attack'] = {
    dur: 9, width: 400,
    label: 'At the phone company, a stranger tells a good story and gets your number. The second time your account has a PIN. The clerk asks for it, and the stranger gets nothing.',
    draw(g, S) {
      const T = on(S, this.dur), ph = T < 0 ? -1 : T < 4.4 ? 0 : 1, L = T < 0 ? -1 : T - ph * 4.4;
      const show = hold(L, 0.2, 0.6, 3.7, 4.2), give = ph === 0 ? hold(L, 1.7, 2.6, 3.6, 4.2) : 0, no = ph === 1 ? hold(L, 1.7, 2.1, 3.7, 4.2) : 0;
      who(g, S, 92, -1, HELP);
      table(g, 40, 120, 56); text(g, 'phone company', 40, -24, 9.5, C.umber);
      note(g, 52 - give * 96, -70 - Math.sin(give * 3.1) * 26, 'your number', YEL, 9);
      if (ph === 1) lock(g, 52, -92, hold(L, 0.1, 0.5, 3.8, 4.3) * 1.5, false);
      who(g, S, -92, 1, BAD, [38, -78], give);
      faded(g, show, () => pill(g, -92, -160, '“I lost my phone”', '#fff', C.ink, 9));
      bad(g, 92, -160, 'here you are', ph === 0 ? hold(L, 1.4, 1.8, 3.7, 4.2) : 0); good(g, 92, -160, 'what is the PIN?', no); xMark(g, -40, -112, no * 1.5);
    },
  };

  /* 6. The tap travels */
  SC['sec-tap-your-card-scam'] = {
    dur: 8.4, width: 400,
    label: 'You hold your card on your phone. The tap flies to a thief far away, who takes cash from a machine. When you hang up, nothing travels.',
    draw(g, S) {
      const T = on(S, this.dur), tap = hold(T, 0.3, 0.9, 3.4, 4.0), k = T < 0 ? 0 : seg(T, 1.2, 2.6), cash = hold(T, 2.7, 3.2, 4.2, 4.7), stop = hold(T, 5.0, 5.5, 7.6, 8.2);
      who(g, S, -160, 1, null, [34, -70], tap);
      phone(g, -84, -46, stop > 0.5 ? '#e5e7eb' : '#fecaca', 34, 54); text(g, 'your phone', -84, -30, 8.5, C.ink);
      faded(g, 1 - stop, () => box(g, -112 + tap * 10, -72, 30, 20, 'card', BLU, 8));
      rr(g, 88, -132, 56, 132, 5); inkFill(g, '#64748b', 1.4); rr(g, 95, -122, 42, 30, 3); inkFill(g, '#e0f2fe', 0.9); text(g, 'CASH', 116, -103, 9, C.ink); rr(g, 97, -76, 38, 6, 2); inkFill(g, '#111827', 0);
      if (cash > 0.02) { rr(g, 102, -72, 28, 26 * cash, 2); inkFill(g, '#86efac', 1.1); }
      who(g, S, 40, 1, BAD, [38, -72], hold(T, 2.2, 2.7, 4.0, 4.6));
      if (k > 0 && k < 1) { const p = along([[-76, -106], [-20, -168], [40, -150], [84, -112]], k); waves(g, p[0], p[1], 2, 1, '#dc2626'); dot(g, p, '#f87171', 5); }
      good(g, -96, -150, 'I hang up', stop); bad(g, 116, -152, 'far away', cash);
    },
  };

  /* 7. Tin-can phones: the third string */
  SC['sec-merge-call-scam'] = {
    dur: 8.4, width: 400,
    label: 'A machine reads a code to you over a string. When you tie in a third string for a stranger, he hears the code too. You untie it, and he hears nothing.',
    draw(g, S) {
      const T = on(S, this.dur), tied = T < 0 ? 0 : hold(T, 0.4, 1.0, 5.0, 5.4), leak = T >= 0 && T > 1.4 && T < 5;
      const M = [-128, -82], H = [146, -82];
      rr(g, -186, -130, 56, 130, 6); inkFill(g, '#475569', 1.4); circle(g, -158, -98, 11); inkFill(g, '#cbd5e1', 1.1); text(g, 'machine', -158, -66, 9, '#fff');
      line(g, [M, [-26, -82]], C.umber, 1.8);
      faded(g, tied, () => line(g, [[26, -82], H], '#dc2626', 1.8));
      if (T >= 0) [1.4, 3.0, 5.9].forEach((t) => { const k = seg(T, t, t + 0.9), k2 = seg(T, t + 0.9, t + 1.7); if (k > 0 && k < 1) note(g, -124 + k * 90, -96, '4 7 1', YEL, 8.5); if (leak && k2 > 0 && k2 < 1) note(g, 34 + k2 * 88, -96, '4 7 1', RED, 8.5); });
      who(g, S, 0, -1, null, [30, -82], T < 0 ? 0 : hold(T, 0.2, 0.7, 7.4, 8.1));
      who(g, S, 172, -1, BAD, [30, -84], tied);
      bad(g, 118, -152, 'he hears it too', hold(T, 2.4, 2.8, 4.6, 5.0)); good(g, 90, -152, 'no merge, no code', hold(T, 5.3, 5.8, 7.6, 8.2));
    },
  };

  /* 8. Peel the sticker */
  SC['sec-qr-code-scam'] = {
    dur: 8, width: 400,
    label: 'A parking sign has a QR code. You touch it and feel a sticker. You peel it off, and the real code is underneath.',
    draw(g, S) {
      const T = on(S, this.dur), touch = hold(T, 0.5, 1.1, 4.0, 4.7), peel = T < 0 ? 0 : seg(T, 1.8, 3.4), back = T < 0 ? 0 : seg(T, 7.2, 7.8);
      rr(g, 38, -58, 8, 58, 2); inkFill(g, '#94a3b8', 1.2); rr(g, -14, -182, 112, 126, 6); inkFill(g, BLU, 1.5); text(g, 'P  parking', 42, -166, 10, C.ink);
      const qr = (x, y, col, w) => { rr(g, x - 32, y - 32, 64, 64, 3); inkFill(g, w, 1.3); for (let i = 0; i < 25; i++) if (!(col === C.ink ? [2, 6, 8, 11, 13, 17, 21] : [3, 7, 10, 12, 16, 18, 22]).includes(i)) { rr(g, x - 26 + (i % 5) * 11, y - 26 + Math.floor(i / 5) * 11, 8, 8, 1); inkFill(g, col, 0); } };
      qr(42, -112, C.ink, '#fff');
      const a = T < 0 ? 1 : Math.max(1 - seg(T, 3.0, 3.5), back);
      faded(g, a, () => { const p = back > 0 ? 0 : E.io(peel); g.save(); g.translate(42 - p * 46, -112 + p * 60); g.rotate(-p * 0.7); qr(3, -3, '#b3261e', '#fff7ed'); g.restore(); });
      who(g, S, -62, 1, null, [42, -88], touch);
      bad(g, -112, -160, 'a sticker!', hold(T, 1.1, 1.5, 3.0, 3.5)); good(g, 150, -112, 'the real one', hold(T, 3.8, 4.3, 6.8, 7.4));
    },
  };

  /* 8b. The false inspector, and one friend */
  SC['sec-digital-arrest-scam'] = {
    dur: 9, width: 400,
    label: 'A false inspector on a phone screen orders you to tell nobody and to pay. A friend comes to you, you turn the phone off, and the costume is only a costume.',
    draw(g, S) {
      const T = on(S, this.dur), talk = hold(T, 0.4, 0.9, 3.6, 4.1), off = hold(T, 5.4, 5.9, 8.0, 8.7), k = T < 0 ? 0 : seg(T, 3.2, 4.6) * (1 - seg(T, 8.2, 8.9));
      rr(g, -56, -150, 92, 118, 8); inkFill(g, '#111827', 1.4); rr(g, -50, -142, 80, 102, 4); inkFill(g, off > 0.5 ? '#334155' : '#e0e7ff', 0.8);
      if (off > 0.5) text(g, 'call ended', -10, -88, 9.5, '#fff');
      else { circle(g, -10, -100, 12); inkFill(g, '#fecaca', 1.3); rr(g, -26, -121, 32, 9, 3); inkFill(g, '#1e3a8a', 1.2); rr(g, -30, -84, 40, 32, 5); inkFill(g, '#1e3a8a', 1.3); circle(g, 0, -72, 3.4); inkFill(g, YEL, 1); text(g, '“Inspector”', -10, -44, 8.5, C.ink); }
      line(g, [[-10, -32], [-10, 0]], C.umber, 3); line(g, [[-32, 0], [12, 0]], C.umber, 3);
      who(g, S, -132, 1, null, [38, -92], hold(T, 4.9, 5.4, 6.2, 6.9));
      faded(g, k, () => who(g, S, 168 - k * 64, -1, HELP, [32, -100], hold(T, 4.4, 4.8, 6.6, 7.2)));
      bad(g, -8, -172, 'tell nobody, and pay!', talk); faded(g, hold(T, 4.2, 4.6, 6.0, 6.5), () => pill(g, 112, -156, 'police? on video? never', YEL, C.ink, 9)); good(g, -20, -172, 'I hang up and call them myself', off);
    },
  };

  /* 8c. The coin changes direction */
  SC['sec-job-task-scam'] = {
    dur: 9, width: 400,
    label: 'A friendly recruiter gives you one small coin. Then he asks for a big bag of your money. You keep the bag and close it: a job pays you, you never pay a job.',
    draw(g, S) {
      const T = on(S, this.dur), give = T < 0 ? 0 : seg(T, 0.8, 2.0), ask = hold(T, 2.8, 3.3, 5.0, 5.5), no = hold(T, 5.2, 5.8, 8.0, 8.7);
      table(g, 0, 90, 40); text(g, 'online job', 0, -16, 9.5, C.umber);
      if (T >= 0.8 && T < 8.3) dot(g, [64 - give * 146, -66 - Math.sin(give * 3.1) * 40], '#fde047', 7);
      const pull = ask * 26; rr(g, -92 + pull, -46, 36, 40, 9); inkFill(g, no > 0.5 ? GRN : '#e7d3b1', 1.5); text(g, 'mine', -74 + pull, -22, 9, C.ink);
      who(g, S, -134, 1, null, [38, -70], no); who(g, S, 122, -1, BAD, [40, -80], T < 0 ? 0 : Math.max(hold(T, 0.3, 0.7, 1.6, 2.2), ask));
      faded(g, hold(T, 0.5, 0.9, 2.3, 2.7), () => pill(g, 96, -156, '“Here, 12.00 for you!”', YEL, C.ink, 9));
      bad(g, 92, -156, '“Now deposit 200”', ask); good(g, -84, -156, 'I never pay to work', no);
    },
  };

  /* 8d. The mask */
  SC['sec-investment-love-scam'] = {
    dur: 9, width: 400,
    label: 'Someone behind a smiling mask sends you hearts for weeks and then asks for your savings. You ask to meet, the mask falls, and you keep your money.',
    draw(g, S) {
      const T = on(S, this.dur), ask = hold(T, 3.0, 3.5, 4.6, 5.0), meet = hold(T, 4.8, 5.3, 6.3, 6.8), fall = T < 0 ? 0 : seg(T, 5.6, 6.5) * (1 - seg(T, 8.3, 8.9));
      who(g, S, 112, -1, BAD, [38, -84], T < 0 ? 0 : Math.max(hold(T, 0.2, 0.6, 2.6, 3.0), ask)); who(g, S, -118, 1, null, [36, -92], meet);
      const my = -106 + fall * 88, mx = 100 - fall * 22; circle(g, mx, my, 17); inkFill(g, '#fce7f3', 1.5); circle(g, mx - 6, my - 4, 1.8); inkFill(g, C.ink, 0.5); circle(g, mx + 5, my - 4, 1.8); inkFill(g, C.ink, 0.5); g.beginPath(); g.arc(mx, my + 1, 7, 0.2, Math.PI - 0.2); g.lineWidth = 1.6; g.strokeStyle = C.ink; g.stroke();
      if (T >= 0) [0.3, 1.1, 1.9].forEach((t) => { const k = seg(T, t, t + 1.1); if (k > 0 && k < 1) text(g, '♥', 74 - k * 164, -96 - Math.sin(k * 3.1) * 36, 18, '#db2777'); });
      bad(g, 92, -168, '“Invest with my uncle”', ask); faded(g, meet, () => pill(g, -100, -156, 'Let us meet first', YEL, C.ink, 9)); good(g, -30, -168, 'never met, never pay', hold(T, 6.5, 7.0, 8.2, 8.8));
    },
  };

  /* 8e. The voice machine */
  SC['sec-ai-voice-video-scam'] = {
    dur: 9, width: 400,
    label: 'A machine speaks with the voice of your child and asks for money. You hang up and call the saved number. Your real child answers from the bus stop.',
    draw(g, S) {
      const T = on(S, this.dur), lie = hold(T, 0.6, 1.1, 3.4, 3.9), call = hold(T, 4.2, 4.7, 7.8, 8.4), ans = hold(T, 5.4, 5.9, 8.0, 8.7);
      rr(g, -182, -78, 70, 78, 6); inkFill(g, '#cbd5e1', 1.5); circle(g, -147, -50, 15); inkFill(g, lie > 0.5 ? RED : '#f1f5f9', 1.4); circle(g, -147, -50, 5); inkFill(g, C.ink, 1); text(g, 'AI voice', -147, -16, 9, C.ink);
      waves(g, -147, -74, 3, lie, '#dc2626');
      who(g, S, -20, T >= 0 && T > 4 && T < 8.4 ? 1 : -1, null, [15, -98], Math.max(lie * 0.9, call));
      const st = 176; line(g, [[st, 0], [st, -120]], '#64748b', 2.6); box(g, st, -128, 34, 20, 'BUS', BLU, 9);
      who(g, S, 122, -1, HELP, [15, -98], ans); if (T >= 0) line(g, [[6, -108], [104, -108]], call > 0.5 ? '#16a34a' : 'rgba(0,0,0,0)', 1.8);
      bad(g, -112, -160, '“Mum, I need money!”', lie); faded(g, call * (1 - ans), () => pill(g, -10, -160, 'I call the saved number', YEL, C.ink, 9)); good(g, 86, -160, '“Hi Mum, all fine”', ans);
    },
  };

  /* 8f. The heavy secret */
  SC['sec-loan-app-photo-blackmail'] = {
    dur: 9, width: 400,
    label: 'A heavy block with the word secret presses on you while a blackmailer demands money. A friend comes and carries it with you. The block becomes small, and the blackmailer goes away.',
    draw(g, S) {
      const T = on(S, this.dur), press = hold(T, 0.4, 0.9, 3.4, 4.0), k = T < 0 ? 0 : seg(T, 3.4, 4.8) * (1 - seg(T, 8.4, 9)), small = T < 0 ? 0 : seg(T, 4.8, 6.0) * (1 - seg(T, 8.4, 9));
      const w = 92 - small * 48, h = 46 - small * 22, y = -150 + press * 5; box(g, -20, y - (46 - h) / 2 + small * 8, w, h, small > 0.6 ? '' : 'my secret', small > 0.6 ? GRN : '#d6d3d1', 10);
      who(g, S, -40, 1, null, [22, -122], 1); faded(g, k, () => who(g, S, -160 + k * 148 + 26, -1, HELP, [22, -122], small));
      const away = small; faded(g, 1 - away, () => who(g, S, 140 + away * 40, -1, BAD, [40, -86], press));
      bad(g, 126, -160, '“Pay, or all see it!”', press); good(g, 112, -150, 'told a friend. Not paying.', hold(T, 5.8, 6.3, 8.1, 8.7));
    },
  };

  /* 8g. Pull the plug */
  SC['sec-browser-hijack'] = {
    dur: 9, width: 400,
    label: 'A computer screen fills with false virus warnings. You close one and two more appear. Then you pull the plug with the name Allow, and the screen is clean.',
    draw(g, S) {
      const T = on(S, this.dur), pull = T < 0 ? 0 : seg(T, 5.0, 6.0) * (1 - seg(T, 8.4, 9)), n = T < 0 ? 2 : pull > 0.6 ? 0 : Math.min(7, 1 + Math.floor(Math.max(0, T - 0.3) * 1.7));
      rr(g, -40, -166, 160, 112, 7); inkFill(g, '#111827', 1.5); rr(g, -33, -159, 146, 98, 3); inkFill(g, pull > 0.6 ? '#ecfdf5' : '#f8fafc', 0.8); line(g, [[40, -54], [40, -30]], '#475569', 6); table(g, 40, 150, 30);
      if (pull > 0.6) { tickBadge(g, 40, -116, 1, 16); text(g, 'my start page', 40, -80, 9.5, C.greenInk); }
      for (let i = 0; i < n; i++) box(g, -2 + ((i * 47) % 88), -144 + ((i * 29) % 70), 52, 18, i % 2 ? 'virus!' : 'clean now', i % 2 ? RED : YEL, 8);
      const px = -58 - pull * 30; line(g, [[-40, -84], [px + 12, -84]], pull > 0.5 ? 'rgba(0,0,0,0)' : '#475569', 3); box(g, px, -84, 38, 18, 'Allow', pull > 0.5 ? '#e5e7eb' : YEL, 9);
      who(g, S, -130, 1, null, [40 - pull * 8, -84], T < 0 ? 0 : Math.max(hold(T, 1.4, 1.8, 2.4, 2.8), hold(T, 4.3, 4.9, 8.0, 8.6)));
      bad(g, -122, -152, 'close one, two more come', hold(T, 1.6, 2.1, 4.2, 4.7)); good(g, -122, -152, 'I removed the cause', hold(T, 6.0, 6.5, 8.1, 8.7));
    },
  };

  /* 9. A real check stays in the page */
  SC['sec-fake-captcha-attack'] = {
    dur: 8.4, width: 400,
    label: 'A web page asks you to paste something into your computer. You drop it into the bin instead. A real check only asks you to click pictures.',
    draw(g, S) {
      const T = on(S, this.dur), k = T < 0 ? 0 : seg(T, 1.6, 2.9), ok = hold(T, 4.2, 4.8, 7.4, 8.1);
      rr(g, -4, -178, 176, 124, 6); inkFill(g, '#fff', 1.5); rr(g, -4, -178, 176, 18, 5); inkFill(g, '#e2e8f0', 1.2); text(g, 'web page', 84, -165, 9, C.ink);
      if (ok > 0.5) { text(g, 'choose the buses', 84, -142, 9, C.ink); [0, 1, 2, 3].forEach((i) => box(g, 30 + i * 36, -102, 30, 42, i % 2 ? 'bus' : 'tree', i % 2 ? GRN : '#f1f5f9', 9)); }
      else { box(g, 84, -138, 150, 24, 'I am not a robot', '#f8fafc', 9.5); text(g, 'now paste and press Enter', 84, -106, 9, C.redInk); if (k === 0) box(g, 84, -80, 70, 22, 'paste me', RED, 9); }
      rr(g, -168, -44, 44, 44, 4); inkFill(g, '#94a3b8', 1.4); text(g, 'bin', -146, -18, 9.5, '#fff');
      if (k > 0 && k < 1) { const p = along([[84, -80], [-20, -178], [-120, -160], [-146, -48]], k); box(g, p[0], p[1], 70 - k * 34, 22 - k * 8, k < 0.6 ? 'paste me' : '', RED, 9); }
      who(g, S, -66, 1, null, [38, -88], hold(T, 0.8, 1.4, 2.0, 2.7));
      good(g, -100, -176, 'only clicks, never paste', ok);
    },
  };

  /* 10. The eye in your browser */
  SC['sec-fake-ai-extension'] = {
    dur: 8.2, width: 400,
    label: 'A free AI helper sits in your browser with a big open eye. It copies your mail, your bank page and your work. You remove it, and the eye closes.',
    draw(g, S) {
      const T = on(S, this.dur), gone = hold(T, 4.6, 5.3, 7.2, 7.9);
      rr(g, -60, -182, 176, 130, 6); inkFill(g, '#fff', 1.5); rr(g, -60, -182, 176, 20, 5); inkFill(g, '#e2e8f0', 1.2); text(g, 'your browser', 10, -168, 9, C.ink);
      ['mail', 'bank', 'work'].forEach((t, i) => box(g, -28 + i * 46, -84, 40, 36, t, [BLU, GRN, YEL][i], 9.5));
      faded(g, 1 - gone, () => {
        g.beginPath(); g.ellipse(28, -132, 32, 15, 0, 0, Math.PI * 2); inkFill(g, '#fff', 1.6);
        const look = T < 0 ? Math.sin(S.t) * 12 : Math.max(-14, Math.min(14, -14 + seg(T, 0.6, 3.6) * 28));
        circle(g, 28 + look, -132, 8); inkFill(g, '#7c3aed', 1.2); text(g, 'free AI helper', 28, -108, 8.5, C.muted);
      });
      if (T >= 0 && T < 4.6) [0.6, 1.8, 3.0].forEach((t, i) => { const k = seg(T, t, t + 1.3); if (k > 0 && k < 1) note(g, 108 + k * 50, -96 - Math.sin(k * 3.1) * 40 + k * 46, ['mail', 'bank', 'work'][i], [BLU, GRN, YEL][i], 8.5); });
      rr(g, 146, -46, 42, 46, 4); inkFill(g, '#fecaca', 1.4); text(g, 'his', 167, -26, 9, C.redInk); text(g, 'copy', 167, -13, 9, C.redInk);
      who(g, S, -128, 1, null, [42, -92], hold(T, 4.0, 4.5, 5.4, 6.0));
      good(g, 28, -132, 'removed', gone);
    },
  };

  /* 11. Your code opens his door */
  SC['sec-device-code-phishing'] = {
    dur: 8.6, width: 400,
    label: 'You type a code that somebody sent you on a real login page. The login does not open on your side. It opens on his computer.',
    draw(g, S) {
      const T = on(S, this.dur), ty = hold(T, 0.6, 1.1, 2.0, 2.6), k = T < 0 ? 0 : seg(T, 2.0, 3.4), open = hold(T, 3.4, 3.8, 5.0, 5.5), ask = hold(T, 5.5, 6.0, 7.8, 8.4);
      table(g, -66, 104); laptop(g, -66, -42, ask > 0.5 ? '#f1f5f9' : '#fff'); text(g, 'real page', -66, -76, 8.5, C.ink); if (ask > 0.5) text(g, 'closed', -66, -60, 9, C.greenInk); else box(g, -66, -60, 52, 15, 'K7Q2', YEL, 9);
      table(g, 88, 100); laptop(g, 88, -42, open > 0.5 ? RED : '#e5e7eb'); text(g, open > 0.5 ? 'signed in' : 'waiting…', 88, -64, 9, C.ink);
      line(g, [[-26, -30], [36, -30]], '#94a3b8', 2.4); if (k > 0 && k < 1) dot(g, along([[-26, -30], [36, -30]], k), YEL, 6);
      who(g, S, -160, 1, null, [36, -66], ty); who(g, S, 172, -1, BAD, [32, -104], open);
      bad(g, 84, -140, 'your mailbox, on his computer', open); good(g, -96, -150, 'did I start this login? No.', ask);
    },
  };

  /* 12. One call before the money leaves */
  SC['sec-invoice-bank-details-fraud'] = {
    dur: 8.6, width: 400,
    label: 'An email asks you to pay a new bank account. Before the money leaves, you call the supplier on the old number. They say it was not them, and the payment stops.',
    draw(g, S) {
      const T = on(S, this.dur), mail = T < 0 ? 0 : seg(T, 0.3, 1.4) * (1 - seg(T, 7.8, 8.3)), call = hold(T, 2.2, 2.8, 6.6, 7.4), no = hold(T, 4.2, 4.7, 7.4, 8.1);
      table(g, -36, 116); text(g, 'finance', -36, -18, 9.5, C.umber);
      faded(g, T < 0 ? 0 : mail, () => { box(g, -36, -66, 100, 36, '', '#fff'); text(g, 'we have a new', -36, -69, 9, C.ink); text(g, 'bank account', -36, -57, 9, C.redInk); });
      const go = hold(T, 1.6, 2.4, 7.4, 8.1); box(g, -20 + go * 58, -112, 54, 24, '9 800', GRN, 10); faded(g, go, () => { line(g, [[68, -132], [68, -92]], '#b3261e', 4); });
      who(g, S, -132, 1, null, [15, -98], call);
      who(g, S, 158, -1, HELP, [15, -98], hold(T, 3.0, 3.6, 6.6, 7.4)); text(g, 'supplier', 158, -140, 9, C.ink);
      faded(g, call, () => pill(g, -118, -160, 'I call the old number', YEL, C.ink, 9)); bad(g, 128, -168, '“That was not us!”', no); xMark(g, -36, -88, no * 1.5);
    },
  };

  /* 13. The mail storm and the friendly helper */
  SC['sec-fake-it-helpdesk'] = {
    dur: 8.8, width: 400,
    label: 'Hundreds of emails rain on your desk. A friendly stranger with an IT badge offers to take over your computer. You refuse and call the real IT desk yourself.',
    draw(g, S) {
      const T = on(S, this.dur), offer = hold(T, 2.6, 3.2, 5.0, 5.6), no = hold(T, 4.8, 5.4, 7.8, 8.6);
      table(g, -20, 112); laptop(g, -20, -42, '#eff6ff'); text(g, 'my computer', -20, -62, 8.5, C.ink);
      const rain = T < 0 ? 0 : seg(T, 0.2, 2.8); const settle = T < 0 ? 0 : 1 - seg(T, 5.4, 6.2);
      for (let i = 0; i < 12; i++) { const k = Math.min(1, Math.max(0, rain * 2.2 - i * 0.1)); if (k <= 0) continue; const x = -66 + ((i * 37) % 92), y = -196 + k * (100 - (i % 4) * 10); faded(g, settle * Math.min(1, k * 5), () => { rr(g, x - 9, y - 6, 18, 12, 2); inkFill(g, '#fff', 1.1); ln(g, x - 9, y - 6, x, y + 1, 1, C.ink); ln(g, x + 9, y - 6, x, y + 1, 1, C.ink); }); }
      who(g, S, 116, -1, BAD, [42, -72], offer); box(g, 156, -72, 30, 18, 'IT?', YEL, 9.5);
      bad(g, 124, -152, '“Let me take over”', offer);
      who(g, S, -128, 1, null, [15, -98], no); good(g, -112, -160, 'no, I call IT myself', no);
    },
  };

  /* 14. Five boxes in the right order */
  SC['sec-account-hacked-what-to-do'] = {
    dur: 9, width: 400,
    label: 'After a hack you work through five things in order: money, email, sign out, clean up, and warn people. The clock shows thirty minutes.',
    draw(g, S) {
      const T = on(S, this.dur), end = T < 0 ? 0 : seg(T, 8.2, 8.8);
      circle(g, -52, -150, 24); inkFill(g, '#fff', 1.6); const a = -Math.PI / 2 + (T < 0 ? 0 : seg(T, 0.4, 6.4) * Math.PI * (1 - end)); ln(g, -52, -150, -52 + Math.cos(a) * 17, -150 + Math.sin(a) * 17, 2.4, C.redInk); text(g, '30 min', -52, -112, 9, C.ink);
      ['1  money', '2  email', '3  sign out', '4  clean up', '5  warn'].forEach((t, i) => { const k = T < 0 ? 0 : seg(T, 0.8 + i * 1.2, 1.2 + i * 1.2) * (1 - end); const y = -172 + i * 34; box(g, 74, y, 132, 28, '', k > 0.5 ? GRN : ['#fff', '#fff', '#fff', '#fff', '#fff'][i], 10); text(g, t, 20, y + 4, 10.5, C.ink, 'left'); tickBadge(g, 124, y, k, 8); });
      who(g, S, -116, 1, null, [40, -84], hold(T, 0.4, 0.9, 6.0, 6.7));
      good(g, -120, -36 - 142 + 0, 'calm, in order', hold(T, 6.6, 7.1, 8.2, 8.8));
    },
  };

  /* 15. Layers: the first one fails, the second one holds */
  SC['sec-security-controls-for-it-teams'] = {
    dur: 8.6, width: 400,
    label: 'An attack flies at four walls: chat, sign-in, alerts and a phone call. The first wall has a hole and the attack gets through. The second wall stops it.',
    draw(g, S) {
      const T = on(S, this.dur), X = [-66, -14, 38, 90], N = ['chat', 'sign-in', 'alerts', 'call'];
      const a = T < 0 ? 0 : seg(T, 0.8, 2.0), b = T < 0 ? 0 : seg(T, 2.0, 3.2), back = T < 0 ? 0 : seg(T, 3.2, 4.2), held = hold(T, 3.2, 3.6, 7.4, 8.2);
      X.forEach((x, i) => { rr(g, x - 7, -132, 14, 132, 3); inkFill(g, i === 1 && held > 0.5 ? '#86efac' : BLU, 1.4); if (i === 0) { circle(g, x, -84, 11); inkFill(g, '#fff', 1.3); } text(g, N[i], x, -142, 9.5, C.ink); });
      who(g, S, -156, 1, BAD, [38, -90], hold(T, 0.2, 0.7, 1.2, 1.8));
      if (T >= 0.7 && back < 1) { const x = back > 0 ? -28 - back * 60 : b > 0 ? -66 + b * 38 : -122 + a * 56, y = back > 0 ? -84 + back * back * 78 : -84; dot(g, [x, y], '#f87171', 7); }
      who(g, S, 158, -1, null, [12, -120], 0);
      bad(g, -66, -172, 'one layer fails', hold(T, 1.8, 2.2, 3.4, 3.8)); good(g, 20, -172, 'the next one holds', held);
    },
  };
})();

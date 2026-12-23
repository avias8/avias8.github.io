// The home page's exploded headset: a small canvas renderer with no dependencies.
// Inlined into the page by build.mjs.
{
  const canvas = document.getElementById('hmd'), ctx = canvas.getContext('2d'), pull = document.getElementById('pull'), turn = document.getElementById('turn'), tags = [...document.querySelectorAll('.tag')];
  // Units are roughly centimetres. The headset is a stack of prisms along the x axis.
  const rr = (w, h, r, cz = 0, cy = 0) => {
    const o = [];
    for (let q = 0; q < 4; q++) for (let i = 0; i <= 5; i++) {
      const t = (q + i / 5) * Math.PI / 2, sz = q == 0 || q == 3 ? 1 : -1, sy = q < 2 ? 1 : -1;
      o.push([cz + sz * (w / 2 - r) + r * Math.cos(t), cy + sy * (h / 2 - r) + r * Math.sin(t)]);
    }
    return o;
  };
  const F = [];
  const face = (k, col, n, p, z = 0) => F.push({ k, col, n, p, z });
  // Caps carry an order so details sit on top of the face they belong to.
  const prism = (k, pr, a, b, col, cap = col, z = 0) => {
    face(k, cap, [-1, 0, 0], pr.map(q => [a, q[1], q[0]]), z);
    face(k, col, [1, 0, 0], pr.map(q => [b, q[1], q[0]]), z);
    pr.forEach((q, i) => {
      const r = pr[(i + 1) % pr.length], dz = r[0] - q[0], dy = r[1] - q[1], l = Math.hypot(dz, dy);
      if (l > .001) face(k, col, [0, -dz / l, dy / l], [[a, q[1], q[0]], [b, q[1], q[0]], [b, r[1], r[0]], [a, r[1], r[0]]], z);
    });
  };
  const W = [255, 255, 255], G = [214, 210, 206], K = [44, 40, 38], B = [29, 63, 224], P = [120, 150, 255];
  prism(0, rr(10.4, 5.8, 1.9), -1.5, 1.2, W);
  [[-3.7, 1.5], [3.7, 1.5], [-3.7, -1.5], [3.7, -1.5]].forEach(q => prism(0, rr(1, 1, .49, q[0], q[1]), -1.7, -1.5, K, K, 1));
  prism(1, rr(8.8, 4.4, .5), -.1, .15, B);
  [[0, .3, 2, 2], [-2.7, .9, 1.5, 1], [2.7, .9, 1.5, 1], [-2.7, -.9, 1.7, .8], [2.7, -.9, 1.7, .8]].forEach(q => prism(1, rr(q[2], q[3], .1, q[0], q[1]), -.45, -.1, K, K, 1));
  [-2.15, 2.15].forEach(z => { prism(2, rr(3.9, 3.9, .3, z), -.15, .2, G, K); prism(3, rr(3.3, 3.3, 1.64, z), -.35, .35, P, P); });
  prism(4, rr(9.6, 5.2, 1.8), -.9, .9, K);
  // The strap is an open band, so both of its sides are drawn.
  for (let i = 0; i < 28; i++) {
    const t = j => { const s = j / 28 * Math.PI; return [Math.sin(s) * 8.5, Math.cos(s) * 4.7] }, p = t(i), q = t(i + 1);
    face(5, G, 0, [[p[0], -.9, p[1]], [q[0], -.9, q[1]], [q[0], .9, q[1]], [p[0], .9, p[1]]]);
  }
  const near = [0, .1, .5, .9, 1.9, 2.4], far = [-13.5, -8.2, -3.9, .2, 4.6, 8.6];
  let yaw = .62, pit = .4, e = 1, cw, ch, drag;
  function draw() {
    if (!cw) return;
    const slim = cw < 860, s = slim ? Math.min(ch / 40, cw / 24) : Math.min(cw / 37, ch / 18.5), cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    const rot = ([X, Y, Z]) => { const D = -X * sy + Z * cy; return [X * cy + Z * sy, Y * cp - D * sp, Y * sp + D * cp] };
    const ox = cw * (slim ? .3 : .5), oy = ch * (slim ? .5 : .45);
    const scr = p => { const r = rot(p); return slim ? [ox + r[1] * s, oy + r[0] * s] : [ox + r[0] * s, oy - r[1] * s] };
    const off = k => near[k] - 3 + (far[k] - near[k] + 3) * e;
    ctx.clearRect(0, 0, cw, ch); ctx.lineJoin = 'round';
    const order = [0, 1, 2, 3, 4, 5]; if (sy > 0) order.reverse();
    ctx.setLineDash([2, 6]); ctx.lineWidth = 1.5; ctx.strokeStyle = '#14110f'; ctx.beginPath(); ctx.moveTo(...scr([off(0), 0, 0])); ctx.lineTo(...scr([off(5) + 8, 0, 0])); ctx.stroke(); ctx.setLineDash([]);
    for (const k of order) {
      F.filter(f => f.k == k).map(f => ({ f, d: f.p.reduce((a, p) => a + rot(p)[2], 0) / f.p.length })).sort((a, b) => a.f.z - b.f.z || a.d - b.d).forEach(({ f }) => {
        let l = .82;
        if (f.n) { const n = rot(f.n); if (n[2] <= 0) return; l = Math.min(1, .62 + .34 * Math.max(0, n[1]) + .3 * n[2]) }
        ctx.beginPath(); f.p.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...scr([p[0] + off(k), p[1], p[2]]))); ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle = 'rgb(' + f.col.map(v => v * l | 0) + ')'; ctx.lineWidth = 1; ctx.fill(); ctx.stroke();
        if (f.p.length > 4) { ctx.strokeStyle = '#14110f'; ctx.lineWidth = 1.5; ctx.stroke() }
      });
    }
    // Labels need room: hide them when the parts close up or line up behind each other.
    const show = e > .75 && yaw < .95;
    tags.forEach((t, k) => {
      t.style.opacity = show ? 1 : 0; if (!show) return;
      const up = k % 2, half = [2.9, 2.2, 1.95, 1.65, 2.6, .9][k], w = t.offsetWidth;
      const mid = k == 5 ? 7 : 0;
      let q, X, Y;
      ctx.strokeStyle = '#14110f'; ctx.lineWidth = 1.5; ctx.beginPath();
      if (slim) {
        q = scr([off(k) + mid, half, 0]); X = Math.min(cw - 166, ox + 230); Y = q[1] - 20;
        ctx.moveTo(...q); ctx.lineTo(X - 8, q[1]);
      } else {
        q = scr([off(k) + mid, up ? half : -half, 0]); X = Math.max(20, Math.min(cw - w - 20, q[0] - 10)); Y = up ? Math.max(4, q[1] - ch * .3) : Math.min(ch - 40, q[1] + ch * .34);
        ctx.moveTo(...q); ctx.lineTo(q[0], up ? Y + 44 : Y - 6);
      }
      ctx.stroke(); ctx.beginPath(); ctx.arc(q[0], q[1], 4, 0, 7); ctx.fillStyle = '#14110f'; ctx.fill();
      t.style.transform = 'translate(' + X + 'px,' + Y + 'px)';
    });
  }
  pull.oninput = () => { run = 0; e = pull.value / 100; draw() };
  turn.oninput = () => { yaw = +turn.value; draw() };
  canvas.onpointerdown = v => { drag = [v.clientX, v.clientY, yaw, pit]; canvas.setPointerCapture(v.pointerId) };
  canvas.onpointermove = v => { if (!drag) return; yaw = Math.max(.15, Math.min(1.4, drag[2] + (v.clientX - drag[0]) * .005)); pit = Math.max(-.2, Math.min(1, drag[3] + (v.clientY - drag[1]) * .005)); turn.value = yaw; draw() };
  canvas.onpointerup = canvas.onpointercancel = () => { drag = 0 };
  new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 2); cw = canvas.clientWidth; ch = canvas.clientHeight; canvas.width = cw * d; canvas.height = ch * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw() }).observe(canvas);
  // Comes apart once on load, unless the visitor prefers less motion.
  let run = !matchMedia('(prefers-reduced-motion:reduce)').matches, t0;
  if (run) { e = 0; requestAnimationFrame(function f(t) { if (!run) return; t0 = t0 || t; const u = Math.min(1, (t - t0) / 1300); e = 1 - (1 - u) ** 3; pull.value = e * 100; draw(); if (u < 1) requestAnimationFrame(f) }) }
}

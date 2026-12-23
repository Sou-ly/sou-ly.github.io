// Sample oriented surfaces in model space. A depth buffer gives the scan its silhouette.
const c = document.querySelector("#scan"),
  ctx = c.getContext("2d"),
  tau = Math.PI * 2;
const cos = Math.cos,
  sin = Math.sin,
  pts = [],
  rings = [];
function tube(a, b, r, R = r, bright = 1, step = 2.2) {
  const [x, y, z] = a,
    dx = b[0] - x,
    dy = b[1] - y,
    dz = b[2] - z,
    L = Math.hypot(dx, dy, dz),
    l = Math.hypot(dx, dy);
  const u = l ? [-dy / l, dx / l, 0] : [1, 0, 0],
    v = [(-dz * u[1]) / L, (dz * u[0]) / L, (dx * u[1] - dy * u[0]) / L];
  let n = Math.ceil((tau * Math.max(r, R)) / step),
    m = Math.ceil(L / step);
  for (let j = 0; j < n; j++) {
    let h = (tau * j) / n,
      X = u[0] * cos(h) + v[0] * sin(h),
      Y = u[1] * cos(h) + v[1] * sin(h),
      Z = u[2] * cos(h) + v[2] * sin(h);
    for (let k = 0; k <= m; k++) {
      let t = k / m,
        s = r + (R - r) * t;
      pts.push([
        x + dx * t + X * s,
        y + dy * t + Y * s,
        z + dz * t + Z * s,
        X,
        Y,
        Z,
        bright * (k === 0 || k === m ? 1.8 : 1) * (0.6 + 0.55 * Math.random()),
      ]);
    }
  }
}
function disk(x, y, z, r, f = 1) {
  for (let i = 1; i <= r; i += 2.1)
    for (let j = 0; j < (tau * i) / 2; j++) {
      let a = (j * 2) / i;
      pts.push([
        x + i * cos(a),
        y + i * sin(a),
        z,
        0,
        0,
        1,
        f * (0.45 + Math.random() * 0.6),
      ]);
    }
}
function pivot(x, y, r, w) {
  tube([x, y, -w], [x, y, w], r, r, 0.74);
  for (let z of [-w, w]) disk(x, y, z, r, 0.65);
  for (let [s, d, b] of [
    [0.96, 2, 1],
    [0.81, 4, 0.45],
    [0.72, 6, 1],
    [0.56, 9, 0.55],
    [0.44, 11, 0.96],
    [0.32, 12, 0.35],
  ]) {
    tube([x, y, w + d - 2], [x, y, w + d], r * s, r * s, b, 1.4);
    disk(x, y, w + d, r * s, b);
  }
  for (let i = 0; i < 8; i++)
    disk(
      x + r * 0.65 * cos((tau * i) / 8),
      y + r * 0.65 * sin((tau * i) / 8),
      w + 11,
      2.1,
      2,
    );
}
function link(x, y, X, Y, a, b, z) {
  let P = (t) => [x + (X - x) * t, y + (Y - y) * t, z];
  for (let [s, t, r, R, f] of [
    [0, 0.18, a, a, 0.62],
    [0.18, 0.25, a, a * 0.9, 1],
    [0.25, 0.79, a * 0.9, b, 0.9],
    [0.79, 0.86, b, b + 3, 0.43],
    [0.86, 1, b + 3, b + 3, 0.95],
  ])
    tube(P(s), P(t), r, R, f);
}
for (let [y, Y, r, R, f] of [
  [0, 9, 89, 89, 0.7],
  [9, 15, 89, 78, 1],
  [15, 40, 78, 69, 0.65],
  [40, 46, 69, 69, 1],
  [48, 53, 66, 66, 0.45],
  [54, 68, 67, 66, 1],
  [68, 95, 66, 50, 0.7],
  [95, 106, 50, 50, 1],
]) {
  tube([-95, y, 0], [-95, Y, 0], r, R, f, 1.85);
}
link(-95, 105, -179, 295, 46, 37, 0);
tube([-80, 129, 38], [-140, 267, 38], 8, 8, 0.62);
tube([-140, 267, 38], [-158, 310, 38], 5, 5, 1);
pivot(-95, 113, 52, 47);
pivot(-179, 303, 44, 43);
link(-173, 305, 64, 267, 39, 26, 0);
tube([-144, 353, -7], [38, 313, -7], 8, 8, 0.53);
tube([-145, 352, -7], [-175, 315, -7], 9, 9, 0.75);
tube([38, 313, -7], [59, 278, -7], 8, 8, 0.8);
pivot(66, 267, 32, 33);
link(71, 269, 151, 227, 26, 21, 0);
pivot(150, 223, 24, 25);
for (let [a, b, r] of [
  [220, 196, 17],
  [196, 189, 24],
  [187, 174, 22],
  [172, 161, 15],
])
  tube([151, a, 0], [151, b, 0], r, r, 0.96, 1.75);
tube([117, 159, 0], [185, 159, 0], 10, 10, 0.93, 1.6);
for (let s of [-1, 1]) {
  let A = [151 + s * 27, 156, 0],
    B = [151 + s * 41, 136, 0],
    C = [151 + s * 32, 105, 0];
  tube(A, B, 8, 7, 1, 1.35);
  tube(B, C, 7, 4, 1, 1.3);
  pivot(...B.slice(0, 2), 7, 7);
}
let yaw = 0.42,
  pitch = 0.26,
  drag = false,
  last = 0,
  phase = 0,
  active = !matchMedia("(prefers-reduced-motion: reduce)").matches,
  visible = true;
let size = 2,
  w,
  h,
  depth,
  im,
  dirty = true;
const buffer = document.createElement("canvas");
function resize() {
  size = Math.max(
    1.62,
    Math.min(2.15, (c.clientWidth * devicePixelRatio) / 600),
  );
  w = c.width = Math.round(600 * size);
  h = c.height = Math.round(500 * size);
  buffer.width = w;
  buffer.height = h;
  depth = new Float32Array(w * h);
  im = ctx.createImageData(w, h);
  dirty = true;
}
new ResizeObserver(resize).observe(c);
resize();
function render() {
  let a = yaw + 0.115 * sin(phase),
    ca = cos(a),
    sa = sin(a),
    cb = cos(pitch),
    sb = sin(pitch);
  function proj(x, y, z) {
    let Z = z * ca - x * sa;
    return [318 + x * ca + z * sa, 410 - y * cb + Z * sb];
  }
  ctx.setTransform(size, 0, 0, size, 0, 0);
  ctx.clearRect(0, 0, 600, 500);
  function line(ps, stroke, weight = 0.8) {
    ctx.beginPath();
    ps.forEach((p) => ctx.lineTo(...p));
    ctx.strokeStyle = stroke;
    ctx.lineWidth = weight;
    ctx.stroke();
  }
  for (let i = -7; i <= 7; i++) {
    for (let m of [true, false])
      line(
        [-260, 260].map((k) => proj(m ? k : i * 36, 0, m ? i * 36 : k)),
        "#63dbed19",
      );
  }
  for (let r of [96, 118, 123, 157])
    line(
      Array.from({ length: 181 }, (_, j) =>
        proj(-95 + r * cos((tau * j) / 180), 0, r * sin((tau * j) / 180)),
      ),
      r === 118 ? "#5ffce774" : "#6ceaf339",
    );
  for (let i = 0; i < 100; i++) {
    let b = (tau * i) / 100;
    line(
      [124, i % 5 ? 128 : 134].map((r) =>
        proj(-95 + r * cos(b), 0, r * sin(b)),
      ),
      "#5eecf078",
    );
  }
  ctx.setLineDash([3, 5]);
  line([proj(151, 0, 0), proj(151, 88, 0)], "#74ffe688");
  ctx.setLineDash([]);
  let v = Array.from({ length: 8 }, (_, i) =>
    proj(151 + (i & 1 ? 23 : -23), 90 + (i & 2 ? 23 : -23), i & 4 ? 23 : -23),
  );
  for (let i = 0; i < 8; i++)
    for (let j of [1, 2, 4])
      if (!(i & j)) line([v[i], v[i + j]], "#7effcf", 1.25);
  for (let p of v) {
    ctx.fillStyle = "#caffef";
    ctx.fillRect(p[0] - 1.6, p[1] - 1.6, 3.2, 3.2);
  }
  let data = im.data;
  data.fill(0);
  depth.fill(-1000);
  for (let i = 0; i < pts.length; i++) {
    let p = pts[i],
      Z = p[2] * ca - p[0] * sa,
      dep = Z * cb + p[1] * sb;
    let x = Math.round((318 + p[0] * ca + p[2] * sa) * size),
      y = Math.round((410 - p[1] * cb + Z * sb) * size),
      k = y * w + x;
    let nz = (p[5] * ca - p[3] * sa) * cb + p[4] * sb,
      light =
        (0.37 +
          0.36 * p[4] -
          0.16 * p[3] +
          0.28 * nz +
          0.54 * (1 - Math.abs(nz)) ** 4) *
        p[6];
    const rad = size > 1.65 ? 2 : 1;
    for (let j = -rad; j <= rad; j++)
      for (let t = -rad; t <= rad; t++) {
        let q = k + j * w + t,
          r = (t * t + j * j) / (size * size);
        if (depth[q] > dep - r * 2) continue;
        depth[q] = dep - r * 2;
        let b =
          (0.07 + light * 1.26) * (r < 0.3 ? 1.54 : r < 0.65 ? 0.92 : 0.32);
        data[4 * q] = Math.max(8, b * 212 - 72);
        data[4 * q + 1] = Math.max(19, b * 258);
        data[4 * q + 2] = Math.max(27, b * 211 + 17);
        data[4 * q + 3] = r > 1 ? 135 : 248;
      }
  }
  buffer.getContext("2d").putImageData(im, 0, 0);
  ctx.drawImage(buffer, 0, 0, 600, 500);
}
const 
  btn = document.querySelector("#play");
function sync() {
  btn.dataset.active = active;
  btn.setAttribute("aria-label", active ? "Pause rotation" : "Start rotation");
}
sync();
btn.onclick = () => {
  active = !active;
  sync();
};
c.onpointerdown = (e) => {
  drag = true;
  last = e.clientX;
  c.setPointerCapture(e.pointerId);
};
c.onpointermove = (e) => {
  if (drag) {
    yaw += (e.clientX - last) * 0.009;
    last = e.clientX;
    dirty = true;
  }
};
c.onlostpointercapture = () => (drag = false);
c.onkeydown = (e) => {
  if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    yaw += e.key === "ArrowLeft" ? -0.15 : 0.15;
    dirty = true;
  }
};
new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(c);
let prev = 0;
function loop(now) {
  if (visible && (dirty || (active && !drag && now - prev > 60))) {
    if (active && !drag) phase += Math.min(100, now - prev) * 0.00065;
    render();
    dirty = false;
    prev = now;
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

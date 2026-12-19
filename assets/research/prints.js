// Decorative prints in a 480 × 360 frame. These are illustrations, never experimental data.
window.researchPrint = (canvas) => {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { sin, cos, PI, exp } = Math;
  const tau = PI * 2;
  ctx.setTransform(canvas.width / 480, 0, 0, canvas.height / 360, 0, 0);
  let seed = 82631;
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const dot = (x, y, r) => {
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, r, 0, tau);
  };
  const clean = () => ctx.clearRect(0, 0, 480, 360);

  // Expert routing. Each thread follows a cubic curve between two ports.
  function routing() {
    const routes = [0, 2, 1, 0, 2, 3, 1, 3];
    const threads = routes.flatMap((to, i) =>
      Array.from({ length: 25 }, (_, k) => ({
        a: 29 + i * 43,
        b: 45 + to * 90,
        offset: k - 12,
        phase: random() * tau,
        color: ["#ff7810", "#df4500", "#ff9000", "#df3810"][i % 4],
        speed: random() * 0.06 + 0.085,
      }))
    );
    return (t) => {
      clean();
      for (const { a, b, offset, phase, color, speed } of threads) {
        const c = a + offset * 3.2 + 16 * sin(t * 0.65 + phase);
        const d = b - offset * 4.2 + 13 * cos(t * 0.74 + phase);
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.84;
        ctx.beginPath();
        ctx.moveTo(-10, a + offset * 1.6);
        ctx.lineTo(49, a);
        ctx.bezierCurveTo(169, c, 311, d, 431, b);
        ctx.lineTo(490, b + offset * 2.8);
        ctx.stroke();
        if (offset % 3) continue;
        const u = (t * speed + phase / tau) % 1,
          v = 1 - u;
        ctx.fillStyle = "#be3900";
        ctx.beginPath();
        dot(
          v ** 3 * 49 + 3 * v * v * u * 169 + 3 * v * u * u * 311 + u ** 3 * 431,
          v ** 3 * a + 3 * v * v * u * c + 3 * v * u * u * d + u ** 3 * b,
          2.2
        );
        ctx.fill();
      }
      ctx.beginPath();
      for (let i = 0; i < 8; i++) dot(49, 29 + i * 43, 5.3);
      for (let i = 0; i < 4; i++) dot(431, 45 + i * 90, 9.5);
      ctx.fill();
    };
  }

  // Dot-screen engraving of a butterfly. Sample the wing geometry once.
  function butterfly() {
    const plate = document.createElement("canvas");
    plate.width = 480;
    plate.height = 360;
    const pen = plate.getContext("2d");
    pen.translate(240, 180);
    for (const side of [-1, 1]) {
      pen.save();
      pen.scale(side, 1);
      pen.fillStyle = "#000";
      pen.fill(
        new Path2D("M1 1 Q43 -100 180 -145 C227 -163 181 -39 135 -6 Q174 31 119 95 Q100 124 79 119 C60 152 49 112 40 155 Q34 165 35 127 Q2 101 1 30Z")
      );
      pen.fillStyle = "#fff";
      pen.fill(
        new Path2D(
          "M12 0 Q70 -100 166 -123 Q101 -62 12 0 M23 2 Q103 -55 168 -116 Q155 -61 23 2 M40 0 Q115 -35 147 -73 Q135 -24 40 0 M45 5 Q109 -15 130 -35 Q127 -6 45 5 M16 13 Q93 -4 121 7 Q101 20 16 13 M17 17 Q85 24 120 15 Q105 48 17 17 M15 19 Q83 47 109 39 Q94 78 15 19 M12 22 Q69 77 94 60 Q77 105 12 22 M12 28 Q55 91 70 84 Q48 120 12 28 M11 35 Q27 82 42 100 Q17 96 11 35"
        )
      );
      for (let i = 0; i < 12; i++) {
        pen.beginPath();
        pen.ellipse(185 - 46 * (i / 12) ** 2, -129 + i * 10, 3.4, 1.9, -0.82, 0, tau);
        pen.ellipse(133 - 83 * (i / 12) ** 1.55, 6 + i * 9, 4.7, 3.3, 0.9, 0, tau);
        pen.fill();
      }
      pen.strokeStyle = "#000";
      pen.lineWidth = 2;
      pen.stroke(new Path2D("M0 -11 Q4 -49 32 -72"));
      pen.restore();
    }
    pen.beginPath();
    pen.ellipse(0, 22, 6.7, 54, 0, 0, tau);
    pen.fillStyle = "#000";
    pen.fill();
    const alpha = pen.getImageData(0, 0, 480, 360).data;
    const points = [];
    for (let j = 0; j < 160; j++)
      for (let i = 0; i < 214; i++) {
        const x = i * 2.25 + (j % 2) * 1.12,
          y = j * 2.25;
        const index = (Math.floor(y) * 480 + Math.floor(x)) * 4;
        const a = (alpha[index + 3] * (255 - alpha[index])) / 65025;
        const s = Math.max(0, (220 - x) / 177) ** 1.4;
        if (a) points.push([x, y, a * (1 + random() * 0.5), s, random() * tau, random()]);
      }
    return (t) => {
      clean();
      ctx.fillStyle = "#1949bf";
      ctx.beginPath();
      for (const [x, y, r, s, p, k] of points) {
        const spread = s * (0.7 + 0.3 * cos(t * 0.74 + p * 0.3));
        const xx = x + spread * (k - 0.68) * 131,
          yy = y + spread * 115 * sin(p + t * 0.41);
        if (s > 0.18) ctx.rect(xx - r, yy - r, r * 2.1, r * 2.1);
        else dot(xx, yy, r);
      }
      ctx.fill();
    };
  }

  // A field of disappearing traces for federated unlearning.
  function erase() {
    const traces = [];
    for (let i = 0; i < 45; i++) {
      const r = 49 + i * 2.43;
      for (let j = 0; j < r * 2.2; j++) {
        const a = (j * tau) / (r * 2.2),
          s = Math.max(0, cos(a - 0.24)) ** 2;
        traces.push([212 + r * cos(a), 180 + r * sin(a), s, random(), random() * tau]);
      }
    }
    return (t) => {
      clean();
      ctx.fillStyle = "#00745a";
      ctx.beginPath();
      for (const [x, y, s, k, p] of traces) {
        const drift = (p / tau + t * 0.09) % 1;
        const d = s * drift * drift;
        const r = 1.01 + sin(x * 0.06 + y * 0.02 - t) * 0.22 - d * 0.75;
        const px = x + 165 * d,
          py = y + (k - 0.5) * 231 * d;
        if (s > 0.12) ctx.rect(px - r, py - r, 2 * r, 2 * r);
        else dot(px, py, r);
      }
      ctx.fill();
    };
  }

  // Stacked wave fronts and two families of closed parametric paths.
  function waves() {
    return (t) => {
      clean();
      ctx.strokeStyle = "#00745a";
      ctx.lineWidth = 1.15;
      for (let i = 0; i < 80; i++) {
        const z = i / 79;
        ctx.beginPath();
        for (let x = 0; x <= 480; x += 2) {
          const u = x / 480;
          const c = 0.42 + 0.19 * sin(z * 4 + t * 0.45);
          const g = (a, w) => exp(-(((u - a) / w) ** 2));
          const h = 125 * g(c, 0.075) + 67 * g(0.69 + 0.13 * cos(z * 5 - t * 0.5), 0.09) + 43 * g(0.24, 0.078);
          const y = 144 + 202 * z - h * (0.89 + 0.11 * cos(z * 22 + t)) + 12 * sin(u * 17 + z * 9 + t * 0.74);
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };
  }
  function rings(mark) {
    return (t) => {
      clean();
      ctx.strokeStyle = mark ? "#982c64" : "#1745c2";
      ctx.lineWidth = 1.07;
      ctx.save();
      ctx.translate(240, 180);
      ctx.rotate(-0.48);
      for (let i = 0; i < 88; i++) {
        const f = i / 87;
        ctx.beginPath();
        if (mark) {
          for (let j = 0; j <= 360; j++) {
            const a = (j * tau) / 360;
            const r = 53 + f * 113 + (8 + f * 12) * sin(9 * a + t * 0.6 + 6 * f) + 6 * cos(a * 18 - 4 * f);
            ctx.lineTo(1.22 * r * cos(a), 0.85 * r * sin(a));
          }
        } else {
          ctx.ellipse((f - 0.5) * 220, 0, 103, 141 - 64 * sin(f * PI) ** 2, 0.55 * sin(t * 0.64 + f * 5) + f * PI, 0, tau);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();
    };
  }
  return { routing, butterfly, erase, waves, mark: () => rings(true), sequence: () => rings(false) }[canvas.dataset.print]?.();
};

// Three decorative prints for the index. The paper pages present the measurements.
(() => {
  function random(seed) {
    return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  }

  // Sample the bird from the JPEG example as a field of ink dots.
  async function bird() {
    const image = new Image();
    image.src = "/assets/research/bird-opt-compression.png";
    await image.decode();
    const layer = document.createElement("canvas");
    layer.width = layer.height = 512;
    const source = layer.getContext("2d");
    const outline = new Path2D(
      "M0 258 Q33 228 56 198 Q98 155 148 143 L168 134 Q182 108 213 98 Q245 77 259 62 Q310 26 352 70 L363 89 Q403 93 412 113 L359 118 Q357 159 334 189 Q345 237 302 294 Q289 332 242 354 L230 357 L236 383 L301 397 Q333 391 341 427 L333 445 L321 413 L285 414 L211 390 L199 370 L152 375 L199 438 L208 484 L183 487 L157 430 L106 383 L74 379 L18 393 L0 402Z"
    );
    source.clip(outline);
    source.drawImage(image, 0, 0);
    const pixels = source.getImageData(0, 0, 512, 512).data;
    const rand = random(340);
    const points = [];
    for (let y = 0; y < 512; y += 2.38) {
      for (let x = 0; x < 465; x += 2.38) {
        const i = (Math.floor(y) * 512 + Math.floor(x)) * 4;
        if (!pixels[i + 3]) continue;
        const ink = 1 - (pixels[i] + 2 * pixels[i + 1] + pixels[i + 2]) / 1020;
        const scatter = Math.max(0, (236 - x + (rand() - 0.5) * 70) / 211) ** 2;
        const radius = 0.12 + Math.pow(ink, 0.84) * 1.52;
        points.push([x * 1.03 + 19, y * 1.03 + 1, radius, scatter, rand() * 6.28, rand()]);
      }
    }
    return (ctx, t) => {
      ctx.clearRect(0, 0, 480, 360);
      ctx.fillStyle = "#123fc0";
      ctx.beginPath();
      for (const [x, y, r, s, p, k] of points) {
        const mix = s * (1 + 0.33 * Math.sin(t * 1.3 + k * 5 + y / 65));
        const dx = mix * (Math.cos(p + 0.3 * t) * 74 - 44);
        const dy = mix * (100 * Math.sin(p + 0.4 * t) + (k - 0.6) * 190);
        const radius = r + mix * (k - 0.28) * 1.72;
        const px = x + dx,
          py = y + dy;
        if (px < -4 || py > 365 || radius < 0.12) continue;
        if (mix > 0.15) ctx.rect(px - radius, py - radius, radius * 2, radius * 2);
        else {
          ctx.moveTo(px + radius, py);
          ctx.arc(px, py, radius, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };
  }

  // Bundles converge in the same grouping as the eight CoIN assignments.
  function threads(ctx, t) {
    const rand = random(15);
    const routes = [0, 0, 1, 2, 3, 4, 2, 5];
    const colors = ["#da4500", "#fc8700", "#fd6608", "#e93d03", "#ff9224", "#fa4b09", "#da2f07", "#fa6c07"];
    ctx.clearRect(0, 0, 480, 360);
    const start = (i) => 47 + i * 38;
    const end = (i) => 48 + i * 53;
    const particles = [];
    routes.forEach((j, i) => {
      const y = start(i),
        v = end(j);
      const drift = Math.sin(t * 0.65 + i * 1.2) * 22;
      const bend = Math.cos(0.7 * t + i * 1.5) * 25;
      ctx.strokeStyle = colors[i];
      ctx.lineWidth = 0.77;
      ctx.globalAlpha = 0.46;
      for (let n = 0; n < 40; n++) {
        const spread = (n - 20) * 3.75;
        const a = y + spread + drift,
          b = v - spread * 0.76 + bend;
        const x1 = 143 + rand() * 105,
          x2 = 234 + rand() * 111;
        ctx.beginPath();
        ctx.moveTo(-10, y - spread * 0.28);
        ctx.quadraticCurveTo(28, y, 59, y);
        ctx.bezierCurveTo(x1, a, x2, b, 421, v);
        ctx.quadraticCurveTo(458, v, 490, v + spread * 0.45);
        ctx.stroke();
        if (n % 8 === 0) {
          const u = (t * (0.11 + rand() * 0.14) + rand()) % 1,
            q = 1 - u;
          const bez = (w, x, y, z) => w * q ** 3 + 3 * x * q * q * u + 3 * y * q * u * u + z * u ** 3;
          particles.push([bez(59, x1, x2, 421), bez(y, a, b, v), 1.7 + rand() * 1.7]);
        }
      }
    });
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#bc3404";
    ctx.beginPath();
    for (const [x, y, r] of particles) {
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.fill();
    function node(x, y, r) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = "#c93c06";
      ctx.fill();
    }
    for (let i = 0; i < 8; i++) node(59, start(i), 5.2);
    for (let j = 0; j < 6; j++) node(421, end(j), j === 0 || j === 2 ? 10 : 7);
  }

  // A moving stack of spectral ridges, drawn back to front.
  function waves(ctx, t) {
    ctx.clearRect(0, 0, 480, 360);
    const { exp, sin, cos } = Math;
    const peak = (x) => exp(-x * x);
    for (let line = 0; line < 88; line++) {
      const z = line / 87;
      const center = 248 + 50 * sin(6 * z + t * 0.53);
      ctx.beginPath();
      ctx.moveTo(-2, 400);
      for (let x = -2; x < 485; x += 2) {
        const a = (x + 85 * z) * 0.042;
        const y = 134 + z * 213 - (x - 240) * 0.09;
        const scale = 0.93 + 0.12 * sin(t + z * 5);
        const shape =
          83 * peak((x - center) / 58) +
          53 * peak((x - 145 + 42 * cos(7 * z + t * 0.45)) / 48) +
          67 * peak((x - 358 - 32 * cos(z * 8 + t * 0.7)) / 36);
        const texture = 1 + 0.29 * sin(a + 3 * z + t) + 0.13 * cos(a * 2.6 + z * 5 - t * 0.6) + 0.06 * sin(5 * a + z - t);
        ctx.lineTo(x, y - shape * texture * scale + 6 * sin(x * 0.029 + z * 12 + t));
      }
      ctx.lineTo(483, 400);
      ctx.fillStyle = "#d7f2e8";
      ctx.fill();
      ctx.lineWidth = 1.22;
      ctx.strokeStyle = "#00765f";
      ctx.stroke();
    }
  }

  const other = window.researchPrint;
  window.researchPrint = (canvas) => {
    const name = canvas.dataset.print;
    if (!["pace", "trajbind", "silo"].includes(name)) return other(canvas);
    const ctx = canvas.getContext("2d");
    ctx.scale(2, 2);
    let renderer = { pace: threads, silo: waves }[name];
    if (!renderer) {
      canvas.style.visibility = "hidden";
      bird()
        .then((draw) => {
          renderer = draw;
          draw(ctx, 0);
          canvas.style.removeProperty("visibility");
        })
        .catch(() => {
          canvas.hidden = true;
        });
      return (time) => {
        if (renderer) renderer(ctx, time);
      };
    }
    return (time) => renderer(ctx, time);
  };
})();

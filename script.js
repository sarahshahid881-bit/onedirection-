const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
let W = canvas.width = innerWidth;
let H = canvas.height = innerHeight;

window.addEventListener('resize', () => {
  W = canvas.width = innerWidth;
  H = canvas.height = innerHeight;
});

/* ---------- FIREWORKS ---------- */
let rockets = [], particles = [], frame = 0;
function rand(min, max) { return Math.random() * (max - min) + min; }

function hsvToRgb(h, s, v) {
  let i = Math.floor(h * 6),
      f = h * 6 - i,
      p = v * (1 - s),
      q = v * (1 - f * s),
      t = v * (1 - (1 - f) * s);
  switch (i % 6) {
    case 0: return `rgba(${v*255|0},${t*255|0},${p*255|0},`;
    case 1: return `rgba(${q*255|0},${v*255|0},${p*255|0},`;
    case 2: return `rgba(${p*255|0},${v*255|0},${t*255|0},`;
    case 3: return `rgba(${p*255|0},${q*255|0},${v*255|0},`;
    case 4: return `rgba(${t*255|0},${p*255|0},${v*255|0},`;
    default: return `rgba(${v*255|0},${p*255|0},${q*255|0},`;
  }
}

function spawnRocket() {
  for (let j = 0; j < 2; j++) {
    rockets.push({
      x: rand(W * 0.1, W * 0.9),
      y: H + 10,
      vx: rand(-0.5, 0.5),
      vy: -rand(6, 9),
      ax: 0, ay: 0.02,
      hue: Math.random(),
      reached: false,
      life: 0
    });
  }
}

function explode(x, y, hue) {
  for (let i = 0; i < rand(80, 140) | 0; i++) {
    const angle = rand(0, Math.PI * 2), speed = rand(1.5, 7);
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      ax: 0, ay: 0.06,
      hue,
      life: rand(80, 160),
      age: 0,
      size: rand(1.6, 3.2)
    });
  }
}

function update() {
  frame++;
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(0, 0, W, H);

  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    r.vx *= 0.998; r.vy += r.ay; r.x += r.vx; r.y += r.vy; r.life++;
    ctx.beginPath(); ctx.fillStyle = '#fff'; ctx.arc(r.x, r.y, 3, 0, Math.PI * 2); ctx.fill();
    for (let t = 0; t < 2; t++) {
      ctx.globalAlpha = 0.7 - t * 0.25;
      ctx.fillStyle = '#fff';
      ctx.fillRect(r.x - r.vx * (t + 1) * 1.5, r.y - r.vy * (t + 1) * 1.5, 2, 2);
      ctx.globalAlpha = 1;
    }
    if (r.vy >= -2 && !r.reached) { r.reached = true; explode(r.x, r.y, r.hue); rockets.splice(i, 1); }
    else if (r.life > 500) rockets.splice(i, 1);
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.vx *= 0.995; p.vy += p.ay; p.x += p.vx; p.y += p.vy; p.age++;
    const alpha = Math.max(0, 1 - p.age / p.life);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = hsvToRgb(p.hue, 0.9, 1) + (0.7 + 0.3 * alpha) + ')';
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
    if (p.age > p.life) particles.splice(i, 1);
  }

  if (frame % 6 === 0) {
    ctx.globalAlpha = 0.06;
    ctx.fillStyle = '#fff';
    ctx.fillRect(rand(0, W), rand(0, H * 0.6), 2, 2);
    ctx.globalAlpha = 1;
  }

  requestAnimationFrame(update);
}

setInterval(spawnRocket, 300);
update();

/* ---------- TEXT ANIMATION ---------- */
const quoteEl = document.getElementById('quote');
const hbEl = document.getElementById('hb');

setTimeout(() => { quoteEl.classList.add('show'); }, 500);
setTimeout(() => { hbEl.classList.add('show'); }, 1500);

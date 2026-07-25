/* ============================================================
   APP.JS — ANIMATIONS & INTERACTIONS
   Baby Boy 21st Day Celebration — The Mishra Family
   ============================================================ */

// ============================
// FLOATING BALLOONS
// ============================
const BALLOON_COLORS = [
  { body: '#48CAE4', shine: '#ADE8F4', string: '#0077B6' }, // blue
  { body: '#F4C55A', shine: '#FAE09A', string: '#C9922E' }, // gold
  { body: '#FFADB0', shine: '#FFD6D8', string: '#D4666A' }, // pink
  { body: '#90E0EF', shine: '#CAF0F8', string: '#48CAE4' }, // light blue
  { body: '#C77DFF', shine: '#E0AAFF', string: '#9D4EDD' }, // purple
  { body: '#CAFFBF', shine: '#DDFFD9', string: '#55A630' }, // mint green
  { body: '#FFEEAA', shine: '#FFF5CC', string: '#D4AA00' }, // pale yellow
];

function createBalloonSVG(color, size) {
  const r = size / 2;
  const w = size;
  const h = size * 1.25;
  return `<svg width="${w}" height="${h + 60}" viewBox="0 0 ${w} ${h + 60}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="bg_${Math.random().toString(36).substr(2,5)}" cx="35%" cy="30%" r="65%">
        <stop offset="0%" stop-color="${color.shine}" stop-opacity="1"/>
        <stop offset="100%" stop-color="${color.body}" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <ellipse cx="${w/2}" cy="${r}" rx="${r}" ry="${r * 1.18}"
      fill="url(#bg_${Math.random().toString(36).substr(2,5)})"
      opacity="0.92"/>
    <ellipse cx="${w * 0.38}" cy="${r * 0.55}" rx="${r * 0.18}" ry="${r * 0.28}"
      fill="${color.shine}" opacity="0.65"/>
    <polygon points="${w/2 - 4},${h} ${w/2 + 4},${h} ${w/2},${h + 8}"
      fill="${color.body}"/>
    <line x1="${w/2}" y1="${h + 8}" x2="${w/2 + 20}" y2="${h + 58}"
      stroke="${color.string}" stroke-width="1.5" opacity="0.6"
      stroke-dasharray="0"
      style="stroke-linecap:round;"/>
  </svg>`;
}

function spawnBalloon() {
  const container = document.getElementById('balloonsContainer');
  const color = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)];
  const size = 50 + Math.random() * 60;
  const left = 2 + Math.random() * 96;
  const duration = 10 + Math.random() * 14;
  const swayDuration = 2 + Math.random() * 2;
  const delay = Math.random() * -duration;

  const div = document.createElement('div');
  div.className = 'balloon';
  div.style.cssText = `
    left: ${left}%;
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
    width: ${size}px;
  `;
  div.innerHTML = `<div style="animation-duration:${swayDuration}s; animation-delay:${delay * 0.5}s;">${createBalloonSVG(color, size)}</div>`;
  div.querySelector('div').style.animation = `swayBalloon ${swayDuration}s ease-in-out infinite alternate`;
  container.appendChild(div);

  // Remove after animation
  setTimeout(() => {
    if (div.parentNode) div.parentNode.removeChild(div);
  }, (duration + Math.abs(delay)) * 1000 + 1000);
}

// Spawn initial balloons and keep spawning
function initBalloons() {
  // Spawn 10 balloons right away
  for (let i = 0; i < 10; i++) spawnBalloon();
  // Keep spawning
  setInterval(spawnBalloon, 1800);
}

// ============================
// PARTICLE CANVAS (stars/glitter)
// ============================
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = 0.5 + Math.random() * 2;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = -0.1 - Math.random() * 0.4;
      this.opacity = 0;
      this.maxOpacity = 0.3 + Math.random() * 0.5;
      this.life = 0;
      this.maxLife = 180 + Math.random() * 180;
      const palette = ['#F4C55A','#48CAE4','#FFADB0','#FFFFFF','#C77DFF','#CAFFBF'];
      this.color = palette[Math.floor(Math.random() * palette.length)];
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;
      if (this.life < 30) this.opacity = (this.life / 30) * this.maxOpacity;
      else if (this.life > this.maxLife - 30) this.opacity = ((this.maxLife - this.life) / 30) * this.maxOpacity;
      else this.opacity = this.maxOpacity;
      if (this.life >= this.maxLife) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
}

// ============================
// CONFETTI BURST ON LOAD
// ============================
function initConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  let confetti = [];
  let active = true;

  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  const colors = ['#F4C55A','#48CAE4','#FFADB0','#C77DFF','#CAFFBF','#FFEEAA','#FAE09A','#ADE8F4'];

  function createConfettiBurst(count) {
    for (let i = 0; i < count; i++) {
      const x = Math.random() * canvas.width;
      const y = -20;
      confetti.push({
        x, y,
        vx: (Math.random() - 0.5) * 6,
        vy: 2 + Math.random() * 4,
        rot: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 8,
        size: 6 + Math.random() * 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
        opacity: 1,
        gravity: 0.08 + Math.random() * 0.05,
      });
    }
  }

  // Initial bursts
  setTimeout(() => createConfettiBurst(80), 300);
  setTimeout(() => createConfettiBurst(60), 1200);
  setTimeout(() => createConfettiBurst(40), 2500);

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti = confetti.filter(c => c.opacity > 0.02 && c.y < canvas.height + 50);
    confetti.forEach(c => {
      c.vy += c.gravity;
      c.x  += c.vx;
      c.y  += c.vy;
      c.rot += c.rotSpeed;
      if (c.y > canvas.height * 0.7) c.opacity -= 0.015;

      ctx.save();
      ctx.globalAlpha = Math.max(0, c.opacity);
      ctx.translate(c.x, c.y);
      ctx.rotate((c.rot * Math.PI) / 180);
      ctx.fillStyle = c.color;
      if (c.shape === 'rect') {
        ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, c.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
    requestAnimationFrame(animateConfetti);
  }
  animateConfetti();
}

// ============================
// COUNTDOWN TIMER
// ============================
function initCountdown() {
  const target = new Date('2026-07-27T12:00:00+05:30');

  function update() {
    const now  = new Date();
    const diff = target - now;

    if (diff <= 0) {
      document.getElementById('countDays').textContent  = '00';
      document.getElementById('countHours').textContent = '00';
      document.getElementById('countMins').textContent  = '00';
      document.getElementById('countSecs').textContent  = '00';
      return;
    }

    const days  = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins  = Math.floor((diff % 3600000) / 60000);
    const secs  = Math.floor((diff % 60000) / 1000);

    function setNum(id, val) {
      const el = document.getElementById(id);
      const str = String(val).padStart(2, '0');
      if (el.textContent !== str) {
        el.style.animation = 'none';
        el.offsetHeight; // reflow
        el.style.animation = '';
        el.textContent = str;
      }
    }

    setNum('countDays',  days);
    setNum('countHours', hours);
    setNum('countMins',  mins);
    setNum('countSecs',  secs);
  }

  update();
  setInterval(update, 1000);
}

// ============================
// SCROLL REVEAL
// ============================
function initScrollReveal() {
  const els = document.querySelectorAll('.animate-slide-up, .animate-float-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

// ============================
// CURSOR SPARKLE
// ============================
function initCursorSparkle() {
  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.7) {
      const sparkle = document.createElement('div');
      sparkle.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        width: 6px; height: 6px;
        border-radius: 50%;
        background: ${['#F4C55A','#48CAE4','#FFADB0','#C77DFF'][Math.floor(Math.random()*4)]};
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        animation: sparkleOut 0.6s ease forwards;
      `;
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 600);
    }
  });

  // Add keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes sparkleOut {
      0%   { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -80%) scale(0); }
    }
  `;
  document.head.appendChild(style);
}

// ============================
// MUSIC NOTE BURST (click anywhere)
// ============================
function initClickBurst() {
  const notes = ['🎵','🎶','💙','💛','⭐','✨','🍼','🎉'];
  document.addEventListener('click', (e) => {
    for (let i = 0; i < 5; i++) {
      const el = document.createElement('div');
      const angle = (Math.random() * 360);
      const dist  = 60 + Math.random() * 60;
      el.textContent = notes[Math.floor(Math.random() * notes.length)];
      el.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        font-size: ${14 + Math.random() * 16}px;
        pointer-events: none;
        z-index: 9999;
        animation: burstOut 0.8s ease forwards;
        --tx: ${Math.cos(angle * Math.PI / 180) * dist}px;
        --ty: ${Math.sin(angle * Math.PI / 180) * dist}px;
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 800);
    }
  });

  const style = document.createElement('style');
  style.textContent = `
    @keyframes burstOut {
      0%   { opacity: 1; transform: translate(0, 0) scale(0.5); }
      60%  { opacity: 1; }
      100% { opacity: 0; transform: translate(var(--tx), var(--ty)) scale(1.2); }
    }
  `;
  document.head.appendChild(style);
}

// ============================
// INIT ALL
// ============================
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initConfetti();
  initBalloons();
  initCountdown();
  initScrollReveal();
  initCursorSparkle();
  initClickBurst();
});

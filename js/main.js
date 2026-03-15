window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;

  if (sessionStorage.getItem('visited')) {
    loader.remove();
  } else {
    sessionStorage.setItem('visited', '1');
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 700);
    }, 1500);
  }
});

const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

const hb = document.getElementById('hamburger');
const mm = document.getElementById('mobile-menu');
if (hb && mm) {
  hb.addEventListener('click', () => {
    const open = hb.classList.toggle('open');
    mm.classList.toggle('open', open);
    hb.setAttribute('aria-expanded', open);
  });
}
function closeMobileMenu() {
  if (hb && mm) {
    hb.classList.remove('open');
    mm.classList.remove('open');
    hb.setAttribute('aria-expanded', 'false');
  }
}

(function () {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  const N = 80, CONN = 115, p = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize, { passive: true });
  resize();

  for (let i = 0; i < N; i++) {
    p.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.4 + 0.4,
      a: Math.random() * 0.4 + 0.1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < N; i++) {
      p[i].x += p[i].vx;
      p[i].y += p[i].vy;
      if (p[i].x < 0 || p[i].x > W) p[i].vx *= -1;
      if (p[i].y < 0 || p[i].y > H) p[i].vy *= -1;

      for (let j = i + 1; j < N; j++) {
        const dx = p[i].x - p[j].x;
        const dy = p[i].y - p[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < CONN) {
          ctx.beginPath();
          ctx.moveTo(p[i].x, p[i].y);
          ctx.lineTo(p[j].x, p[j].y);
          ctx.strokeStyle = 'rgba(0,255,229,' + (1 - d / CONN) * 0.16 + ')';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(p[i].x, p[i].y, p[i].r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,255,229,' + p[i].a + ')';
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const r = document.createElement('span');
    r.classList.add('ripple');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(r);
    setTimeout(() => r.remove(), 700);
  });
});
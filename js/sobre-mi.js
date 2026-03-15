const cio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-target]').forEach(el => {
        const target = +el.dataset.target;
        const suffix = el.dataset.suffix || '';
        const start  = performance.now();
        const dur    = 1200;

        (function step(now) {
          const prog = Math.min((now - start) / dur, 1);
          const ease = prog < 0.5 ? 2 * prog * prog : -1 + (4 - 2 * prog) * prog;
          el.textContent = Math.floor(ease * target) + suffix;
          if (prog < 1) requestAnimationFrame(step);
          else el.textContent = target + suffix;
        })(start);
      });
      cio.disconnect();
    }
  });
}, { threshold: 0.3 });

const statsArea = document.querySelector('.about-right');
if (statsArea) cio.observe(statsArea);

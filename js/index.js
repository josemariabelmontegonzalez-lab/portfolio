(function () {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const phrases = ['Siempre aprendiendo.', 'Siempre construyendo.', 'Siempre curioso.'];
  let pi = 0, ci = 0, del = false;

  function type() {
    const ph = phrases[pi];
    el.textContent = del ? ph.slice(0, ci--) : ph.slice(0, ci++);
    if (!del && ci > ph.length) { del = true; setTimeout(type, 1800); return; }
    if (del && ci < 0)          { del = false; pi = (pi + 1) % phrases.length; }
    setTimeout(type, del ? 40 : 80);
  }
  setTimeout(type, 600);
})();
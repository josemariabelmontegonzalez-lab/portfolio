document.querySelectorAll('.project-card:not(.placeholder)').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const rx = ((e.clientY - rect.top  - rect.height / 2) / (rect.height / 2)) * 6;
    const ry = -((e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2)) * 6;
    card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

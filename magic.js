/* Jeet Celebrations: shared fireflies, scroll reveals and nav state. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // nav turns solid after the first scroll
  const nav = document.getElementById('nav');
  const navState = () => nav && nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', navState, { passive: true }); navState();

  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  window.JeetReveal = root => (root || document).querySelectorAll('.rv:not(.in)').forEach(el => reduce ? el.classList.add('in') : io.observe(el));
  window.JeetReveal();

  // fireflies
  const cv = document.getElementById('flies'); if (!cv) return;
  const cx = cv.getContext('2d');
  let W = 0, H = 0, flies = [], lastY = scrollY;
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    const n = W < 600 ? 16 : 30;
    while (flies.length < n) flies.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .2, r: 1 + Math.random() * 1.6, ph: Math.random() * 6.28, sp: .008 + Math.random() * .02, z: .3 + Math.random() * .9 });
    flies.length = n;
  };
  const draw = () => {
    const dy = scrollY - lastY; lastY = scrollY;
    cx.clearRect(0, 0, W, H);
    for (const f of flies) {
      f.ph += f.sp; f.vx = clamp(f.vx + (Math.random() - .5) * .02, -.4, .4); f.vy = clamp(f.vy + (Math.random() - .5) * .02, -.35, .35);
      f.x += f.vx; f.y += f.vy - dy * f.z * .35;
      if (f.x < -20) f.x = W + 20; if (f.x > W + 20) f.x = -20; if (f.y < -20) f.y = H + 20; if (f.y > H + 20) f.y = -20;
      const a = .25 + .75 * Math.max(0, Math.sin(f.ph));
      const g = cx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 9);
      g.addColorStop(0, `rgba(244,231,176,${.55 * a})`); g.addColorStop(1, 'rgba(244,231,176,0)');
      cx.fillStyle = g; cx.beginPath(); cx.arc(f.x, f.y, f.r * 9, 0, 6.283); cx.fill();
      cx.fillStyle = `rgba(255,248,214,${a})`; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  addEventListener('resize', size); size(); draw();
})();

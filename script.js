document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');

  let w = 0, h = 0;
  let stars = [];
  let items = [];

  const imageSources = [
    "img/Img1.jpg", "img/Img2.jpg", "img/Img3.jpg", "img/Img4.jpg",
    "img/Img5.jpg", "img/Img6.jpg", "img/Img7.jpg", "img/Img8.jpg",
    "img/Img9.jpg", "img/Img10.jpg"
  ];

  const MIN_STARS = window.innerWidth < 600 ? 80 : 160;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = Array.from({ length: MIN_STARS }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 2.2 + 0.2,
      speed: Math.random() * 0.5 + 0.05,
      alpha: Math.random()
    }));
  }

  function drawBackground() {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#3a006a');
    g.addColorStop(1, '#140028');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  function drawStars() {
    ctx.globalCompositeOperation = 'lighter';
    for (const s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${200 + Math.random() * 55}, ${200 + Math.random() * 55}, 255, ${s.alpha})`;
      ctx.fill();
      s.y -= s.speed;
      if (s.y < -5) s.y = h + 5;
      s.alpha = 0.4 + 0.6 * Math.abs(Math.sin((Date.now() * 0.001) + s.x));
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawItems() {
    for (const it of items) {
      ctx.save();
      ctx.globalAlpha = it.opacity ?? 0.9;
      ctx.drawImage(it.img, it.x, it.y, it.size, it.size);
      ctx.restore();

      it.y -= it.speed;
      if (it.y + it.size < -10) {
        it.y = h + Math.random() * h;
        it.x = Math.random() * Math.max(w - it.size, 1);
      }
    }
  }

  async function preloadImages(srcs) {
    const results = await Promise.all(srcs.map(loadImage));
    return results.filter(r => r.ok).map(r => r.img);
  }

  function loadImage(src) {
    return new Promise(resolve => {
      const img = new Image();
      if (/^https?:\/\//i.test(src)) img.crossOrigin = 'anonymous';
      img.onload = () => resolve({ ok: true, src, img });
      img.onerror = e => resolve({ ok: false, src, err: e });
      img.src = src;
    });
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    drawBackground();
    drawStars();
    drawItems();
    requestAnimationFrame(animate);
  }

  async function init() {
    resize();
    drawBackground();
    animate();

    const loadedImgs = await preloadImages(imageSources);
    items = loadedImgs.map(img => ({
      img,
      x: Math.random() * w,
      y: h + Math.random() * h,
      size: 80 + Math.random() * 60,
      speed: 0.25 + Math.random() * 0.5,
      opacity: 0.95
    }));
  }

  init();
  window.addEventListener('resize', () => { resize(); drawBackground(); });

  const nao = document.getElementById('nao');
  if (nao) {
    nao.addEventListener('mouseover', () => {
      const x = Math.random() * (window.innerWidth - 120);
      const y = Math.random() * (window.innerHeight - 80);
      nao.style.position = 'absolute';
      nao.style.left = `${x}px`;
      nao.style.top = `${y}px`;
    });
  }

  const music = document.getElementById('bgMusic');
  if (music) {
    music.volume = 0.3;
    document.addEventListener('click', () => {
      music.play().catch(() => {});
      music.volume = 0.4;
    }, { once: true });
  }

  const sim = document.getElementById('sim');
  if (sim) {
    sim.addEventListener('click', () => {
      window.open(
        "https://www.canva.com/design/DAGzp_OjxMA/x55MeMC0iEudZRJdWMjkfg/edit?utm_content=DAGzp_OjxMA&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
        "_blank"
      );
    });
  }
});

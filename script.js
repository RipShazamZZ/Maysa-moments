// script.js
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('stars');
  if (!canvas) return console.error('Canvas #stars não encontrado');
  const ctx = canvas.getContext('2d');

  let w = 0, h = 0;
  let stars = [];
  let items = [];
  const MIN_STARS = 140;

  // --- Caminhos das imagens ---
  const imageSources = [
    "Img1.jpg", "Img2.jpg", "Img3.jpg", "Img4.jpg", "Img5.jpg",
    "Img6.jpg", "Img7.jpg", "Img8.jpg", "Img9.jpg", "Img10.jpg"
  ];

  // Ajusta tamanho e cria estrelas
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
    items.forEach(it => {
      it.x = Math.random() * Math.max(w - it.size, 0);
      it.y = h + Math.random() * h;
    });
  }

  // Carrega uma imagem individualmente e adiciona quando pronta
  function loadImage(src) {
    return new Promise(resolve => {
      const img = new Image();
      if (/^https?:\/\//i.test(src)) img.crossOrigin = 'anonymous';
      img.onload = () => resolve({ ok: true, src, img });
      img.onerror = e => resolve({ ok: false, src, err: e });
      img.src = src;
    });
  }

  // Fundo e estrelas
  function drawStars() {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#3a006a');
    g.addColorStop(1, '#140028');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = 'lighter';
    for (const s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${Math.max(0.05, s.alpha)})`;
      ctx.fill();
      s.y -= s.speed;
      if (s.y < -5) s.y = h + 5;
      s.alpha = 0.4 + 0.6 * Math.abs(Math.sin((Date.now() * 0.001) + s.x));
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  // Desenha imagens
  function drawItems() {
    for (const it of items) {
      ctx.save();
      ctx.globalAlpha = it.opacity ?? 0.9;
      if (it.img) {
        ctx.drawImage(it.img, it.x, it.y, it.size, it.size);
      } else {
        ctx.fillStyle = it.color || 'rgba(255,255,255,0.1)';
        roundRect(ctx, it.x, it.y, it.size, it.size, 12, true, false);
      }
      ctx.restore();

      it.y -= it.speed;
      if (it.y + it.size < -10) {
        it.y = h + Math.random() * h;
        it.x = Math.random() * Math.max(w - it.size, 1);
      }
    }
  }

  // Desenho de retângulo arredondado
  function roundRect(ctx, x, y, width, height, radius, fill, stroke) {
    if (typeof stroke === 'undefined') stroke = true;
    if (typeof radius === 'undefined') radius = 5;
    if (typeof radius === 'number') radius = { tl: radius, tr: radius, br: radius, bl: radius };
    ctx.beginPath();
    ctx.moveTo(x + radius.tl, y);
    ctx.lineTo(x + width - radius.tr, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius.tr);
    ctx.lineTo(x + width, y + height - radius.br);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius.br, y + height);
    ctx.lineTo(x + radius.bl, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius.bl);
    ctx.lineTo(x, y + radius.tl);
    ctx.quadraticCurveTo(x, y, x + radius.tl, y);
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  }

  // Loop de animação
  function animate() {
    ctx.clearRect(0, 0, w, h);
    drawStars();
    drawItems();
    requestAnimationFrame(animate);
  }

  // Início
  resize();
  animate();

  // Carregamento progressivo de imagens
  imageSources.forEach(src => {
    loadImage(src).then(r => {
      if (r.ok && r.img) {
        const size = Math.min(140, 80 + Math.random() * 70);
        items.push({
          img: r.img,
          x: Math.random() * Math.max(w - size, 1),
          y: h + Math.random() * h,
          size,
          speed: 0.25 + Math.random() * 0.5,
          opacity: 0.95
        });
      } else {
        console.warn('Falha ao carregar imagem:', r.src);
      }
    });
  });

  window.addEventListener('resize', resize);

  // Botão "não" — agora sem sumir da tela
  const nao = document.getElementById('nao');
  if (nao) {
    nao.addEventListener('mouseover', () => {
      const buttonWidth = nao.offsetWidth;
      const buttonHeight = nao.offsetHeight;
      const maxX = window.innerWidth - buttonWidth - 20;
      const maxY = window.innerHeight - buttonHeight - 20;
      const x = Math.random() * maxX;
      const y = Math.random() * maxY;

      nao.style.position = 'absolute';
      nao.style.left = `${x}px`;
      nao.style.top = `${y}px`;
    });
  }

  // Música de fundo
  const music = document.getElementById('bgMusic');
  if (music) {
    music.volume = 0.3;
    document.addEventListener('click', () => {
      music.play().catch(() => {});
    }, { once: true });
  }
});

// Botão “Sim 💜”
const sim = document.getElementById('sim');
if (sim) {
  sim.addEventListener('click', () => {
    window.open(
      "https://www.canva.com/design/DAGzp_OjxMA/x55MeMC0iEudZRJdWMjkfg/edit?utm_content=DAGzp_OjxMA&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
      "_blank"
    );
  });
            }

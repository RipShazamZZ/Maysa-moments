// script.js
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('stars');
  if (!canvas) return console.error('Canvas #stars não encontrado');
  const ctx = canvas.getContext('2d');

  let w = 0, h = 0;
  let stars = [];
  let items = []; // items desenhados (imagens carregadas)
  const MIN_STARS = 140;

  // --- Troque/confirme aqui os caminhos das suas imagens ---
  const imageSources = [
    "Img1.jpg", "Img2.jpg", "Img3.jpg", "Img4.jpg", "Img5.jpg",
    "Img6.jpg", "Img7.jpg", "Img8.jpg", "Img9.jpg", "Img10.jpg"
    // Ou links absolutos: "https://i.imgur.com/abc.jpg"
  ];

  // Ajusta tamanho do canvas e (re)cria estrelas
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = [];
    for (let i = 0; i < MIN_STARS; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 2.2 + 0.2,
        speed: Math.random() * 0.6 + 0.05,
        alpha: Math.random()
      });
    }
    // se já houver items (imagens) reposiciona dentro da nova tela
    items.forEach(it => {
      it.x = Math.random() * Math.max(w - it.size, 0);
      it.y = h + Math.random() * h;
    });
  }

  // Preload de imagens (retorna Promise que resolve com resultados)
  function preloadAll(srcList) {
    const promises = srcList.map(src => new Promise(resolve => {
      const img = new Image();
      // Se for link externo, tente setar crossOrigin — pode falhar se o host bloquear
      if (/^https?:\/\//i.test(src)) img.crossOrigin = 'anonymous';
      img.onload = () => resolve({ ok: true, src, img });
      img.onerror = (e) => resolve({ ok: false, src, err: e });
      img.src = src;
    }));
    return Promise.all(promises);
  }

  // Desenha fundo gradiente e estrelas
  function drawStars() {
    // Fundo
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#3a006a');
    g.addColorStop(1, '#140028');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Estrelas
    for (const s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${Math.max(0.05, s.alpha)})`;
      ctx.fill();
      s.y -= s.speed;
      if (s.y < -5) s.y = h + 5;
      // pulsar
      s.alpha = 0.4 + 0.6 * Math.abs(Math.sin((Date.now() * 0.001) + s.x));
    }
  }

  // Desenha imagens; se item.img for null desenha um placeholder
  function drawItems() {
    for (const it of items) {
      ctx.save();
      ctx.globalAlpha = it.opacity ?? 0.9;
      if (it.img) {
        ctx.drawImage(it.img, it.x, it.y, it.size, it.size);
      } else {
        // placeholder (coração estilizado)
        ctx.fillStyle = it.color || 'rgba(255,255,255,0.12)';
        roundRect(ctx, it.x, it.y, it.size, it.size, 12, true, false);
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.font = `${Math.max(12, it.size * 0.12)}px sans-serif`;
        ctx.fillText('Foto', it.x + it.size * 0.12, it.y + it.size * 0.6);
      }
      ctx.restore();

      // movimento para cima
      it.y -= it.speed;
      // quando sair do topo, reaparece embaixo
      if (it.y + it.size < -10) {
        it.y = h + Math.random() * h;
        it.x = Math.random() * Math.max(w - it.size, 1);
      }
    }
  }

  // Desenhinho util: rect arredondado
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

  // Loop principal
  function animate() {
    ctx.clearRect(0, 0, w, h);
    drawStars();
    drawItems();
    requestAnimationFrame(animate);
  }

  // --- Início: preload + setup ---
  // 1) ajusta canvas tamanho agora
  resize();
  // 2) start do loop de animação (estrelas já vão aparecer)
  animate();

  // 3) preload imagens; quando terminar, cria items com img ou placeholder
  preloadAll(imageSources).then(results => {
    let loadedCount = 0;
    results.forEach(r => {
      if (r.ok && r.img) {
        loadedCount++;
        // normaliza tamanho ao carregado (mantém quadrado)
        const size = Math.min(140, 80 + Math.random() * 70);
        items.push({
          img: r.img,
          x: Math.random() * Math.max(w - size, 1),
          y: h + Math.random() * h,
          size,
          speed: 0.2 + Math.random() * 0.6,
          opacity: 0.9
        });
      } else {
        console.warn('Falha ao carregar imagem:', r.src);
      }
    });

    if (loadedCount === 0) {
      console.warn('Nenhuma imagem carregou. Verifique caminhos/nomes/CORS. Mostrando placeholders.');
      // cria placeholders visuais para testar
      for (let i = 0; i < Math.min(8, imageSources.length); i++) {
        const size = 90 + Math.random() * 60;
        items.push({
          img: null,
          x: Math.random() * Math.max(w - size, 1),
          y: h + Math.random() * h,
          size,
          speed: 0.25 + Math.random() * 0.5,
          opacity: 0.6,
          color: `rgba(255,255,255,0.06)`
        });
      }
    }
  });

  // eventos
  window.addEventListener('resize', resize);

  // botão "não" que foge (mantive)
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

  // música de fundo (mantém)
  const music = document.getElementById('bgMusic');
  if (music) {
    music.volume = 0.3;
    document.addEventListener('click', () => {
      music.play().catch(() => {});
    }, { once: true });
  }

}); 
// === Botão “Sim 💜” que abre o link ===
const sim = document.getElementById('sim');
if (sim) {
  sim.addEventListener('click', (event) => {
    event.preventDefault(); // evita conflito com <a>
    window.open(
      "https://www.canva.com/design/DAGzp_OjxMA/x55MeMC0iEudZRJdWMjkfg/edit?utm_content=DAGzp_OjxMA&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
      "_blank" // abre em nova aba
    );
  });
}// fim DOMContentLoaded

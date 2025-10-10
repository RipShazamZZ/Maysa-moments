// Cria o fundo de estrelas cintilantes em movimento
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];
let w, h;

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  stars = [];
  for (let i = 0; i < 150; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 2,
      speed: Math.random() * 0.5 + 0.1,
      alpha: Math.random()
    });
  }
}

function drawStars() {
  ctx.clearRect(0, 0, w, h);
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, '#3a006a');
  gradient.addColorStop(1, '#140028');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  for (const star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
    ctx.fill();
    star.y -= star.speed;
    if (star.y < 0) star.y = h;
    star.alpha = 0.5 + 0.5 * Math.sin(Date.now() * 0.002 + star.x);
  }

  requestAnimationFrame(drawStars);
}

window.addEventListener('resize', resize);
resize();
drawStars();

// Botão "não" que foge
const nao = document.getElementById('nao');
nao.addEventListener('mouseover', () => {
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 80);
  nao.style.position = 'absolute';
  nao.style.left = `${x}px`;
  nao.style.top = `${y}px`;
  // Controla volume suave e início automático
const music = document.getElementById('bgMusic');
music.volume = 0.3; // volume de 0 a 1

// tenta tocar a música automaticamente (alguns navegadores pedem interação)
document.addEventListener('click', () => {
  music.play().catch(() => {});
}, { once: true });
});

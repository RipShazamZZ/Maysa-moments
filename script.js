const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');

let stars = [];
let images = [];
let w, h;

// === Imagens que vão subir ===
const imageSources = [
  "img1.jpg", "img2.jpg", "img3.jpg", "img4.jpg", "img5.jpg",
  "img6.jpg", "img7.jpg", "img8.jpg", "img9.jpg", "img10.jpg"
];

// Carregar imagens
function loadImages() {
  for (const src of imageSources) {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      images.push({
        img,
        x: Math.random() * w,
        y: h + Math.random() * h, // começam fora da tela
        speed: Math.random() * 0.5 + 0.2,
        size: 80 + Math.random() * 40,
        opacity: Math.random() * 0.7 + 0.3
      });
    };
  }
}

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
  // Fundo
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, '#3a006a');
  gradient.addColorStop(1, '#140028');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  // Desenhar estrelas
  for (const star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
    ctx.fill();
    star.y -= star.speed;
    if (star.y < 0) star.y = h;
    star.alpha = 0.5 + 0.5 * Math.sin(Date.now() * 0.002 + star.x);
  }
}

function drawImages() {
  for (const item of images) {
    ctx.globalAlpha = item.opacity;
    ctx.drawImage(item.img, item.x, item.y, item.size, item.size);
    ctx.globalAlpha = 1.0;

    item.y -= item.speed;
    if (item.y + item.size < 0) {
      item.y = h + Math.random() * h;
      item.x = Math.random() * w;
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, w, h);
  drawStars();
  drawImages();
  requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);
resize();
loadImages();
animate();

// === Botão “não” que foge ===
const nao = document.getElementById('nao');
nao.addEventListener('mouseover', () => {
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 80);
  nao.style.position = 'absolute';
  nao.style.left = `${x}px`;
  nao.style.top = `${y}px`;
});

// === Música de fundo ===
const music = document.getElementById('bgMusic');
music.volume = 0.3;
document.addEventListener('click', () => {
  music.play().catch(() => {});
}, { once: true });
// === Botão “Sim 💜” que abre o link ===
const sim = document.getElementById('sim');
sim.addEventListener('click', (event) => {
  event.preventDefault(); // evita travar o redirecionamento se o botão estiver dentro de um <a>
  window.open(
    "https://www.canva.com/design/DAGzp_OjxMA/x55MeMC0iEudZRJdWMjkfg/edit?utm_content=DAGzp_OjxMA&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    "_blank" // abre em nova aba
  );
});

const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [], photos = [];
let w, h;

// 🖼️ Suas imagens (substitua pelos nomes/links reais)
const imageSources = [
  "img1.jpg", "img2.jpg", "img3.jpg", "img4.jpg", "img5.jpg",
  "img6.jpg", "img7.jpg", "img8.jpg", "img9.jpg", "img10.jpg"
];

const loadedImages = [];

function preloadImages(callback) {
  let loaded = 0;
  for (let src of imageSources) {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      loadedImages.push(img);
      loaded++;
      if (loaded === imageSources.length) callback();
    };
  }
}

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  stars = [];
  photos = [];

  for (let i = 0; i < 150; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 2,
      speed: Math.random() * 0.5 + 0.1,
      alpha: Math.random()
    });
  }

  for (let i = 0; i < loadedImages.length; i++) {
    photos.push({
      img: loadedImages[i],
      x: Math.random() * w,
      y: h + Math.random() * h,
      size: 100 + Math.random() * 50,
      speed: 0.2 + Math.random() * 0.3,
      opacity: 0.8
    });
  }
}

function drawScene() {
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

  for (const photo of photos) {
    ctx.globalAlpha = photo.opacity;
    ctx.drawImage(photo.img, photo.x, photo.y, photo.size, photo.size);
    ctx.globalAlpha = 1.0;
    photo.y -= photo.speed;
    if (photo.y + photo.size < 0) {
      photo.y = h + Math.random() * h;
      photo.x = Math.random() * w;
    }
  }

  requestAnimationFrame(drawScene);
}

// Botão “não” que foge
const nao = document.getElementById('nao');
nao.addEventListener('mouseover', () => {
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 80);
  nao.style.position = 'absolute';
  nao.style.left = `${x}px`;
  nao.style.top = `${y}px`;
});

// Música de fundo
const music = document.getElementById('bgMusic');
music.volume = 0.3;
document.addEventListener('click', () => {
  music.play().catch(() => {});
}, { once: true });

// Inicia tudo
preloadImages(() => {
  resize();
  drawScene();
});
window.addEventListener('resize', resize);

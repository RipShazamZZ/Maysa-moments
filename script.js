const LINK_CANVA = 'https://www.canva.com/design/DAGzp_OjxMA/x55MeMC0iEudZRJdWMjkfg/edit?utm_content=DAGzp_OjxMA&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton';

const botaoSim = document.getElementById('sim');
const botaoNao = document.getElementById('nao');
const container = document.getElementById('container');

botaoSim.addEventListener('click', () => {
  window.open(LINK_CANVA, '_blank');
});

function moverBotao() {
  const contRect = container.getBoundingClientRect();
  const btnW = botaoNao.offsetWidth;
  const btnH = botaoNao.offsetHeight;
  const minX = 0;
  const maxX = Math.max(0, contRect.width - btnW);
  const minY = 0;
  const maxY = Math.max(0, contRect.height - btnH);
  const novaX = Math.random() * (maxX - minX) + minX;
  const novaY = Math.random() * (maxY - minY) + minY;
  botaoNao.style.left = ${novaX + btnW/2}px;
  botaoNao.style.top  = ${novaY + btnH/2}px;
  botaoNao.style.transform = 'translate(-50%,-50%)';
}

botaoNao.addEventListener('pointerenter', moverBotao);
botaoNao.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moverBotao();
}, {passive: false});
js
botaoNao.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moverBotao();
});

botaoNao.addEventListener('click', (e) => {
  e.preventDefault();
  moverBotao();
});

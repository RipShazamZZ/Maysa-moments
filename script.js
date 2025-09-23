js
const botaoNao = document.getElementById('nao');

const move = () => {
    const x = Math.random() * (window.innerWidth - botaoNao.offsetWidth);
    const y = Math.random() * (window.innerHeight - botaoNao.offsetHeight);
    botaoNao.style.position = 'absolute';
    botaoNao.style.left = `${x}px`;
    botaoNao.style.top = `${y}px`;
}

botaoNao.addEventListener("click", move);
botaoNao.addEventListener("mouseover", move);
 

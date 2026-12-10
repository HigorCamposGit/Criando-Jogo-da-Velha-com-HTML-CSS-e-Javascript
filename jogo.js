const jogadorSelecionado = document.getElementById('jogador-selecionado');
const vencedorSelecionado = document.getElementById('vencedor-selecionado');
const tabuleiro = document.getElementById('tabuleiro');

const SIMBOLO_X = '❌';
const SIMBOLO_O = '⭕';

const SEQUENCIAS_VITORIOSAS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

let estadoTabuleiro = Array(9).fill(null);
let jogadorAtual = SIMBOLO_X;
let vencedor = null;
let jogoEncerrado = false;
let elementosQuadrados = [];

function criarTabuleiro() {
    if (!tabuleiro) return;
    tabuleiro.innerHTML = '';
    elementosQuadrados = [];

    for (let i = 0; i < 9; i++) {
        const quadrado = document.createElement('div');
        quadrado.classList.add('quadrado');
        quadrado.dataset.indice = String(i);
        quadrado.addEventListener('click', () => lidarComClique(i));
        tabuleiro.appendChild(quadrado);
        elementosQuadrados.push(quadrado);
    }
}

function atualizarInterface() {
    for (let i = 0; i < 9; i++) {
        const celula = elementosQuadrados[i];
        const valor = estadoTabuleiro[i];
        const ocupado = Boolean(valor);

        celula.textContent = ocupado ? valor : '';
        celula.classList.toggle('quadrado-escolhido', ocupado);
    }

    jogadorSelecionado.textContent = jogoEncerrado ? '' : jogadorAtual;
    vencedorSelecionado.textContent = vencedor ? vencedor : '';
}

function verificarVencedor() {
    for (const [a, b, c] of SEQUENCIAS_VITORIOSAS) {
        const primeiro = estadoTabuleiro[a];
        if (primeiro && primeiro === estadoTabuleiro[b] && primeiro === estadoTabuleiro[c]) {
            elementosQuadrados[a].classList.add('quadrado-vencedor');
            elementosQuadrados[b].classList.add('quadrado-vencedor');
            elementosQuadrados[c].classList.add('quadrado-vencedor');
            return primeiro;
        }
    }
    return null;
}

function verificarEmpate() {
    return estadoTabuleiro.every((celula) => celula !== null);
}

function lidarComClique(indice) {
    if (jogoEncerrado || estadoTabuleiro[indice] !== null) {
        return;
    }

    estadoTabuleiro[indice] = jogadorAtual;

    const ganhador = verificarVencedor();
    if (ganhador) {
        vencedor = ganhador;
        jogoEncerrado = true;
        atualizarInterface();
        return;
    }

    if (verificarEmpate()) {
        vencedor = 'Empate';
        jogoEncerrado = true;
        atualizarInterface();
        return;
    }

    jogadorAtual = jogadorAtual === SIMBOLO_X ? SIMBOLO_O : SIMBOLO_X;
    atualizarInterface();
}

function reiniciar() {
    estadoTabuleiro = Array(9).fill(null);
    jogadorAtual = SIMBOLO_X;
    vencedor = null;
    jogoEncerrado = false;

    for (const celula of elementosQuadrados) {
        celula.classList.remove('quadrado-escolhido');
        celula.classList.remove('quadrado-vencedor');
    }

    atualizarInterface();
}

criarTabuleiro();
reiniciar();
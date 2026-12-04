const botaoMostraPalavras = document.querySelector('#botao-palavrachave');

botaoMostraPalavras.addEventListener('click', mostraPalavrasChave);

function mostraPalavrasChave() {
    // Altera o estilo do botão ao clicar
    botaoMostraPalavras.style.backgroundColor = '#1be5f3';
    botaoMostraPalavras.style.color = '#0b354b';
    botaoMostraPalavras.style.fontSize = '3rem';
    botaoMostraPalavras.style.padding = '1.8rem 3rem';
    botaoMostraPalavras.style.borderRadius = '2rem';

    // Coleta o texto e processa as palavras-chave
    const texto = document.querySelector('#entrada-de-texto').value;
    const campoResultado = document.querySelector('#resultado-palavrachave');
    const palavrasChave = processaTexto(texto);

    // Exibe na tela separado por vírgula e espaço
    campoResultado.textContent = palavrasChave.join(', ');
}

function processaTexto(texto) {
    // Quebra o texto usando regex Unicode (remove pontuações e espaços extras, mantendo acentos)
    let palavras = texto.split(/\P{L}+/u);
    
    // Remove as palavras repetidas usando o Set e devolve em formato de array
    const palavrasUnicas = new Set(palavras);
    return [...palavrasUnicas];
}
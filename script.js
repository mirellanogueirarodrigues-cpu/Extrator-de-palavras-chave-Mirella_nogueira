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
    // O \P{L}+ já remove números, espaços e pontuações, deixando só letras.
    // O .filter(Boolean) limpa eventuais espaços vazios caso o texto termine com número (ex: "456")
    let palavras = texto.split(/\P{L}+/u).filter(Boolean);
    
    const palavrasUnicas = new Set(palavras);
    return [...palavrasUnicas];
}
const botaoMostraPalavras = document.querySelector('#botao-palavrachave');

botaoMostraPalavras.addEventListener('click', mostraPalavrasChave);

function mostraPalavrasChave() {
    // Altera o estilo do botão ao clicar
    botaoMostraPalavras.style.backgroundColor = '#1be5f3';
    botaoMostraPalavras.style.color = '#0b354b';
    botaoMostraPalavras.style.fontSize = '3rem';
    botaoMostraPalavras.style.padding = '1.8rem 3rem';
    botaoMostraPalavras.style.borderRadius = '2rem';

    // Coleta o texto e separa as palavras
    const texto = document.querySelector('#entrada-de-texto').value;
    const campoResultado = document.querySelector('#resultado-palavrachave');
    const palavras = texto.split(" ");
    
    // Remove as palavras repetidas usando o Set
    const palavrasDuplicadas = new Set(palavras);
    
    // Converte o Set de volta para array ([...]) para poder usar o .join(', ')
    campoResultado.textContent = [...palavrasDuplicadas].join(', ');
}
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
    // Separa as palavras removendo pontuações, números e espaços vazios
    let palavras = texto.split(/\P{L}+/u).filter(Boolean);
    
    // Conta quantas vezes cada palavra aparece no texto
    let frequencias = {};
    for (let i of palavras) {
        frequencias[i] = 0;
        for (let j of palavras) {
            if (i == j) {
                frequencias[i]++;
            }
        }
    }
    
    // Exibe a contagem completa no console (F12)
    console.log(frequencias);
    
    // Mantém o retorno sem palavras duplicadas para exibir na tela
    const palavrasUnicas = new Set(palavras);
    return [...palavrasUnicas];
}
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

    // Exibe na tela as 10 palavras mais frequentes separadas por vírgula
    campoResultado.textContent = palavrasChave.join(', ');
}

function processaTexto(texto) {
    let palavras = texto.split(/\P{L}+/u).filter(Boolean);

    // Conta quantas palavras ruins existem no texto antes de removê-las
    const totalRuins = contaPalavrasRuinsRemovidas(palavras);
    console.log("Total de palavras ruins removidas:", totalRuins);

    // Padroniza todas as palavras para minúsculas
    for (let i in palavras) {
        palavras[i] = palavras[i].toLowerCase();
    }

    // Remove palavras curtas (<= 2 letras) e palavras irrelevantes
    palavras = tiraPalavrasRuins(palavras);

    const frequencias = contaFrequencias(palavras);
    let ordenadas = Object.keys(frequencias).sort(ordenaPalavra);

    function ordenaPalavra(p1, p2) {
        return frequencias[p2] - frequencias[p1];
    }

    return ordenadas.slice(0, 10);
}

function contaFrequencias(palavras) {
    let frequencias = {};
    for (let i of palavras) {
        frequencias[i] = 0;
        for (let j of palavras) {
            if (i == j) {
                frequencias[i]++;
            }
        }
    }
    return frequencias;
}

function tiraPalavrasRuins(palavras) {
    const PALAVRAS_RUINS = new Set(["para", "uma", "nós"]);
    const palavrasBoas = [];
    for (let palavra of palavras) {
        if (!PALAVRAS_RUINS.has(palavra) && palavra.length > 2) {
            palavrasBoas.push(palavra);
        }
    }
    return palavrasBoas;
}

// Função do desafio: converte para minúsculas e conta quantas palavras estão na lista de palavras ruins
function contaPalavrasRuinsRemovidas(palavras) {
    const PALAVRAS_RUINS = new Set(["para", "uma", "nós"]);
    let contador = 0;

    for (let palavra of palavras) {
        const palavraMinuscula = palavra.toLowerCase();
        if (PALAVRAS_RUINS.has(palavraMinuscula)) {
            contador++;
        }
    }

    return contador;
}
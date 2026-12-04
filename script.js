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

    // Exibe na tela as palavras filtradas mais frequentes separadas por vírgula
    campoResultado.textContent = palavrasChave.join(', ');
}

function processaTexto(texto) {
    let palavras = texto.split(/\P{L}+/u).filter(Boolean);
    
    // Lista específica de palavras-chave permitidas no filtro
    const listaPalavrasChave = ['JavaScript', 'Start', 'código', 'projeto', 'tecnologia'];
    
    // Filtra apenas as palavras do texto que estão na lista usando .includes()
    const palavrasFiltradas = filtraPalavrasChave(palavras, listaPalavrasChave);

    const frequencias = contaFrequencias(palavrasFiltradas);
    let ordenadas = Object.keys(frequencias).sort(ordenaPalavra);

    function ordenaPalavra(p1, p2) {
        return frequencias[p2] - frequencias[p1];
    }

    console.log("Palavras filtradas e ordenadas:", ordenadas);
    return ordenadas.slice(0, 10);
}

// Nova função que verifica quais palavras do texto estão na lista usando .includes()
function filtraPalavrasChave(palavras, listaPermitida) {
    let resultado = [];
    for (let palavra of palavras) {
        if (listaPermitida.includes(palavra)) {
            resultado.push(palavra);
        }
    }
    return resultado;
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
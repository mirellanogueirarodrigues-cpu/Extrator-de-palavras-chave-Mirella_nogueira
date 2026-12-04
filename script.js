import { PALAVRAS_RUINS } from "./palavrasRuins.js";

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
    
    // Recebe o objeto com os dois grupos separados (Etapa 2)
    const resultadoGrupos = processaTexto(texto);
    const contagemCategorias = contaCategorias(texto);

    // Exibe na tela de forma clara e organizada (usando innerHTML para quebrar linhas)
    campoResultado.innerHTML = `
        <strong>Mais frequentes:</strong> ${resultadoGrupos.maisFrequentes.join(", ") || "Nenhuma"}<br><br>
        <strong>Menos frequentes:</strong> ${resultadoGrupos.menosFrequentes.join(", ") || "Nenhuma"}<br><br>
        <em>*Número de verbos: ${contagemCategorias.verbos}; *Número de substantivos: ${contagemCategorias.substantivos}; *Número de adjetivos: ${contagemCategorias.adjetivos}.</em>
    `;
}

function processaTexto(texto) {
    let palavras = texto.split(/\P{L}+/u).filter(Boolean);

    // Padroniza todas as palavras para minúsculas
    for (let i in palavras) {
        palavras[i] = palavras[i].toLowerCase();
    }

    // Remove palavras curtas (<= 2 letras) e as palavras ruins importadas
    palavras = tiraPalavrasRuins(palavras);

    // ETAPA 1: Une variações de gênero e plural na forma base (ex: aluna, alunos, alunas -> aluno)
    palavras = unePalavrasParecidas(palavras);

    const frequencias = contaFrequencias(palavras);
    let ordenadas = Object.keys(frequencias).sort(ordenaPalavra);

    function ordenaPalavra(p1, p2) {
        return frequencias[p2] - frequencias[p1];
    }

    // ETAPA 2: Divide as palavras-chave em dois grupos (aparecem 2+ vezes vs. aparecem 1 vez)
    const maisFrequentes = [];
    const menosFrequentes = [];

    for (let palavra of ordenadas) {
        if (frequencias[palavra] > 1) {
            maisFrequentes.push(`${palavra} (${frequencias[palavra]}x)`);
        } else {
            menosFrequentes.push(palavra);
        }
    }

    return {
        maisFrequentes: maisFrequentes.slice(0, 10),
        menosFrequentes: menosFrequentes.slice(0, 10)
    };
}

// ETAPA 1: Função que agrupa variações de palavras parecidas
function unePalavrasParecidas(palavras) {
    const mapaBase = {
        "aluna": "aluno",
        "alunos": "aluno",
        "alunas": "aluno",
        "amiga": "amigo",
        "amigos": "amigo",
        "amigas": "amigo",
        "colegas": "colega",
        "projetos": "projeto",
        "atividades": "atividade",
        "dados": "dado",
        "amostras": "amostra",
        "impactos": "impacto"
    };

    const palavrasUnificadas = [];

    for (let palavra of palavras) {
        if (mapaBase[palavra]) {
            palavrasUnificadas.push(mapaBase[palavra]);
        } else {
            palavrasUnificadas.push(palavra);
        }
    }

    return palavrasUnificadas;
}

function contaCategorias(texto) {
    const verbos = new Set(["aprender", "aprendemos", "estudar", "colaborar", "colaborei", "coletamos", "analisamos", "desenvolvemos"]);
    const substantivos = new Set(["amigos", "colega", "projeto", "ciências", "água", "rio", "amizade", "grupo", "equipe", "dados"]);
    const adjetivos = new Set(["incrível", "forte", "local", "boas", "novo", "importante", "legal"]);

    let palavras = texto.split(/\P{L}+/u).filter(Boolean);
    let contadores = {
        verbos: 0,
        substantivos: 0,
        adjetivos: 0
    };

    for (let palavra of palavras) {
        const palavraMinuscula = palavra.toLowerCase();

        if (verbos.has(palavraMinuscula)) {
            contadores.verbos++;
        } else if (substantivos.has(palavraMinuscula)) {
            contadores.substantivos++;
        } else if (adjetivos.has(palavraMinuscula)) {
            contadores.adjetivos++;
        }
    }

    return contadores;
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
    const palavrasBoas = [];
    for (let palavra of palavras) {
        if (!PALAVRAS_RUINS.has(palavra) && palavra.length > 2) {
            palavrasBoas.push(palavra);
        }
    }
    return palavrasBoas;
}

function contaPalavrasRuinsRemovidas(palavras) {
    let contador = 0;

    for (let palavra of palavras) {
        const palavraMinuscula = palavra.toLowerCase();
        if (PALAVRAS_RUINS.has(palavraMinuscula)) {
            contador++;
        }
    }

    return contador;
}
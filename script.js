let cardConteiner = document.querySelector(".card-conteiner");
let inputBusca = document.querySelector("input[type='text']");
let dados = [];

async function carregarDados() {
    // Carrega os dados apenas uma vez para evitar múltiplas requisições
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Erro ao carregar os dados:", error);
        }
    }
}

async function IniciarBusca() {
    await carregarDados();

    const termoBusca = inputBusca.value.toLowerCase();
    const resultados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardConteiner.innerHTML = ""; // Limpa os resultados anteriores
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `<h2>${dado.nome}</h2>
                <p>${dado.data_criacao}</p>
                <p>${dado.descricao}</p>
                <a href=" ${dado.link}>"target="_blank"> Saiba mais</a>`
        cardConteiner.appendChild(article);
    }
}

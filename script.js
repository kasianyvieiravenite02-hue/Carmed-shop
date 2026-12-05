// Carrinho simples usando o armazenamento do navegador.
let carrinho = JSON.parse(localStorage.getItem("carmedCarrinho")) || [];

function salvarCarrinho() {
    localStorage.setItem("carmedCarrinho", JSON.stringify(carrinho));
}

function adicionarCarrinho(nome, preco) {
    carrinho.push({ nome: nome, preco: preco });
    salvarCarrinho();
    atualizarCarrinho();
    alert(nome + " foi adicionado ao carrinho!");
}

function atualizarCarrinho() {
    let lista = document.getElementById("lista-carrinho");
    let quantidade = document.getElementById("quantidade");
    let total = document.getElementById("total");
    let soma = 0;

    if (lista) {
        lista.innerHTML = "";
        for (let i = 0; i < carrinho.length; i++) {
            let item = document.createElement("li");
            item.textContent = carrinho[i].nome + " - R$ " + carrinho[i].preco.toFixed(2).replace(".", ",");
            lista.appendChild(item);
            soma += carrinho[i].preco;
        }
    } else {
        for (let i = 0; i < carrinho.length; i++) soma += carrinho[i].preco;
    }

    if (quantidade) quantidade.textContent = "Produtos: " + carrinho.length;
    if (total) total.textContent = "Total: R$ " + soma.toFixed(2).replace(".", ",");
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    alert("Compra demonstrativa finalizada! Obrigado por visitar a Carmed Shop 💗");
    carrinho = [];
    salvarCarrinho();
    atualizarCarrinho();
}

function enviarMensagem(event) {
    event.preventDefault();
    alert("Mensagem registrada nesta demonstração. Obrigado pelo contato!");
    event.target.reset();
}

atualizarCarrinho();

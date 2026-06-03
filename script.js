// Aguarda todo o HTML da página ser carregado antes de executar o script
document.addEventListener("DOMContentLoaded", function () {
    
    // Seleciona os botões e os cards de conteúdo
    const btnAgrinho = document.getElementById("btn-agrinho");
    const btnAgroforte = document.getElementById("btn-agroforte");
    const cardAgrinho = document.getElementById("card-agrinho");
    const cardAgroforte = document.getElementById("card-agroforte");

    // Função para alternar a exibição dos cards e o estilo dos botões
    function alternarAba(abaAtiva) {
        if (abaAtiva === "agrinho") {
            // Mostra o Agrinho e esconde o Agroforte
            cardAgrinho.style.display = "flex";
            cardAgroforte.style.display = "none";

            // Atualiza o visual dos botões (Ativo vs Inativo)
            btnAgrinho.classList.add("botao-ativo");
            btnAgroforte.classList.remove("botao-ativo");
        } else if (abaAtiva === "agroforte") {
            // Mostra o Agroforte e esconde o Agrinho
            cardAgrinho.style.display = "none";
            cardAgroforte.style.display = "flex";

            // Atualiza o visual dos botões (Ativo vs Inativo)
            btnAgroforte.classList.add("botao-ativo");
            btnAgrinho.classList.remove("botao-ativo");
        }
    }

    // Adiciona os eventos de clique nos botões
    btnAgrinho.addEventListener("click", function () {
        alternarAba("agrinho");
    });

    btnAgroforte.addEventListener("click", function () {
        alternarAba("agroforte");
    });

    // Define o estado inicial da página (mostrando o Agrinho por padrão)
    alternarAba("agrinho");
});
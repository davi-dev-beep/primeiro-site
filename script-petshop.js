/* Arquivo: script-petshop.js 
  Contém a lógica da Calculadora de Banho.
*/

// Objeto que armazena os preços dos serviços.
// Estrutura: {tipo_pet: {porte: preco}}
const precosBanho = {
    cachorro: {
        pequeno: 45.00,
        medio: 65.00,
        grande: 85.00
    },
    gato: {
        pequeno: 60.00,
        medio: 80.00,
        grande: 100.00 // Gatos grandes costumam ser mais caros devido à dificuldade
    }
};

/**
 * Função principal chamada pelo botão no HTML para calcular e exibir o preço.
 */
function calcularPreco() {
    // 1. Acessa o elemento <select> do tipo de pet e pega seu valor.
    const tipoPetElemento = document.getElementById('pet-tipo');
    const tipoSelecionado = tipoPetElemento.value; // 'cachorro' ou 'gato'

    // 2. Acessa o elemento <select> do porte e pega seu valor.
    const portePetElemento = document.getElementById('pet-porte');
    const porteSelecionado = portePetElemento.value; // 'pequeno', 'medio' ou 'grande'

    // 3. Busca o preço no objeto 'precosBanho' usando os valores selecionados.
    let preco;
    
    // Verifica se os valores existem na nossa tabela de preços
    if (precosBanho[tipoSelecionado] && precosBanho[tipoSelecionado][porteSelecionado]) {
        preco = precosBanho[tipoSelecionado][porteSelecionado];
    } else {
        preco = 'Erro: Preço indisponível';
    }

    // 4. Acessa o elemento <div> onde o resultado será exibido.
    const resultadoElemento = document.getElementById('resultado-preco');

    // 5. Exibe o preço no formato de moeda (Real Brasileiro).
    if (typeof preco === 'number') {
        const precoFormatado = preco.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
        resultadoElemento.innerHTML = `O preço do Banho é: ${precoFormatado}`;
    } else {
        resultadoElemento.innerHTML = preco;
    }
}
// --- Script para a Responsividade do Menu Hamburger ---

// 1. Obtém a referência do botão e do menu
const hamburgerBtn = document.getElementById('hamburger-btn');
const mainNav = document.getElementById('main-nav');

// 2. Adiciona um "ouvinte de evento" (event listener) ao botão
hamburgerBtn.addEventListener('click', () => {
    // 3. Quando clicado, alterna a classe 'active' no elemento do menu
    // Se a classe existe, ela é removida; se não existe, ela é adicionada.
    mainNav.classList.toggle('active');
});

// OPCIONAL: Fecha o menu se um link for clicado (útil em Single Page Apps)
const navLinks = document.querySelectorAll('.nav-list a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Verifica se o menu está visível e o esconde
        if (mainNav.classList.contains('active')) {
            mainNav.classList.remove('active');
        }
    });
});
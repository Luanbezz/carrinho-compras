let totalGeral;
limpar();

function adicionar() {
    let produto = document.getElementById('produto').value;
    let nomeProduto = produto.split('-')[0];
    let valorUnitario = produto.split('R$')[1];
    
    // Pegamos o elemento HTML do input, não só o valor
    let inputQuantidade = document.getElementById('quantidade'); 
    let quantidade = inputQuantidade.value;

    // VERIFICAÇÃO DE ERRO
    // Se a quantidade for vazia, zero ou negativa
    if (!quantidade || quantidade <= 0) {
        // Adiciona a classe visual de erro
        inputQuantidade.classList.add('input-erro');
        // Muda o texto de fundo para avisar o usuário
        inputQuantidade.placeholder = "Digite uma quantidade válida";
        // Para a execução da função aqui
        return; 
    }

    // Se passou pela verificação, removemos o erro (caso existisse antes)
    inputQuantidade.classList.remove('input-erro');
    inputQuantidade.placeholder = "100";

    let preco = quantidade * valorUnitario;
    let carrinho = document.getElementById('lista-produtos');
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
        </section>`;

    totalGeral = totalGeral + preco;
    let campoTotal = document.getElementById('valor-total');
    campoTotal.textContent = `R$ ${totalGeral}`;
    
    document.getElementById('quantidade').value = "";
}

function limpar() {
    totalGeral = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent = 'R$ 0';
    
    // Limpa também o input e remove possíveis marcas de erro
    let inputQuantidade = document.getElementById('quantidade');
    inputQuantidade.value = "";
    inputQuantidade.classList.remove('input-erro');
    inputQuantidade.placeholder = "100";
}
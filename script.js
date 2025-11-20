// ======== ADICIONAR PRODUTOS AO CARRINHO ======== //
function adicionarCarrinho(nome, preco, imagem) {
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    carrinho.push({ nome, preco, imagem });
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    atualizarContador();
}

// ======== ATUALIZA O CONTADOR DO CARRINHO ======== //
function atualizarContador() {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const contador = document.getElementById('cart-count');
    if (contador) contador.innerText = carrinho.length;
}

// ======== MOSTRA OS ITENS E SOMA TOTAL ======== //
function mostrarCarrinho() {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const container = document.getElementById('carrinho-itens');
    const total = document.getElementById('total');

    if (!container || !total) return;

    container.innerHTML = '';
    let soma = 0;

    carrinho.forEach((item, index) => {
        soma += item.preco;
        const div = document.createElement('div');
        div.classList.add('item-carrinho');
        div.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}">
            <div class="item-info">
                <strong>${item.nome}</strong><br>
                <span>R$ ${item.preco.toFixed(2)}</span>
            </div>
            <button onclick="removerItem(${index})">❌</button>
        `;
        container.appendChild(div);
    });

    total.innerText = soma.toFixed(2);
}

// ======== REMOVER ITEM DO CARRINHO ======== //
function removerItem(index) {
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    carrinho.splice(index, 1);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    mostrarCarrinho();
    atualizarContador();
}

// ======== LIMPAR CARRINHO ======== //
document.getElementById('limpar')?.addEventListener('click', () => {
    localStorage.removeItem('carrinho');
    mostrarCarrinho();
    atualizarContador();
});

// ======== FINALIZAR COMPRA ======== //
document.getElementById('finalizar')?.addEventListener('click', () => {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    if (carrinho.length === 0) {
        return;
    }
    localStorage.removeItem('carrinho');
    window.location.href = 'index.html';
});

// ======== INICIALIZA ======== //
window.onload = () => {
    atualizarContador();
    mostrarCarrinho();
};

// ======== ADICIONAR PRODUTOS AO CARRINHO ======== //
function adicionarCarrinho(nome, preco, imagem) {
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    carrinho.push({ nome, preco, imagem });
    localStorage.setItem('carrinho', JSON.stringify(carrinho));

    mostrarNotificacao(`${nome} foi adicionado ao carrinho!`);
    atualizarContador();
}

// ======== MOSTRAR NOTIFICAÇÃO BONITA ======== //
function mostrarNotificacao(mensagem) {
    const box = document.getElementById('notificacao');
    if (!box) return;

    box.innerText = mensagem;
    box.classList.add('mostrar');

    setTimeout(() => {
        box.classList.remove('mostrar');
    }, 2500); // desaparece após 2,5 segundos
}

// ======== MOSTRAR NOTIFICAÇÃO BONITA ======== //
function mostrarNotificacao(mensagem, cor = "#8a1f4d") {
    const box = document.getElementById('notificacao');
    if (!box) return;

    box.style.backgroundColor = cor;
    box.innerText = mensagem;
    box.classList.add('mostrar');

    setTimeout(() => {
        box.classList.remove('mostrar');
    }, 2500);
}

// ======== LIMPAR CARRINHO ======== //
document.getElementById('limpar')?.addEventListener('click', () => {
    localStorage.removeItem('carrinho');
    mostrarCarrinho();
    atualizarContador();
    mostrarNotificacao('🗑️ Carrinho limpo com sucesso!', '#555');
});

// ======== FINALIZAR COMPRA ======== //
document.getElementById('finalizar')?.addEventListener('click', () => {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    if (carrinho.length === 0) {
        mostrarNotificacao('⚠️ Seu carrinho está vazio!', '#a83232');
        return;
    }

    mostrarNotificacao('🛍️ Compra finalizada com sucesso!', '#2b8a3e');
    localStorage.removeItem('carrinho');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
});

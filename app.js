// =========================================
// CONFIGURAÇÃO
// =========================================

const STORAGE_KEY = "steak-pedidos";

let pedidos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

let pedidoAtual = {
  nome: "",
  itens: [],
  observacao: "",
  pago: false,
  entregue: false,
  total: 0,
};

let editandoId = null;

// =========================================
// ELEMENTOS
// =========================================

const modal = document.getElementById("modal");

const menuList = document.getElementById("menuList");

const selectedItems = document.getElementById("selectedItems");

const orderTotal = document.getElementById("orderTotal");

const customerName = document.getElementById("customerName");

const observation = document.getElementById("observation");

const isPaid = document.getElementById("isPaid");

const newOrderButton = document.getElementById("newOrderButton");

const closeModal = document.getElementById("closeModal");

const cancelButton = document.getElementById("cancelButton");

// =========================================
// LOCAL STORAGE
// =========================================

function salvarPedidos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pedidos));
}

// =========================================
// MODAL
// =========================================
function abrirModal(titulo = "Novo Pedido") {
  modal.classList.remove("hidden");
  document.querySelector(".modal-header h2").innerText = titulo;
}

function fecharModal() {
  modal.classList.add("hidden");
}

newOrderButton.onclick = () => abrirModal("Novo Pedido");

closeModal.onclick = fecharModal;

cancelButton.onclick = fecharModal;

// =========================================
// RESET FORM
// =========================================

function limparFormulario() {
  pedidoAtual = {
    nome: "",

    itens: [],

    observacao: "",

    pago: false,

    entregue: false,

    total: 0,
  };

  editandoId = null;

  customerName.value = "";

  observation.value = "";

  isPaid.checked = false;

  atualizarListaItens();
}

// =========================================
// CARDÁPIO
// =========================================

function renderizarCardapio() {
  menuList.innerHTML = "";

  CARDAPIO.forEach((categoria) => {
    const titulo = document.createElement("h3");

    titulo.innerText = categoria.categoria;

    titulo.style.margin = "20px 0 10px";

    menuList.appendChild(titulo);

    categoria.itens.forEach((produto) => {
      const div = document.createElement("div");

      div.className = "menu-item";

      div.innerHTML = `

                <div>

                    <strong>${produto.nome}</strong>

                    <br>

                    <small>${dinheiro(produto.preco)}</small>

                </div>

                <button>

                    +

                </button>

            `;

      div.querySelector("button").onclick = () => {
        adicionarItem(produto);
      };

      menuList.appendChild(div);
    });
  });
}

// =========================================
// ADICIONAR ITEM
// =========================================

function adicionarItem(produto) {
  const existente = pedidoAtual.itens.find((item) => item.id === produto.id);

  if (existente) {
    existente.quantidade++;
  } else {
    pedidoAtual.itens.push({
      id: produto.id,

      nome: produto.nome,

      preco: produto.preco,

      quantidade: 1,
    });
  }

  atualizarListaItens();
}

// =========================================
// REMOVER ITEM
// =========================================

function removerItem(id) {
  pedidoAtual.itens = pedidoAtual.itens.filter((item) => item.id !== id);

  atualizarListaItens();
}

// =========================================
// ALTERAR QUANTIDADE
// =========================================

function alterarQuantidade(id, valor) {
  const item = pedidoAtual.itens.find((i) => i.id === id);

  if (!item) return;

  item.quantidade += valor;

  if (item.quantidade <= 0) {
    removerItem(id);

    return;
  }

  atualizarListaItens();
}

// =========================================
// TOTAL
// =========================================

function calcularTotal() {
  pedidoAtual.total = pedidoAtual.itens.reduce((acc, item) => {
    return acc + item.preco * item.quantidade;
  }, 0);

  orderTotal.innerText = dinheiro(pedidoAtual.total);
}

// =========================================
// LISTA DOS ITENS
// =========================================

function atualizarListaItens() {
  selectedItems.innerHTML = "";

  if (pedidoAtual.itens.length === 0) {
    selectedItems.innerHTML = "<small>Nenhum item adicionado.</small>";

    calcularTotal();

    return;
  }

  pedidoAtual.itens.forEach((item) => {
    const div = document.createElement("div");

    div.className = "selected-item";

    div.innerHTML = `

            <div>

                <strong>${item.nome}</strong>

                <br>

                ${dinheiro(item.preco)}

            </div>

            <div style="display:flex;align-items:center;gap:8px;">

                <button class="qty-minus">-</button>

                <strong>${item.quantidade}</strong>

                <button class="qty-plus">+</button>

                <button class="delete-item">

                    🗑

                </button>

            </div>

        `;

    div.querySelector(".qty-minus").onclick = () => {
      alterarQuantidade(item.id, -1);
    };

    div.querySelector(".qty-plus").onclick = () => {
      alterarQuantidade(item.id, 1);
    };

    div.querySelector(".delete-item").onclick = () => {
      removerItem(item.id);
    };

    selectedItems.appendChild(div);
  });

  calcularTotal();
}

// =========================================
// EVENTOS
// =========================================

customerName.addEventListener("input", (e) => {
  pedidoAtual.nome = e.target.value;
});

observation.addEventListener("input", (e) => {
  pedidoAtual.observacao = e.target.value;
});

isPaid.addEventListener("change", (e) => {
  pedidoAtual.pago = e.target.checked;
});

// =========================================
// INICIALIZAÇÃO
// =========================================

renderizarCardapio();

atualizarListaItens();

// =========================================
// SALVAR PEDIDO
// =========================================

const saveOrder = document.getElementById("saveOrder");
const ordersList = document.getElementById("ordersList");

const totalOrders = document.getElementById("totalOrders");
const paidValue = document.getElementById("paidValue");
const pendingValue = document.getElementById("pendingValue");

saveOrder.addEventListener("click", salvarPedido);

function salvarPedido() {
  if (pedidoAtual.nome.trim() === "") {
    alert("Informe o nome do cliente.");
    return;
  }

  if (pedidoAtual.itens.length === 0) {
    alert("Adicione pelo menos um item.");
    return;
  }

  pedidoAtual.nome = customerName.value;
  pedidoAtual.observacao = observation.value;
  pedidoAtual.pago = isPaid.checked;

  calcularTotal();

  if (editandoId) {
    const index = pedidos.findIndex((p) => p.id === editandoId);

    pedidos[index] = {
      ...pedidoAtual,
      id: editandoId,
      horario: pedidos[index].horario,
    };
  } else {
    pedidos.unshift({
      id: Date.now(),

      horario: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),

      ...pedidoAtual,
    });
  }

  salvarPedidos();

  renderizarPedidos();

  atualizarResumo();

  fecharModal();

  limparFormulario();
}

// =========================================
// RESUMO
// =========================================

function atualizarResumo() {
  totalOrders.innerText = pedidos.length;

  let pago = 0;

  let pendente = 0;

  pedidos.forEach((pedido) => {
    if (pedido.pago) pago += pedido.total;
    else pendente += pedido.total;
  });

  paidValue.innerText = dinheiro(pago);

  pendingValue.innerText = dinheiro(pendente);
}

// =========================================
// RENDERIZAR PEDIDOS
// =========================================

function renderizarPedidos(lista = pedidos) {
  ordersList.innerHTML = "";

  if (lista.length === 0) {
    ordersList.innerHTML = `

            <div style="
                text-align:center;
                padding:60px 20px;
                color:#777;
            ">

                <h2>🍔</h2>

                <p>Nenhum pedido cadastrado.</p>

            </div>

        `;

    return;
  }

  lista.forEach((pedido) => {
    const template = document
      .getElementById("orderTemplate")
      .content.cloneNode(true);

    const card = template.querySelector(".order-card");

    if (pedido.entregue) {
      card.classList.add("done");
    }

    template.querySelector(".customer-name").innerText = pedido.nome;

    template.querySelector(".time").innerText = pedido.horario;

    template.querySelector(".total").innerText = dinheiro(pedido.total);

    const status = template.querySelector(".status");

    if (pedido.pago) {
      status.classList.add("paid");

      status.innerText = "✅ Pago";
    } else {
      status.classList.add("pending");

      status.innerText = "❌ Falta pagar";
    }

    const itens = template.querySelector(".items");

    pedido.itens.forEach((item) => {
      const div = document.createElement("div");

      div.className = "item";

      div.innerHTML = `

                <span>

                    ${item.quantidade}x ${item.nome}

                </span>

                <strong>

                    ${dinheiro(item.quantidade * item.preco)}

                </strong>

            `;

      itens.appendChild(div);
    });

    const obs = template.querySelector(".observation");

    if (pedido.observacao.trim() === "") {
      obs.style.display = "none";
    } else {
      obs.innerHTML = `

                <strong>Observação</strong>

                <br><br>

                ${pedido.observacao}

            `;
    }

    // Expandir detalhes

    const details = template.querySelector(".details");

    template.querySelector(".expand").onclick = () => {
      details.classList.toggle("open");
    };

    // Botões serão implementados na Parte 3

    template.querySelector(".togglePaid").dataset.id = pedido.id;
    template.querySelector(".toggleDone").dataset.id = pedido.id;
    template.querySelector(".edit").dataset.id = pedido.id;
    template.querySelector(".delete").dataset.id = pedido.id;

    ordersList.appendChild(template);
  });
}

// =========================================
// CARREGAMENTO INICIAL
// =========================================

renderizarPedidos();

atualizarResumo();

// =========================================
// MARCAR PAGO
// =========================================

document.addEventListener("click", function (e) {
  if (!e.target.classList.contains("togglePaid")) return;

  const id = Number(e.target.dataset.id);

  const pedido = pedidos.find((p) => p.id === id);

  if (!pedido) return;

  pedido.pago = !pedido.pago;

  salvarPedidos();

  atualizarResumo();

  renderizarPedidos();
});

// =========================================
// MARCAR ENTREGUE
// =========================================

document.addEventListener("click", function (e) {
  if (!e.target.classList.contains("toggleDone")) return;

  const id = Number(e.target.dataset.id);

  const pedido = pedidos.find((p) => p.id === id);

  if (!pedido) return;

  pedido.entregue = !pedido.entregue;

  salvarPedidos();

  renderizarPedidos();
});

// =========================================
// EXCLUIR
// =========================================

document.addEventListener("click", function (e) {
  if (!e.target.classList.contains("delete")) return;

  const id = Number(e.target.dataset.id);

  const confirmar = confirm("Deseja excluir este pedido?");

  if (!confirmar) return;

  pedidos = pedidos.filter((p) => p.id !== id);

  salvarPedidos();

  atualizarResumo();

  renderizarPedidos();
});

// =========================================
// EDITAR
// =========================================

document.addEventListener("click", function (e) {
  if (!e.target.classList.contains("edit")) return;

  const id = Number(e.target.dataset.id);

  const pedido = pedidos.find((p) => p.id === id);

  if (!pedido) return;

  editandoId = id;

  pedidoAtual = JSON.parse(JSON.stringify(pedido));

  customerName.value = pedido.nome;

  observation.value = pedido.observacao;

  isPaid.checked = pedido.pago;

  atualizarListaItens();

  abrirModal("Editar Pedido");
});

// =========================================
// PESQUISA
// =========================================

const search = document.getElementById("search");

search.addEventListener("input", function () {
  const texto = this.value.trim().toLowerCase();

  if (texto === "") {
    renderizarPedidos();

    return;
  }

  const filtrados = pedidos.filter((p) => {
    return p.nome.toLowerCase().includes(texto);
  });

  renderizarPedidos(filtrados);
});

// =========================================
// ORDENAÇÃO
// =========================================

const renderizarOriginal = renderizarPedidos;

renderizarPedidos = function (lista = pedidos) {
  lista.sort((a, b) => {
    if (a.entregue !== b.entregue) {
      return a.entregue ? 1 : -1;
    }

    if (a.pago !== b.pago) {
      return a.pago ? 1 : -1;
    }

    return b.id - a.id;
  });

  renderizarOriginal(lista);
};

// =========================================
// LIMPAR AO FECHAR
// =========================================

const fecharOriginal = fecharModal;

fecharModal = function () {
  fecharOriginal();

  limparFormulario();
};

// =========================================
// RECARREGAR
// =========================================

renderizarPedidos();

atualizarResumo();

let filtroCategoriaAtivo = 'todos';

document.addEventListener('DOMContentLoaded', () => {
  if (typeof feather !== 'undefined') {
    feather.replace();
  }

  criarEstruturaModal();
  renderizarPedidosSalvos();
  configurarBusca();
  configurarCategorias();
  configurarFiltrosChips();
});

// Cria o modal uma única vez no final do body
function criarEstruturaModal() {
  if (document.getElementById('modalSistema')) return;

  const modalHTML = `
    <div id="modalSistema" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modalTitulo" hidden>
      <div class="modal-conteudo">
        <div class="modal-cabecalho">
          <h3 id="modalTitulo"></h3>
          <button type="button" class="modal-fechar" aria-label="Fechar janela" id="btnFecharModal">
            <i data-feather="x"></i>
          </button>
        </div>
        <div id="modalCorpo"></div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const overlay = document.getElementById('modalSistema');
  const btnFechar = document.getElementById('btnFecharModal');

  btnFechar.addEventListener('click', fecharModal);

  // Fecha clicando fora do card ou apertando Esc
  overlay.addEventListener('click', (evento) => {
    if (evento.target === overlay) fecharModal();
  });
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && !overlay.hidden) fecharModal();
  });

  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

function abrirModal(titulo, corpoHTML) {
  const overlay = document.getElementById('modalSistema');
  const modalTitulo = document.getElementById('modalTitulo');
  const modalCorpo = document.getElementById('modalCorpo');

  modalTitulo.textContent = titulo;
  modalCorpo.innerHTML = corpoHTML;
  overlay.hidden = false;
  document.body.style.overflow = 'hidden'; // trava o scroll da página atrás do modal

  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

function fecharModal() {
  const overlay = document.getElementById('modalSistema');
  if (!overlay) return;
  overlay.hidden = true;
  document.body.style.overflow = '';
}

// Ações dos botões principais da página
function mostrarMensagem(acao) {
  if (acao === 'Quero Ajudar') {
    const secaoPedidos = document.getElementById('pedidos');
    if (secaoPedidos) {
      secaoPedidos.scrollIntoView({ behavior: 'smooth' });
    }
    return;
  }

  if (acao === 'Filtros') {
    const campoBusca = document.getElementById('campoBusca');
    if (campoBusca) {
      campoBusca.focus();
      campoBusca.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  if (acao === 'Notificações') {
    abrirModal(
      'Notificações',
      `
        <p class="modal-descricao">Atualizações recentes na sua região (São Paulo, SP):</p>
        <div class="modal-form">
          <ul class="lista-itens">
            <li><strong>Urgência alta:</strong> Fraldas e Leite em Pó Especial precisa de mais 3 latas.</li>
            <li><strong>Novo pedido:</strong> Alimentos Não Perecíveis p/ Família na Saúde.</li>
            <li><strong>Comunidade:</strong> 42 ONGs parceiras ativas recebendo doações.</li>
          </ul>
          <button type="button" class="btn btn-roxo btn-bloco" onclick="fecharModal()">Fechar</button>
        </div>
      `
    );
    return;
  }

  if (acao === 'Pedir Ajuda') {
    abrirModal(
      'Solicitar Apoio',
      `
        <p class="modal-descricao">Preencha os dados básicos para registrar seu pedido de ajuda na comunidade. Por segurança, informe apenas bairro e cidade.</p>
        <form id="formPedido" class="modal-form">
          <label>
            O que você precisa?
            <input type="text" name="titulo" placeholder="Ex: Cesta básica ou fraldas" required />
          </label>
          <label>
            Bairro e Cidade
            <input type="text" name="local" placeholder="Ex: Vila Mariana, São Paulo" required />
          </label>
          <label>
            Detalhes do pedido
            <textarea name="descricao" rows="3" placeholder="Conte brevemente como a comunidade pode ajudar" required></textarea>
          </label>
          <button type="submit" class="btn btn-laranja btn-bloco">Publicar Pedido</button>
        </form>
      `
    );

    const form = document.getElementById('formPedido');
    form.addEventListener('submit', (evento) => {
      evento.preventDefault();
      const dados = Object.fromEntries(new FormData(form));
      salvarNoLocalStorage('lacos_pedidos', { ...dados, data: new Date().toISOString() });
      renderizarPedidosSalvos();

      document.getElementById('modalCorpo').innerHTML = `
        <div class="modal-sucesso">
          <i data-feather="check-circle"></i>
          <p>Pedido registrado com sucesso. Nossa rede comunitária já pode visualizar sua solicitação.</p>
          <button type="button" class="btn btn-roxo btn-bloco" onclick="fecharModal()">Fechar</button>
        </div>
      `;
      if (typeof feather !== 'undefined') feather.replace();
    });
    return;
  }

  // Cadastro genérico (Ponto Solidário / parceiros)
  abrirModal(
    acao,
    `
      <p class="modal-descricao">Informe o nome do comércio ou instituição e um contato para receber orientações.</p>
      <form id="formAcao" class="modal-form">
        <label>
          Nome do responsável ou comércio
          <input type="text" name="nome" placeholder="Ex: Mercado Central" required />
        </label>
        <label>
          Telefone ou WhatsApp
          <input type="tel" name="contato" placeholder="(11) 99999-9999" required />
        </label>
        <button type="submit" class="btn btn-roxo btn-bloco">Enviar Cadastro</button>
      </form>
    `
  );

  const formAcao = document.getElementById('formAcao');
  formAcao.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(formAcao));
    salvarNoLocalStorage('lacos_pontos', { ...dados, tipo: acao, data: new Date().toISOString() });

    document.getElementById('modalCorpo').innerHTML = `
      <div class="modal-sucesso">
        <i data-feather="check-circle"></i>
        <p>Cadastro enviado. Obrigado por fortalecer a rede Laços Solidários.</p>
        <button type="button" class="btn btn-roxo btn-bloco" onclick="fecharModal()">Fechar</button>
      </div>
    `;
    if (typeof feather !== 'undefined') feather.replace();
  });
}

function oferecerAjuda(pedido) {
  abrirModal(
    'Oferecer Ajuda',
    `
      <p class="modal-descricao">Você está se voluntariando para apoiar o pedido: <strong id="nomePedidoModal"></strong>.</p>
      <form id="formAjuda" class="modal-form">
        <label>
          Seu nome
          <input type="text" name="nome" placeholder="Como prefere ser chamado(a)" required />
        </label>
        <label>
          WhatsApp ou telefone para contato
          <input type="tel" name="contato" placeholder="(11) 99999-9999" required />
        </label>
        <label>
          Mensagem (opcional)
          <textarea name="mensagem" rows="2" placeholder="Ex: Posso entregar hoje no fim da tarde"></textarea>
        </label>
        <button type="submit" class="btn btn-laranja btn-bloco">Confirmar Apoio</button>
      </form>
    `
  );

  document.getElementById('nomePedidoModal').textContent = pedido;

  const formAjuda = document.getElementById('formAjuda');
  formAjuda.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(formAjuda));
    salvarNoLocalStorage('lacos_ajudas', { pedido, ...dados, data: new Date().toISOString() });

    document.getElementById('modalCorpo').innerHTML = `
      <div class="modal-sucesso">
        <i data-feather="check-circle"></i>
        <p>Apoio registrado com sucesso. Obrigado por estender a mão para a comunidade.</p>
        <button type="button" class="btn btn-roxo btn-bloco" onclick="fecharModal()">Concluir</button>
      </div>
    `;
    if (typeof feather !== 'undefined') feather.replace();
  });
}

// Busca em tempo real nos cards de pedido
function configurarBusca() {
  const campoBusca = document.getElementById('campoBusca');
  if (!campoBusca) return;

  campoBusca.addEventListener('input', () => {
    filtrarPedidos(campoBusca.value);
  });
}

function filtrarPedidos(termo) {
  const texto = termo.trim().toLowerCase();
  const cards = document.querySelectorAll('.card-pedido');
  const grid = document.querySelector('.grid-pedidos');
  let visiveis = 0;

  cards.forEach((card) => {
    const conteudo = card.textContent.toLowerCase();
    const categoriasCard = (card.dataset.categoria || '').toLowerCase();

    const bateTexto = conteudo.includes(texto);
    const bateChip = filtroCategoriaAtivo === 'todos' || categoriasCard.includes(filtroCategoriaAtivo);

    const corresponde = bateTexto && bateChip;
    card.style.display = corresponde ? '' : 'none';
    if (corresponde) visiveis++;
  });

  if (!grid) return;

  let aviso = document.getElementById('semResultados');
  if (visiveis === 0) {
    if (!aviso) {
      aviso = document.createElement('p');
      aviso.id = 'semResultados';
      aviso.className = 'sem-resultados';
      aviso.textContent = 'Nenhum pedido encontrado para esse filtro.';
      grid.parentNode.appendChild(aviso);
    }
  } else if (aviso) {
    aviso.remove();
  }
}

function configurarCategorias() {
  const categorias = document.querySelectorAll('.card-categoria');
  const campoBusca = document.getElementById('campoBusca');
  if (!categorias.length || !campoBusca) return;

  categorias.forEach((card) => {
    card.style.cursor = 'pointer';

    card.addEventListener('click', () => {
      const jaAtiva = card.classList.contains('ativa');
      categorias.forEach((c) => c.classList.remove('ativa'));

      // Clicar de novo na mesma categoria limpa o filtro
      if (jaAtiva) {
        campoBusca.value = '';
        filtrarPedidos('');
        return;
      }

      card.classList.add('ativa');
      const tituloCategoria = card.querySelector('h3')?.textContent || '';
      campoBusca.value = tituloCategoria;
      filtrarPedidos(tituloCategoria);

      const secaoPedidos = document.getElementById('pedidos');
      if (secaoPedidos) {
        secaoPedidos.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Chips de filtro rápido da tela de pedidos
function configurarFiltrosChips() {
  const chips = document.querySelectorAll('.chip-filtro');
  const campoBusca = document.getElementById('campoBusca');
  if (!chips.length) return;

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('ativo'));
      chip.classList.add('ativo');

      filtroCategoriaAtivo = chip.dataset.filtro || 'todos';
      filtrarPedidos(campoBusca ? campoBusca.value : '');
    });
  });
}

// Exibe no mural os pedidos criados pelo modal e salvos no LocalStorage
function renderizarPedidosSalvos() {
  const lista = document.getElementById('listaPedidos');
  if (!lista) return;

  lista.querySelectorAll('.card-pedido-salvo').forEach((card) => card.remove());

  const caminhoBase = window.location.pathname.includes('/html/') ? '../' : '';
  const salvos = JSON.parse(localStorage.getItem('lacos_pedidos') || '[]');

  salvos.forEach((pedido) => {
    const card = document.createElement('article');
    card.className = 'card-pedido card-pedido-salvo';
    card.dataset.categoria = 'urgentes';

    card.innerHTML = `
      <div class="pedido-cabecalho-img">
        <div class="pedido-thumb">
          <img src="${caminhoBase}imgs/logo_fundo_transparente.png" alt="Pedido comunitário" />
        </div>
        <div class="pedido-cabecalho-info">
          <div class="pedido-topo">
            <span class="urgencia-tag urgencia-tag-roxa">NOVO PEDIDO</span>
            <span class="badge-neutro badge-icone">
              <i data-feather="clock"></i>
              Recente
            </span>
          </div>
          <h3 class="pedido-titulo-dinamico"></h3>
        </div>
      </div>
      <p class="pedido-desc-dinamica"></p>
      <p class="local">
        <i data-feather="map-pin"></i>
        <span class="pedido-local-dinamico"></span>
      </p>
      <div class="pedido-rodape">
        <span class="verificado">
          <i data-feather="check-circle"></i>
          Enviado pela comunidade
        </span>
        <button class="btn btn-laranja btn-ajudar-dinamico">
          Oferecer Ajuda
          <i data-feather="arrow-right"></i>
        </button>
      </div>
    `;

    card.querySelector('.pedido-titulo-dinamico').textContent = pedido.titulo;
    card.querySelector('.pedido-desc-dinamica').textContent = pedido.descricao;
    card.querySelector('.pedido-local-dinamico').textContent = pedido.local;
    card.querySelector('.btn-ajudar-dinamico').addEventListener('click', () => {
      oferecerAjuda(pedido.titulo);
    });

    lista.prepend(card);
  });

  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

// Persistência local para o MVP (sem back-end)
function salvarNoLocalStorage(chave, item) {
  const listaAtual = JSON.parse(localStorage.getItem(chave) || '[]');
  listaAtual.push(item);
  localStorage.setItem(chave, JSON.stringify(listaAtual));
}
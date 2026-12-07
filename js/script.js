let filtroCategoriaAtivo = 'todos';

document.addEventListener('DOMContentLoaded', () => {
  if (typeof feather !== 'undefined') {
    feather.replace();
  }

  criarEstruturaModal();
  renderizarPedidosSalvos();
  renderizarDoacoesSalvas();
  renderizarVagasSalvas();
  renderizarOngsSalvas();
  inicializarMapaOngs();
  configurarBusca();
  configurarCategorias();
  configurarFiltrosChips();
  atualizarContadores();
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
  document.body.style.overflow = 'hidden';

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

// Ações dos botões principais das páginas
function mostrarMensagem(acao) {
  if (acao === 'Quero Ajudar') {
    const secaoPedidos = document.getElementById('pedidos');
    if (secaoPedidos) {
      secaoPedidos.scrollIntoView({ behavior: 'smooth' });
    }
    return;
  }

  if (acao === 'Quero Participar da Rede') {
    abrirModal(
      'Participar da Rede',
      `
        <p class="modal-descricao">Escolha como você quer fazer parte do Laços Solidários na sua região:</p>
        <div class="modal-form">
          <a href="pedidos.html" class="btn btn-roxo btn-bloco">Ver Pedidos de Ajuda</a>
          <a href="doacoes.html" class="btn btn-laranja btn-bloco">Cadastrar uma Doação</a>
          <a href="voluntariado.html" class="btn btn-roxo btn-bloco">Ser Voluntário</a>
          <a href="ongs.html" class="btn btn-laranja btn-bloco">Conhecer ONGs Parceiras</a>
        </div>
      `
    );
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
            <li><strong>ONGs Parceiras:</strong> 3 instituições verificadas ativas perto de você.</li>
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

  if (acao === 'Cadastrar Doação') {
    abrirModal(
      'Cadastrar Doação',
      `
        <p class="modal-descricao">Disponibilize alimentos, roupas ou itens essenciais em bom estado para quem precisa na sua região.</p>
        <form id="formDoacao" class="modal-form">
          <label>
            O que você vai doar?
            <input type="text" name="titulo" placeholder="Ex: Kit de agasalhos infantis" required />
          </label>
          <label>
            Categoria
            <select name="categoria" required>
              <option value="alimentos">Alimentos</option>
              <option value="agasalhos">Agasalhos</option>
              <option value="saude">Saúde (Remédios e higiene)</option>
              <option value="apoio-lar">Apoio Lar</option>
            </select>
          </label>
          <label>
            Bairro e Cidade
            <input type="text" name="local" placeholder="Ex: Tatuapé, São Paulo" required />
          </label>
          <label>
            Forma de entrega
            <select name="entrega" required>
              <option value="Retirada combinada">Retirada combinada</option>
              <option value="Entrega na região">Entrega na região</option>
              <option value="Retirada no bairro">Retirada no bairro</option>
            </select>
          </label>
          <label>
            Descrição do item
            <textarea name="descricao" rows="2" placeholder="Informe quantidade, tamanho ou estado de conservação" required></textarea>
          </label>
          <button type="submit" class="btn btn-laranja btn-bloco">Publicar Doação</button>
        </form>
      `
    );

    const formDoacao = document.getElementById('formDoacao');
    formDoacao.addEventListener('submit', (evento) => {
      evento.preventDefault();
      const dados = Object.fromEntries(new FormData(formDoacao));
      salvarNoLocalStorage('lacos_doacoes', { ...dados, data: new Date().toISOString() });
      renderizarDoacoesSalvas();
      atualizarContadores();

      document.getElementById('modalCorpo').innerHTML = `
        <div class="modal-sucesso">
          <i data-feather="check-circle"></i>
          <p>Doação publicada com sucesso. Obrigado por compartilhar com a comunidade.</p>
          <button type="button" class="btn btn-roxo btn-bloco" onclick="fecharModal()">Fechar</button>
        </div>
      `;
      if (typeof feather !== 'undefined') feather.replace();
    });
    return;
  }

  if (acao === 'Quero ser Voluntário') {
    abrirModal(
      'Cadastro de Voluntário',
      `
        <p class="modal-descricao">Cadastre seu perfil para receber convites de ações sociais na sua região.</p>
        <form id="formVoluntario" class="modal-form">
          <label>
            Nome completo
            <input type="text" name="nome" placeholder="Seu nome" required />
          </label>
          <label>
            WhatsApp ou telefone
            <input type="tel" name="contato" placeholder="(11) 99999-9999" required />
          </label>
          <label>
            Área de interesse
            <select name="area" required>
              <option value="Logística e entregas">Logística e entregas</option>
              <option value="Educação e reforço">Educação e reforço</option>
              <option value="Triagem e organização">Triagem e organização</option>
              <option value="Apoio remoto">Apoio remoto</option>
            </select>
          </label>
          <label>
            Disponibilidade
            <select name="disponibilidade" required>
              <option value="Fins de semana">Fins de semana</option>
              <option value="Dias úteis">Dias úteis</option>
              <option value="Horário flexível / remoto">Horário flexível / remoto</option>
            </select>
          </label>
          <button type="submit" class="btn btn-laranja btn-bloco">Concluir Cadastro</button>
        </form>
      `
    );

    const formVoluntario = document.getElementById('formVoluntario');
    formVoluntario.addEventListener('submit', (evento) => {
      evento.preventDefault();
      const dados = Object.fromEntries(new FormData(formVoluntario));
      salvarNoLocalStorage('lacos_voluntarios', { ...dados, data: new Date().toISOString() });

      document.getElementById('modalCorpo').innerHTML = `
        <div class="modal-sucesso">
          <i data-feather="check-circle"></i>
          <p>Cadastro concluído! Assim que surgirem ações compatíveis no seu bairro, entraremos em contato.</p>
          <button type="button" class="btn btn-roxo btn-bloco" onclick="fecharModal()">Fechar</button>
        </div>
      `;
      if (typeof feather !== 'undefined') feather.replace();
    });
    return;
  }

  if (acao === 'Divulgar Vaga' || acao === 'Divulgar Vagas') {
    abrirModal(
      'Divulgar Vaga de Voluntariado',
      `
        <p class="modal-descricao">Publique uma oportunidade de apoio para mobilizar voluntários próximos à sua instituição.</p>
        <form id="formVaga" class="modal-form">
          <label>
            Título da vaga
            <input type="text" name="titulo" placeholder="Ex: Apoio na cozinha solidária" required />
          </label>
          <label>
            Área
            <select name="area" required>
              <option value="LOGÍSTICA">Logística</option>
              <option value="EDUCAÇÃO">Educação</option>
              <option value="SAÚDE">Saúde</option>
              <option value="APOIO SOCIAL">Apoio Social</option>
            </select>
          </label>
          <label>
            Modalidade
            <select name="modalidade" required>
              <option value="presencial">Presencial</option>
              <option value="remoto">Remoto</option>
            </select>
          </label>
          <label>
            Bairro e Cidade
            <input type="text" name="local" placeholder="Ex: Tatuapé, São Paulo" required />
          </label>
          <label>
            Dia e horário
            <input type="text" name="horario" placeholder="Ex: Sábado, 09h às 13h" required />
          </label>
          <label>
            Quantidade de vagas
            <input type="number" name="quantidade" min="1" max="50" value="2" required />
          </label>
          <label>
            Descrição das atividades
            <textarea name="descricao" rows="2" placeholder="Explique brevemente como o voluntário vai ajudar" required></textarea>
          </label>
          <button type="submit" class="btn btn-roxo btn-bloco">Publicar Vaga</button>
        </form>
      `
    );

    const formVaga = document.getElementById('formVaga');
    formVaga.addEventListener('submit', (evento) => {
      evento.preventDefault();
      const dados = Object.fromEntries(new FormData(formVaga));
      salvarNoLocalStorage('lacos_vagas', { ...dados, data: new Date().toISOString() });
      renderizarVagasSalvas();
      atualizarContadores();

      document.getElementById('modalCorpo').innerHTML = `
        <div class="modal-sucesso">
          <i data-feather="check-circle"></i>
          <p>Vaga publicada com sucesso no mural de voluntariado.</p>
          <button type="button" class="btn btn-roxo btn-bloco" onclick="fecharModal()">Fechar</button>
        </div>
      `;
      if (typeof feather !== 'undefined') feather.replace();
    });
    return;
  }

  if (acao === 'Candidatar-se') {
    candidatarVaga('Oportunidade de Voluntariado');
    return;
  }

  if (acao === 'Cadastrar ONG' || acao === 'Solicitar Parceria') {
    abrirModal(
      acao,
      `
        <p class="modal-descricao">Cadastre sua instituição para integrar a rede verificada do Laços Solidários e conectar-se com doadores e voluntários locais.</p>
        <form id="formOng" class="modal-form">
          <label>
            Nome da instituição
            <input type="text" name="nome" placeholder="Ex: Instituto Mãos que Acolhem" required />
          </label>
          <label>
            Causa principal
            <select name="categoria" required>
              <option value="alimentacao">Alimentação</option>
              <option value="educacao">Educação</option>
              <option value="saude">Saúde</option>
              <option value="agasalhos">Agasalhos</option>
            </select>
          </label>
          <label>
            Bairro e Cidade
            <input type="text" name="local" placeholder="Ex: Tatuapé, São Paulo" required />
          </label>
          <label>
            WhatsApp ou telefone institucional
            <input type="tel" name="contato" placeholder="(11) 99999-9999" required />
          </label>
          <label>
            Descrição das atividades
            <textarea name="descricao" rows="2" placeholder="Conte como a ONG atua na comunidade" required></textarea>
          </label>
          <button type="submit" class="btn btn-laranja btn-bloco">Enviar Cadastro</button>
        </form>
      `
    );

    const formOng = document.getElementById('formOng');
    formOng.addEventListener('submit', (evento) => {
      evento.preventDefault();
      const dados = Object.fromEntries(new FormData(formOng));
      salvarNoLocalStorage('lacos_ongs', { ...dados, data: new Date().toISOString() });
      renderizarOngsSalvas();
      atualizarContadores();

      document.getElementById('modalCorpo').innerHTML = `
        <div class="modal-sucesso">
          <i data-feather="check-circle"></i>
          <p>Solicitação registrada com sucesso. Nossa equipe analisará os dados para ativar o selo de verificação.</p>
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

function manifestarInteresse(item) {
  abrirModal(
    'Demonstrar Interesse',
    `
      <p class="modal-descricao">Você está solicitando a doação: <strong id="nomeItemModal"></strong>. Informe seu contato para combinar a retirada ou entrega.</p>
      <form id="formInteresse" class="modal-form">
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
          <textarea name="mensagem" rows="2" placeholder="Ex: Consigo retirar no período da tarde"></textarea>
        </label>
        <button type="submit" class="btn btn-laranja btn-bloco">Enviar Solicitação</button>
      </form>
    `
  );

  document.getElementById('nomeItemModal').textContent = item;

  const formInteresse = document.getElementById('formInteresse');
  formInteresse.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(formInteresse));
    salvarNoLocalStorage('lacos_interesses', { item, ...dados, data: new Date().toISOString() });

    document.getElementById('modalCorpo').innerHTML = `
      <div class="modal-sucesso">
        <i data-feather="check-circle"></i>
        <p>Interesse registrado com sucesso. O doador receberá seus dados para combinar a entrega.</p>
        <button type="button" class="btn btn-roxo btn-bloco" onclick="fecharModal()">Concluir</button>
      </div>
    `;
    if (typeof feather !== 'undefined') feather.replace();
  });
}

function candidatarVaga(vaga) {
  abrirModal(
    'Candidatar-se à Vaga',
    `
      <p class="modal-descricao">Você está se inscrevendo na oportunidade: <strong id="nomeVagaModal"></strong>.</p>
      <form id="formCandidatura" class="modal-form">
        <label>
          Seu nome
          <input type="text" name="nome" placeholder="Como prefere ser chamado(a)" required />
        </label>
        <label>
          WhatsApp ou telefone para contato
          <input type="tel" name="contato" placeholder="(11) 99999-9999" required />
        </label>
        <label>
          Observação ou disponibilidade (opcional)
          <textarea name="mensagem" rows="2" placeholder="Ex: Tenho experiência com organização de eventos"></textarea>
        </label>
        <button type="submit" class="btn btn-laranja btn-bloco">Confirmar Candidatura</button>
      </form>
    `
  );

  document.getElementById('nomeVagaModal').textContent = vaga;

  const formCandidatura = document.getElementById('formCandidatura');
  formCandidatura.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(formCandidatura));
    salvarNoLocalStorage('lacos_candidaturas', { vaga, ...dados, data: new Date().toISOString() });

    document.getElementById('modalCorpo').innerHTML = `
      <div class="modal-sucesso">
        <i data-feather="check-circle"></i>
        <p>Candidatura enviada com sucesso! A organização responsável entrará em contato em breve.</p>
        <button type="button" class="btn btn-roxo btn-bloco" onclick="fecharModal()">Concluir</button>
      </div>
    `;
    if (typeof feather !== 'undefined') feather.replace();
  });
}

function verPerfilOng(nomeOng) {
  const perfis = {
    'Instituto Mãos que Acolhem': {
      causa: 'Alimentação e Segurança Alimentar',
      local: 'Tatuapé, São Paulo • desde 2018',
      resumo: 'Atende diariamente famílias em vulnerabilidade com preparo de refeições, distribuição de cestas básicas e acompanhamento comunitário.',
      necessidades: 'Arroz, feijão, óleo, leite em pó e voluntários aos sábados.'
    },
    'Casa do Saber Comunitário': {
      causa: 'Educação e Inclusão Digital',
      local: 'Vila Mariana, São Paulo • desde 2016',
      resumo: 'Oferece reforço escolar no contraturno, oficinas de leitura e acesso orientado a computadores para estudantes da rede pública.',
      necessidades: 'Livros paradidáticos, material escolar e voluntários de reforço.'
    },
    'Rede Cuidar Bairro': {
      causa: 'Saúde e Apoio a Idosos',
      local: 'Itaim Paulista, São Paulo • desde 2020',
      resumo: 'Realiza triagem e entrega de fraldas geriátricas, itens de higiene e agasalhos para idosos e famílias acompanhadas no bairro.',
      necessidades: 'Fraldas geriátricas G/EG, cobertores e itens de higiene pessoal.'
    }
  };

  const dados = perfis[nomeOng] || {
    causa: 'Ação Comunitária Verificada',
    local: 'São Paulo, SP',
    resumo: 'Instituição parceira cadastrada na rede Laços Solidários.',
    necessidades: 'Doações contínuas e apoio voluntário local.'
  };

  abrirModal(
    nomeOng,
    `
      <p class="modal-descricao"><strong>${dados.causa}</strong> • ${dados.local}</p>
      <div class="modal-form">
        <p class="modal-descricao">${dados.resumo}</p>
        <p class="modal-descricao"><strong>Prioridades atuais:</strong> ${dados.necessidades}</p>
        <a href="doacoes.html" class="btn btn-laranja btn-bloco">Apoiar com Doação</a>
        <button type="button" class="btn btn-roxo btn-bloco" onclick="fecharModal()">Fechar</button>
      </div>
    `
  );
}

// Inicializa o mapa interativo (Leaflet + OpenStreetMap) na tela de ONGs
function inicializarMapaOngs() {
  const containerMapa = document.getElementById('mapaOngs');
  if (!containerMapa || typeof L === 'undefined') return;

  const mapa = L.map('mapaOngs', { zoomControl: false }).setView([-23.545, -46.535], 11);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
  }).addTo(mapa);

  const iconeLaranja = L.divIcon({
    className: '',
    html: '<div class="pino-ong-custom pino-ong-laranja"></div>',
    iconSize: [22, 22],
    iconAnchor: [11, 22],
    popupAnchor: [0, -22]
  });

  const iconeRoxo = L.divIcon({
    className: '',
    html: '<div class="pino-ong-custom pino-ong-roxo"></div>',
    iconSize: [22, 22],
    iconAnchor: [11, 22],
    popupAnchor: [0, -22]
  });

  const ongsNoMapa = [
    {
      nome: 'Instituto Mãos que Acolhem',
      detalhe: 'Tatuapé • aprox. 1,4 km • Alimentação',
      coords: [-23.5405, -46.5762],
      icone: iconeLaranja,
      destaque: true
    },
    {
      nome: 'Casa do Saber Comunitário',
      detalhe: 'Vila Mariana • aprox. 2,1 km • Educação',
      coords: [-23.5882, -46.6347],
      icone: iconeRoxo,
      destaque: false
    },
    {
      nome: 'Rede Cuidar Bairro',
      detalhe: 'Itaim Paulista • aprox. 3,2 km • Saúde',
      coords: [-23.5015, -46.3986],
      icone: iconeRoxo,
      destaque: false
    }
  ];

  ongsNoMapa.forEach((ong) => {
    const marcador = L.marker(ong.coords, { icon: ong.icone })
      .addTo(mapa)
      .bindPopup(`<strong>${ong.nome}</strong><br><span>${ong.detalhe}</span>`);

    if (ong.destaque) {
      marcador.openPopup();
    }
  });
}

// Busca em tempo real nos cards
function configurarBusca() {
  const campoBusca = document.getElementById('campoBusca');
  if (!campoBusca) return;

  campoBusca.addEventListener('input', () => {
    filtrarItens(campoBusca.value);
  });
}

function filtrarItens(termo) {
  const texto = termo.trim().toLowerCase();
  const cards = document.querySelectorAll('.card-pedido, .card-doacao, .card-oportunidade, .card-ong');
  const grid = document.querySelector('.grid-pedidos, .grid-doacoes, .voluntariado-lista, .grid-ongs');
  let visiveis = 0;

  cards.forEach((card) => {
    const conteudo = card.textContent.toLowerCase();
    const categoriasCard = (card.dataset.categoria || '').toLowerCase().split(/\s+/);

    const bateTexto = !texto || conteudo.includes(texto);
    const bateChip = filtroCategoriaAtivo === 'todos' || categoriasCard.includes(filtroCategoriaAtivo.toLowerCase());

    const corresponde = bateTexto && bateChip;
    card.style.display = corresponde ? '' : 'none';
    if (corresponde) visiveis++;
  });

  atualizarContadores(visiveis);

  if (!grid) return;

  let aviso = document.getElementById('semResultados');
  if (visiveis === 0) {
    if (!aviso) {
      aviso = document.createElement('p');
      aviso.id = 'semResultados';
      aviso.className = 'sem-resultados';
      aviso.textContent = 'Nenhum item encontrado para esse filtro.';
      grid.parentNode.appendChild(aviso);
    }
  } else if (aviso) {
    aviso.remove();
  }
}

function atualizarContadores(qtdVisiveis) {
  const contadorDoacoes = document.getElementById('contadorDoacoes');
  if (contadorDoacoes) {
    const totalDoacoes = typeof qtdVisiveis === 'number'
      ? qtdVisiveis
      : document.querySelectorAll('.card-doacao').length;
    contadorDoacoes.textContent = totalDoacoes === 1 ? '1 item' : `${totalDoacoes} itens`;
  }

  const contadorOportunidades = document.querySelector('.contador-oportunidades');
  if (contadorOportunidades) {
    const totalOportunidades = typeof qtdVisiveis === 'number'
      ? qtdVisiveis
      : document.querySelectorAll('.card-oportunidade').length;
    contadorOportunidades.textContent = totalOportunidades === 1 ? '1 vaga' : `${totalOportunidades} vagas`;
  }

  const contadorOngs = document.getElementById('contadorOngs');
  if (contadorOngs) {
    const totalOngs = typeof qtdVisiveis === 'number'
      ? qtdVisiveis
      : document.querySelectorAll('.card-ong').length;
    contadorOngs.textContent = totalOngs === 1 ? '1 ONG' : `${totalOngs} ONGs`;
  }
}

function configurarCategorias() {
  const categorias = document.querySelectorAll('.card-categoria[data-filtro]');
  const campoBusca = document.getElementById('campoBusca');
  if (!categorias.length) return;

  categorias.forEach((card) => {
    card.style.cursor = 'pointer';

    card.addEventListener('click', () => {
      const jaAtiva = card.classList.contains('ativa');
      categorias.forEach((c) => c.classList.remove('ativa'));

      if (jaAtiva) {
        filtroCategoriaAtivo = 'todos';
        filtrarItens(campoBusca ? campoBusca.value : '');
        return;
      }

      card.classList.add('ativa');
      filtroCategoriaAtivo = card.dataset.filtro || 'todos';
      filtrarItens(campoBusca ? campoBusca.value : '');

      const secaoPedidos = document.getElementById('pedidos');
      if (secaoPedidos) {
        secaoPedidos.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Chips de filtro rápido das telas de Pedidos, Doações, Voluntariado e ONGs
function configurarFiltrosChips() {
  const chips = document.querySelectorAll('.chip-filtro');
  const campoBusca = document.getElementById('campoBusca');
  if (!chips.length) return;

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('ativo'));
      chip.classList.add('ativo');

      filtroCategoriaAtivo = chip.dataset.filtro || 'todos';
      filtrarItens(campoBusca ? campoBusca.value : '');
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
      <div class="pedido-topo-mural">
        <div class="pedido-topo-esquerda">
          <div class="pedido-thumb">
            <img src="${caminhoBase}imgs/logo_fundo_transparente.png" alt="Pedido comunitário" />
          </div>
          <span class="urgencia-tag urgencia-tag-roxa">NOVO PEDIDO</span>
        </div>
        <span class="badge-neutro">Recente</span>
      </div>
      <h3 class="pedido-titulo-dinamico"></h3>
      <p class="pedido-desc-dinamica"></p>
      <p class="local">
        <i data-feather="map-pin"></i>
        <span class="pedido-local-dinamico"></span>
      </p>
      <div class="pedido-rodape">
        <span class="verificado">
          <span class="selo-verificado-icone">
            <i data-feather="check"></i>
          </span>
          Enviado pela comunidade
        </span>
        <button class="btn btn-laranja btn-ajuda-card btn-ajudar-dinamico">
          Oferecer Ajuda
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

// Exibe na tela de Doações os itens cadastrados pelo modal e salvos no LocalStorage
function renderizarDoacoesSalvas() {
  const lista = document.getElementById('listaDoacoes');
  if (!lista) return;

  lista.querySelectorAll('.card-doacao-salva').forEach((card) => card.remove());

  const caminhoBase = window.location.pathname.includes('/html/') ? '../' : '';
  const salvos = JSON.parse(localStorage.getItem('lacos_doacoes') || '[]');

  const rotulos = {
    alimentos: { texto: 'ALIMENTOS', classe: 'urgencia-tag-laranja' },
    agasalhos: { texto: 'AGASALHOS', classe: 'urgencia-tag-roxa' },
    saude: { texto: 'SAÚDE', classe: 'urgencia-tag-laranja' },
    'apoio-lar': { texto: 'APOIO LAR', classe: 'urgencia-tag-roxa' }
  };

  salvos.forEach((doacao) => {
    const infoCat = rotulos[doacao.categoria] || { texto: 'DOAÇÃO', classe: 'urgencia-tag-roxa' };
    const iconeEntrega = doacao.entrega === 'Entrega na região' ? 'truck' : 'archive';

    const card = document.createElement('article');
    card.className = 'card-doacao card-doacao-salva';
    card.dataset.categoria = doacao.categoria || 'todos';

    card.innerHTML = `
      <div class="doacao-topo">
        <div class="doacao-topo-esquerda">
          <div class="pedido-thumb">
            <img src="${caminhoBase}imgs/logo_fundo_transparente.png" alt="Doação comunitária" />
          </div>
          <span class="urgencia-tag ${infoCat.classe}">${infoCat.texto}</span>
        </div>
        <span class="badge-disponivel">Disponível</span>
      </div>
      <h3 class="doacao-titulo-dinamico"></h3>
      <p class="doacao-desc-dinamica"></p>
      <p class="local">
        <i data-feather="map-pin"></i>
        <span class="doacao-local-dinamico"></span>
      </p>
      <div class="pedido-rodape">
        <span class="entrega-info">
          <i data-feather="${iconeEntrega}"></i>
          <span class="doacao-entrega-dinamica"></span>
        </span>
        <button class="btn btn-laranja btn-ajuda-card btn-interesse-dinamico">
          Tenho Interesse
        </button>
      </div>
    `;

    card.querySelector('.doacao-titulo-dinamico').textContent = doacao.titulo;
    card.querySelector('.doacao-desc-dinamica').textContent = doacao.descricao;
    card.querySelector('.doacao-local-dinamico').textContent = doacao.local;
    card.querySelector('.doacao-entrega-dinamica').textContent = doacao.entrega || 'Retirada combinada';
    card.querySelector('.btn-interesse-dinamico').addEventListener('click', () => {
      manifestarInteresse(doacao.titulo);
    });

    lista.prepend(card);
  });

  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

// Exibe na tela de Voluntariado as vagas divulgadas pelo modal e salvas no LocalStorage
function renderizarVagasSalvas() {
  const lista = document.querySelector('.voluntariado-lista');
  if (!lista) return;

  lista.querySelectorAll('.card-oportunidade-salva').forEach((card) => card.remove());

  const salvos = JSON.parse(localStorage.getItem('lacos_vagas') || '[]');

  salvos.forEach((vaga) => {
    const modalidadeTexto = vaga.modalidade === 'remoto' ? 'REMOTO' : 'PRESENCIAL';
    const qtd = Number(vaga.quantidade) || 1;
    const qtdTexto = qtd === 1 ? '1 vaga' : `${qtd} vagas`;

    const card = document.createElement('article');
    card.className = 'card-oportunidade card-oportunidade-salva';
    card.dataset.categoria = vaga.modalidade || 'presencial';

    card.innerHTML = `
      <div class="oportunidade-tags">
        <div class="tags-principais">
          <span class="tag-categoria vaga-area-dinamica"></span>
          <span class="tag-categoria vaga-mod-dinamica"></span>
        </div>
        <span class="tag-vagas vaga-qtd-dinamica"></span>
      </div>
      <h3 class="vaga-titulo-dinamico"></h3>
      <p class="oportunidade-descricao vaga-desc-dinamica"></p>
      <p class="oportunidade-info"><i data-feather="map-pin"></i><span class="vaga-local-dinamico"></span></p>
      <p class="oportunidade-info"><i data-feather="clock"></i><span class="vaga-horario-dinamico"></span></p>
      <button type="button" class="btn btn-laranja btn-candidatar btn-candidatar-dinamico">
        Candidatar-se
      </button>
    `;

    card.querySelector('.vaga-area-dinamica').textContent = vaga.area || 'VOLUNTARIADO';
    card.querySelector('.vaga-mod-dinamica').textContent = modalidadeTexto;
    card.querySelector('.vaga-qtd-dinamica').textContent = qtdTexto;
    card.querySelector('.vaga-titulo-dinamico').textContent = vaga.titulo;
    card.querySelector('.vaga-desc-dinamica').textContent = vaga.descricao;
    card.querySelector('.vaga-local-dinamico').textContent = vaga.local;
    card.querySelector('.vaga-horario-dinamico').textContent = vaga.horario;
    card.querySelector('.btn-candidatar-dinamico').addEventListener('click', () => {
      candidatarVaga(vaga.titulo);
    });

    lista.prepend(card);
  });

  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

// Exibe na tela de ONGs as instituições cadastradas pelo modal e salvas no LocalStorage
function renderizarOngsSalvas() {
  const lista = document.getElementById('listaOngs');
  if (!lista) return;

  lista.querySelectorAll('.card-ong-salva').forEach((card) => card.remove());

  const caminhoBase = window.location.pathname.includes('/html/') ? '../' : '';
  const salvos = JSON.parse(localStorage.getItem('lacos_ongs') || '[]');

  const rotulos = {
    alimentacao: 'ALIMENTAÇÃO',
    educacao: 'EDUCAÇÃO',
    saude: 'SAÚDE',
    agasalhos: 'AGASALHOS'
  };

  salvos.forEach((ong) => {
    const tagTexto = rotulos[ong.categoria] || 'PARCEIRA';
    const card = document.createElement('article');
    card.className = 'card-ong card-ong-salva';
    card.dataset.categoria = ong.categoria || 'todos';

    card.innerHTML = `
      <div class="ong-topo">
        <span class="urgencia-tag urgencia-tag-roxa">${tagTexto}</span>
        <span class="badge-verificada">
          <i data-feather="check-circle"></i>
          Em análise
        </span>
      </div>
      <div class="ong-identidade">
        <div class="ong-logo-box">
          <img src="${caminhoBase}imgs/logo_fundo_transparente.png" alt="Logo da instituição" />
        </div>
        <h3 class="ong-nome-dinamico"></h3>
      </div>
      <p class="ong-descricao ong-desc-dinamica"></p>
      <div class="ong-info-caixa">
        <p class="local">
          <i data-feather="map-pin"></i>
          <span class="ong-local-dinamico"></span>
        </p>
        <p class="local">
          <i data-feather="heart"></i>
          Recém-cadastrada • 2026
        </p>
      </div>
      <button type="button" class="btn btn-laranja btn-ong-cheio btn-perfil-ong-dinamico">
        Ver Perfil
        <i data-feather="arrow-right"></i>
      </button>
    `;

    card.querySelector('.ong-nome-dinamico').textContent = ong.nome;
    card.querySelector('.ong-desc-dinamico').textContent = ong.descricao;
    card.querySelector('.ong-local-dinamico').textContent = ong.local;
    card.querySelector('.btn-perfil-ong-dinamico').addEventListener('click', () => {
      verPerfilOng(ong.nome);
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
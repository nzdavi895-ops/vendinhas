// ================= DADOS INICIAIS (PADRÃO) =================
const DADOS_PADRAO = {
  theme: "theme-indigo",
  darkMode: false,
  storeName: "NovaVitrine",
  storeTag: "Apresentação Escolar",
  heroTitle: "Os melhores produtos selecionados em um só lugar.",
  team: "Equipe de Apresentação",
  produtos: [
    {
      id: 1,
      nome: "Fone Bluetooth Noise Cancelling",
      preco: "189,90",
      categoria: "Eletrônicos",
      loja: "Amazon Brasil",
      etiqueta: "Mais Vendido",
      avaliacao: "4.9 (128 avaliações)",
      descricao: "Fone sem fio com cancelamento ativo de ruído, bateria de longa duração (até 30 horas) e almofadas macias para máximo conforto no dia a dia.",
      link: "https://www.amazon.com.br",
      img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
    },
    {
      id: 2,
      nome: "Tênis Urbano Runner Comfort",
      preco: "279,00",
      categoria: "Moda",
      loja: "Netshoes",
      etiqueta: "Frete Grátis",
      avaliacao: "4.8 (94 avaliações)",
      descricao: "Design leve e respirável com solado em EVA de alto amortecimento, ideal para caminhadas, treinos e uso casual na escola ou trabalho.",
      link: "https://www.netshoes.com.br",
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
    },
    {
      id: 3,
      nome: "Smartwatch Fitness Pro",
      preco: "219,50",
      categoria: "Eletrônicos",
      loja: "Mercado Livre",
      etiqueta: "Oferta do Dia",
      avaliacao: "4.7 (210 avaliações)",
      descricao: "Relógio inteligente com monitoramento cardíaco 24h, notificações do celular, resistência à água IP68 e mais de 20 modos esportivos.",
      link: "https://www.mercadolivre.com.br",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"
    },
    {
      id: 4,
      nome: "Mochila Executiva Impermeável",
      preco: "149,90",
      categoria: "Acessórios",
      loja: "Shopee Oficial",
      etiqueta: "Destaque",
      avaliacao: "4.9 (315 avaliações)",
      descricao: "Compartimento acolchoado para notebook de até 15.6 polegadas, tecido resistente à chuva e entrada USB externa para carregar o celular.",
      link: "https://shopee.com.br",
      img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"
    },
    {
      id: 5,
      nome: "Garrafa Térmica Inox 750ml",
      preco: "79,90",
      categoria: "Utilidades",
      loja: "Amazon Brasil",
      etiqueta: "Eco-Friendly",
      avaliacao: "4.8 (180 avaliações)",
      descricao: "Parede dupla em aço inoxidável com isolamento a vácuo: mantém bebidas geladas por até 24 horas ou quentes por até 12 horas.",
      link: "https://www.amazon.com.br",
      img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80"
    }
  ]
};

// Carrega dados salvos no navegador ou usa o padrão
let estado = JSON.parse(localStorage.getItem("vitrine_escolar_v2")) || structuredClone(DADOS_PADRAO);
let favoritos = JSON.parse(localStorage.getItem("vitrine_favs_v2")) || [];
let categoriaAtiva = "Todas";
let autoPlayInterval = null;

function salvarEstado() {
  localStorage.setItem("vitrine_escolar_v2", JSON.stringify(estado));
}

function mostrarToast(mensagem) {
  const toast = document.getElementById("toast-box");
  toast.textContent = mensagem;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function converterPrecoNumero(precoStr) {
  return parseFloat(precoStr.replace(/\./g, "").replace(",", ".")) || 0;
}

// ================= NAVEGAÇÃO ENTRE ABAS =================
function mudarAba(abaId) {
  document.querySelectorAll(".tab-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));

  document.getElementById(`tab-${abaId}`).classList.add("active");
  document.querySelector(`.tab-btn[data-tab="${abaId}"]`).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ================= RENDERIZAÇÃO DOS PRODUTOS =================
function criarCardHTML(prod, isCarousel = false) {
  const isFav = favoritos.includes(prod.id);
  const imagem = prod.img || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80";

  return `
    <article class="product-card ${isCarousel ? "carousel-item" : ""}">
      <div class="product-img-wrap" onclick="abrirDetalhes(${prod.id})" title="Clique para ampliar e ver detalhes">
        <img src="${imagem}" alt="${prod.nome}" />
        <span class="cat-tag">${prod.categoria}</span>
        ${prod.etiqueta ? `<span class="promo-tag">${prod.etiqueta}</span>` : ""}
        <span class="zoom-hint"><i data-lucide="maximize-2" style="width:13px;height:13px;"></i> Ver foto</span>
        <button class="fav-btn ${isFav ? "active" : ""}" onclick="event.stopPropagation(); toggleFavorito(${prod.id})" title="Favoritar">
          <i data-lucide="heart"></i>
        </button>
      </div>
      <div class="product-info">
        <span class="product-store">Vendido em: ${prod.loja}</span>
        <h4 class="product-title" onclick="abrirDetalhes(${prod.id})">${prod.nome}</h4>
        <p class="product-short-desc">${prod.descricao || "Clique na imagem para ver os detalhes completos deste produto."}</p>
        <div class="product-price">R$ ${prod.preco}</div>
        <div class="card-actions-row">
          <button class="btn-outline btn-sm" onclick="abrirDetalhes(${prod.id})" title="Ver Detalhes">
            <i data-lucide="eye" style="width:16px;height:16px;"></i>
          </button>
          <a href="${prod.link}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm">
            Comprar <i data-lucide="external-link" style="width:15px;height:15px;"></i>
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderizarTudo() {
  // 1. Atualiza textos e tema
  document.body.className = `${estado.theme} ${estado.darkMode ? "dark-mode" : ""}`;
  
  const darkIcon = document.getElementById("dark-icon");
  if (darkIcon) {
    darkIcon.setAttribute("data-lucide", estado.darkMode ? "sun" : "moon");
  }

  document.getElementById("display-store-name").textContent = estado.storeName;
  document.getElementById("footer-store-name").textContent = estado.storeName;
  document.getElementById("display-store-tag").textContent = estado.storeTag;
  document.getElementById("display-hero-title").textContent = estado.heroTitle;
  document.getElementById("display-team").textContent = estado.team;

  // Preenche inputs do editor
  document.getElementById("input-store-name").value = estado.storeName;
  document.getElementById("input-store-tag").value = estado.storeTag;
  document.getElementById("input-hero-title").value = estado.heroTitle;
  document.getElementById("input-team").value = estado.team;

  // 2. Card Destaque no Banner Principal (clicável para abrir modal!)
  const destaque = estado.produtos[0];
  if (destaque) {
    document.getElementById("hero-featured-card").innerHTML = `
      <div onclick="abrirDetalhes(${destaque.id})">
        <span class="hero-pill">🔥 Destaque do Dia • Clique para ampliar</span>
        <img src="${destaque.img}" alt="${destaque.nome}" style="width:100%; height:195px; object-fit:cover; border-radius:14px; margin-bottom:12px;" />
        <small style="color:var(--primary); font-weight:700; text-transform:uppercase; font-size:0.75rem;">${destaque.loja}</small>
        <h4 style="font-size:1.15rem; margin:4px 0 8px;">${destaque.nome}</h4>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:1.35rem;">R$ ${destaque.preco}</strong>
          <a href="${destaque.link}" target="_blank" onclick="event.stopPropagation()" class="btn-primary btn-sm">Ir para Loja <i data-lucide="external-link" style="width:14px;height:14px;"></i></a>
        </div>
      </div>
    `;
  }

  // 3. Vitrine da Aba Principal (mostra até 4 produtos)
  const lojaGrid = document.getElementById("loja-grid");
  lojaGrid.innerHTML = estado.produtos.slice(0, 4).map(p => criarCardHTML(p)).join("");

  // 4. Carretel Horizontal
  const carouselTrack = document.getElementById("carousel-track");
  carouselTrack.innerHTML = estado.produtos.map(p => criarCardHTML(p, true)).join("");

  // 5. Filtros de Categoria
  const categorias = ["Todas", ...new Set(estado.produtos.map(p => p.categoria))];
  document.getElementById("category-filters").innerHTML = categorias.map(cat => `
    <button class="pill-btn ${categoriaAtiva === cat ? "active" : ""}" onclick="selecionarCategoria('${cat}')">${cat}</button>
  `).join("");

  // 6. Catálogo Filtrado e Ordenado
  const buscaInput = document.getElementById("search-input");
  const busca = buscaInput ? buscaInput.value.toLowerCase() : "";
  const ordem = document.getElementById("sort-select")?.value || "padrao";

  let filtrados = estado.produtos.filter(p => {
    const bateCat = categoriaAtiva === "Todas" || p.categoria === categoriaAtiva;
    const bateBusca = p.nome.toLowerCase().includes(busca) || p.loja.toLowerCase().includes(busca);
    return bateCat && bateBusca;
  });

  if (ordem === "menor-preco") {
    filtrados.sort((a, b) => converterPrecoNumero(a.preco) - converterPrecoNumero(b.preco));
  } else if (ordem === "maior-preco") {
    filtrados.sort((a, b) => converterPrecoNumero(b.preco) - converterPrecoNumero(a.preco));
  }

  document.getElementById("catalogo-grid").innerHTML = filtrados.length
    ? filtrados.map(p => criarCardHTML(p)).join("")
    : `<p style="color:var(--text-muted); grid-column: 1/-1; text-align: center; padding: 40px;">Nenhum produto encontrado.</p>`;

  // 7. Lista de gerenciamento no Editor
  document.getElementById("editor-product-list").innerHTML = estado.produtos.map(p => `
    <div class="editor-list-item">
      <span><strong>${p.nome}</strong> (R$ ${p.preco})</span>
      <button class="icon-btn" style="width:32px; height:32px; color:#e11d48;" onclick="removerProduto(${p.id})" title="Remover">
        <i data-lucide="trash-2" style="width:16px; height:16px;"></i>
      </button>
    </div>
  `).join("");

  // 8. Atualiza contadores e estatísticas
  document.getElementById("fav-count").textContent = favoritos.length;
  document.getElementById("stat-total-prods").textContent = estado.produtos.length;
  document.getElementById("stat-total-cats").textContent = categorias.length - 1;
  document.getElementById("stat-total-favs").textContent = favoritos.length;
  
  lucide.createIcons();
}

// ================= MODAL DE DETALHES AO CLICAR NA IMAGEM =================
function abrirDetalhes(id) {
  const prod = estado.produtos.find(p => p.id === id);
  if (!prod) return;

  const isFav = favoritos.includes(prod.id);
  document.getElementById("modal-prod-cat").textContent = `${prod.categoria} ${prod.etiqueta ? "• " + prod.etiqueta : ""}`;
  
  const conteudoModal = document.getElementById("modal-prod-content");
  conteudoModal.innerHTML = `
    <img src="${prod.img || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'}" alt="${prod.nome}" class="detail-img-full" />
    
    <div class="detail-meta-row">
      <span class="detail-store">Vendido por: ${prod.loja}</span>
      <span class="detail-rating">⭐ ${prod.avaliacao || "4.9 (Recomendado)"}</span>
    </div>

    <h2 class="detail-title">${prod.nome}</h2>
    <p class="detail-desc">${prod.descricao || "Produto selecionado pela nossa equipe. Clique no botão abaixo para acessar a página oficial do vendedor e concluir sua compra com segurança."}</p>
    
    <div class="detail-footer-box">
      <div>
        <span class="detail-price-label">Preço na loja parceira:</span>
        <span class="detail-price">R$ ${prod.preco}</span>
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn-outline" onclick="toggleFavorito(${prod.id}); abrirDetalhes(${prod.id});">
          <i data-lucide="heart"></i> ${isFav ? "Favoritado" : "Favoritar"}
        </button>
        <a href="${prod.link}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-lg">
          Ir para Compra <i data-lucide="external-link"></i>
        </a>
      </div>
    </div>
  `;

  document.getElementById("produto-modal").classList.add("open");
  lucide.createIcons();
}

function fecharDetalhes(e) {
  if (!e || e.target.id === "produto-modal" || e.target.closest(".icon-btn")) {
    document.getElementById("produto-modal").classList.remove("open");
  }
}

// ================= CONTROLES DO CARRETEL =================
function moverCarretel(direcao) {
  const track = document.getElementById("carousel-track");
  track.scrollBy({ left: direcao * 315, behavior: "smooth" });
}

function toggleAutoPlay() {
  const btn = document.getElementById("btn-autoplay");
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval);
    autoPlayInterval = null;
    btn.innerHTML = `<i data-lucide="play"></i> Girar Sozinho`;
  } else {
    autoPlayInterval = setInterval(() => {
      const track = document.getElementById("carousel-track");
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        moverCarretel(1);
      }
    }, 2200);
    btn.innerHTML = `<i data-lucide="pause"></i> Pausar Giro`;
  }
  lucide.createIcons();
}

function selecionarCategoria(cat) {
  categoriaAtiva = cat;
  renderizarTudo();
}

// ================= PERSONALIZAÇÃO AO VIVO =================
function togglePainelEditor() {
  document.getElementById("editor-drawer").classList.toggle("open");
}

function mudarCorTema(classeCor) {
  estado.theme = classeCor;
  salvarEstado();
  renderizarTudo();
  mostrarToast("Cor do tema atualizada!");
}

function alternarTemaEscuro() {
  estado.darkMode = !estado.darkMode;
  salvarEstado();
  renderizarTudo();
}

function atualizarTextos() {
  estado.storeName = document.getElementById("input-store-name").value;
  estado.storeTag = document.getElementById("input-store-tag").value;
  estado.heroTitle = document.getElementById("input-hero-title").value;
  estado.team = document.getElementById("input-team").value;
  salvarEstado();
  renderizarTudo();
}

function adicionarProduto(e) {
  e.preventDefault();
  const novo = {
    id: Date.now(),
    nome: document.getElementById("prod-name").value,
    preco: document.getElementById("prod-price").value,
    categoria: document.getElementById("prod-cat").value,
    loja: document.getElementById("prod-store").value,
    etiqueta: document.getElementById("prod-badge").value,
    descricao: document.getElementById("prod-desc").value,
    avaliacao: "5.0 (Novo na Vitrine)",
    link: document.getElementById("prod-link").value,
    img: document.getElementById("prod-img").value || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"
  };

  estado.produtos.unshift(novo);
  salvarEstado();
  e.target.reset();
  renderizarTudo();
  mostrarToast("Produto adicionado com sucesso!");
}

function removerProduto(id) {
  estado.produtos = estado.produtos.filter(p => p.id !== id);
  salvarEstado();
  renderizarTudo();
  mostrarToast("Produto removido.");
}

function resetarPadrao() {
  if (confirm("Deseja realmente restaurar os dados originais?")) {
    estado = structuredClone(DADOS_PADRAO);
    salvarEstado();
    renderizarTudo();
    mostrarToast("Dados originais restaurados!");
  }
}

// ================= FAVORITOS & MODO APRESENTAÇÃO =================
function toggleFavorito(id) {
  if (favoritos.includes(id)) {
    favoritos = favoritos.filter(item => item !== id);
    mostrarToast("Removido dos favoritos.");
  } else {
    favoritos.push(id);
    mostrarToast("Adicionado aos favoritos!");
  }
  localStorage.setItem("vitrine_favs_v2", JSON.stringify(favoritos));
  renderizarTudo();
}

function abrirFavoritos() {
  const modal = document.getElementById("fav-modal");
  const lista = document.getElementById("fav-list");
  const itens = estado.produtos.filter(p => favoritos.includes(p.id));

  lista.innerHTML = itens.length
    ? itens.map(p => `
        <div class="editor-list-item" style="margin-bottom:12px;">
          <div style="cursor:pointer;" onclick="fecharFavoritos(); abrirDetalhes(${p.id});">
            <strong>${p.nome}</strong><br/>
            <small style="color:var(--text-muted);">R$ ${p.preco} • ${p.loja}</small>
          </div>
          <a href="${p.link}" target="_blank" class="btn-primary btn-sm">Comprar</a>
        </div>
      `).join("")
    : `<p style="color:var(--text-muted); text-align:center; padding: 20px;">Você ainda não favoritou nenhum produto.</p>`;

  modal.classList.add("open");
  lucide.createIcons();
}

function fecharFavoritos(e) {
  if (!e || e.target.id === "fav-modal" || e.target.closest(".icon-btn")) {
    document.getElementById("fav-modal").classList.remove("open");
  }
}

function toggleModoApresentacao() {
  document.body.classList.toggle("presentation-mode");
  const ativo = document.body.classList.contains("presentation-mode");
  document.getElementById("btn-presentation").textContent = ativo
    ? "Mostrar botão de editar"
    : "Ocultar botão de editar (Modo Apresentação)";
}

// Inicializa o site ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
  renderizarTudo();
});
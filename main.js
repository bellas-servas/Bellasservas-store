/* ==========================================================================
   Bella's Serva's Boutique Store — Comportamentos gerais do site
   ========================================================================== */

/* ---------- Menu mobile ---------- */
function initNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    const aberto = nav.classList.contains("open");
    toggle.setAttribute("aria-expanded", aberto ? "true" : "false");
  });
}

/* ---------- Ano no rodapé ---------- */
function initFooterYear() {
  document.querySelectorAll(".footer-year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------- Toast (aviso rápido, ex: "Produto adicionado ao carrinho") ---------- */
function mostrarToast(mensagem) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = mensagem;
  toast.classList.add("show");
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------- Card de produto (reutilizado na home e na página de produtos) ---------- */
function cardProdutoHTML(produto) {
  const precoAtual = produto.precoPromo ?? produto.preco;
  const favorito = Favorites.eFavorito(produto.id);
  return `
    <article class="product-card" data-id="${produto.id}">
      <div class="product-media">
        ${produto.novo ? '<span class="product-badge">Novo</span>' : ""}
        ${produto.precoPromo ? '<span class="product-badge promo">Promoção</span>' : ""}
        <button class="fav-btn ${favorito ? "active" : ""}" aria-label="Favoritar ${produto.nome}" onclick="alternarFavorito('${produto.id}', this)">
          ${favorito ? "♥" : "♡"}
        </button>
        <a href="produto.html?id=${produto.id}">
          <div class="placeholder-art"></div>
        </a>
      </div>
      <div class="product-info">
        <div class="product-cat">${produto.categoria}</div>
        <h3 class="product-name"><a href="produto.html?id=${produto.id}">${produto.nome}</a></h3>
        <div class="product-price">
          <span class="price-current">${formatarPreco(precoAtual)}</span>
          ${produto.precoPromo ? `<span class="price-old">${formatarPreco(produto.preco)}</span>` : ""}
        </div>
        <div class="product-actions">
          <a href="produto.html?id=${produto.id}" class="btn btn-outline">Ver</a>
          <button class="btn btn-primary" onclick="adicionarRapido('${produto.id}')">Adicionar</button>
        </div>
      </div>
    </article>
  `;
}

function alternarFavorito(produtoId, botao) {
  const ativo = Favorites.alternar(produtoId);
  botao.classList.toggle("active", ativo);
  botao.textContent = ativo ? "♥" : "♡";
  mostrarToast(ativo ? "Adicionado aos favoritos" : "Removido dos favoritos");
}

function adicionarRapido(produtoId) {
  const produto = PRODUCTS.find(p => p.id === produtoId);
  if (!produto) return;
  Cart.adicionar(produtoId, produto.tamanhos[0], produto.cores[0], 1);
  mostrarToast(`${produto.nome} adicionado ao carrinho`);
}

/* ---------- FAQ acordeão ---------- */
function initFAQ() {
  document.querySelectorAll(".faq-item").forEach(item => {
    const pergunta = item.querySelector(".faq-question");
    if (!pergunta) return;
    pergunta.addEventListener("click", () => {
      const jaAberto = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(i => i.classList.remove("open"));
      if (!jaAberto) item.classList.add("open");
    });
  });
}

/* ---------- Botão flutuante de WhatsApp ---------- */
function initWhatsAppFloat() {
  if (document.querySelector(".whatsapp-float")) return;
  const btn = document.createElement("a");
  btn.href = `https://wa.me/${WHATSAPP_NUMERO}`;
  btn.target = "_blank";
  btn.rel = "noopener";
  btn.className = "whatsapp-float";
  btn.setAttribute("aria-label", "Falar no WhatsApp");
  btn.innerHTML = "💬";
  document.body.appendChild(btn);
}

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initFooterYear();
  initFAQ();
  initWhatsAppFloat();
});

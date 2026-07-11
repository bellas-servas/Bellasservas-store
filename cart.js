/* ==========================================================================
   Bella's Serva's Boutique Store — Motor do carrinho
   -------------------------------------------------------------------------
   O carrinho fica guardado no localStorage do navegador (ou seja, some se a
   cliente trocar de aparelho, mas continua lá se ela fechar e voltar no
   mesmo navegador). Isso é de graça e não precisa de nenhum servidor.
   ========================================================================== */

const CART_KEY = "bellas_cart_v1";
const FAVORITES_KEY = "bellas_favorites_v1";

/* >>> COLOQUE AQUI O NÚMERO DE WHATSAPP DA LOJA (com DDD e código do país) */
const WHATSAPP_NUMERO = "5591981440163"; // Bella's Serva's Boutique Store
const INSTAGRAM_URL = "https://www.instagram.com/bellas_servas";
const EMAIL_LOJA = "bellasservas@gmail.com";
const WHATSAPP_DISPLAY = "+55 91 98144-0163";

const FRETE_PADRAO = 19.9;
const FRETE_GRATIS_ACIMA_DE = 300;

const CUPONS = {
  "BEMVINDA10": 0.10,
  "SERVAS15": 0.15
};

const Cart = {
  itens() {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  },

  salvar(itens) {
    localStorage.setItem(CART_KEY, JSON.stringify(itens));
    this.atualizarBadge();
  },

  adicionar(produtoId, tamanho, cor, quantidade = 1) {
    const itens = this.itens();
    const existente = itens.find(
      i => i.produtoId === produtoId && i.tamanho === tamanho && i.cor === cor
    );
    if (existente) {
      existente.quantidade += quantidade;
    } else {
      itens.push({ produtoId, tamanho, cor, quantidade });
    }
    this.salvar(itens);
  },

  atualizarQuantidade(index, quantidade) {
    const itens = this.itens();
    if (!itens[index]) return;
    itens[index].quantidade = Math.max(1, quantidade);
    this.salvar(itens);
  },

  remover(index) {
    const itens = this.itens();
    itens.splice(index, 1);
    this.salvar(itens);
  },

  limpar() {
    this.salvar([]);
  },

  totalItens() {
    return this.itens().reduce((soma, i) => soma + i.quantidade, 0);
  },

  subtotal() {
    const itens = this.itens();
    return itens.reduce((soma, item) => {
      const produto = PRODUCTS.find(p => p.id === item.produtoId);
      if (!produto) return soma;
      const preco = produto.precoPromo ?? produto.preco;
      return soma + preco * item.quantidade;
    }, 0);
  },

  cupomAtivo() {
    return sessionStorage.getItem("bellas_cupom") || null;
  },

  aplicarCupom(codigo) {
    const cod = (codigo || "").trim().toUpperCase();
    if (CUPONS[cod]) {
      sessionStorage.setItem("bellas_cupom", cod);
      return { ok: true, desconto: CUPONS[cod] };
    }
    return { ok: false };
  },

  removerCupom() {
    sessionStorage.removeItem("bellas_cupom");
  },

  descontoValor() {
    const cupom = this.cupomAtivo();
    if (!cupom || !CUPONS[cupom]) return 0;
    return this.subtotal() * CUPONS[cupom];
  },

  frete() {
    const subtotal = this.subtotal() - this.descontoValor();
    if (this.itens().length === 0) return 0;
    return subtotal >= FRETE_GRATIS_ACIMA_DE ? 0 : FRETE_PADRAO;
  },

  total() {
    return Math.max(0, this.subtotal() - this.descontoValor()) + this.frete();
  },

  atualizarBadge() {
    document.querySelectorAll(".cart-count").forEach(el => {
      el.textContent = this.totalItens();
    });
  },

  /* Monta o link do WhatsApp com o pedido já escrito, para a etapa manual
     de pagamento (Pix combinado diretamente com a cliente). */
  linkWhatsAppPedido(dadosCliente) {
    const itens = this.itens();
    let mensagem = `Olá! Gostaria de finalizar este pedido na *Bella's Serva's Boutique Store*:%0A%0A`;
    itens.forEach(item => {
      const produto = PRODUCTS.find(p => p.id === item.produtoId);
      if (!produto) return;
      const preco = produto.precoPromo ?? produto.preco;
      mensagem += `• ${produto.nome} (Tam. ${item.tamanho}, Cor: ${item.cor}) x${item.quantidade} — ${formatarPreco(preco * item.quantidade)}%0A`;
    });
    mensagem += `%0ASubtotal: ${formatarPreco(this.subtotal())}%0A`;
    if (this.descontoValor() > 0) {
      mensagem += `Desconto (${this.cupomAtivo()}): -${formatarPreco(this.descontoValor())}%0A`;
    }
    mensagem += `Frete: ${this.frete() === 0 ? "Grátis" : formatarPreco(this.frete())}%0A`;
    mensagem += `*Total: ${formatarPreco(this.total())}*%0A%0A`;
    if (dadosCliente) {
      mensagem += `Nome: ${dadosCliente.nome}%0AEndereço: ${dadosCliente.endereco}%0A`;
    }
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${mensagem}`;
  }
};

const Favorites = {
  lista() {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  },
  alternar(produtoId) {
    let lista = this.lista();
    if (lista.includes(produtoId)) {
      lista = lista.filter(id => id !== produtoId);
    } else {
      lista.push(produtoId);
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(lista));
    return lista.includes(produtoId);
  },
  eFavorito(produtoId) {
    return this.lista().includes(produtoId);
  }
};

document.addEventListener("DOMContentLoaded", () => Cart.atualizarBadge());

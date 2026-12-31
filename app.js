const state = {
  activeTab: "shop",
  userIdStart: 2487,
  cart: [],
  storeInventory: [
    { id: "v-1", name: "Pack Executivo Virtus", price: 197.0, tag: "Inventário Próprio" },
    { id: "v-2", name: "Mentoria Digital & Conversão", price: 297.0, tag: "Inventário Próprio" }
  ],
  affiliateInventory: [
    { id: "a-1", name: "Oferta Parceira Afiliado #01", price: 97.0, tag: "Catálogo Afiliado" }
  ],
  socialPosts: [],
  reelsFeed: [],
  githubConfig: {
    owner: "Kauevidalouca8274",
    repo: "VIRTUS-SHOP",
    branch: "main"
  }
};

const appRoot = document.getElementById("appRoot");
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.activeTab = btn.dataset.tab;
    render();
  });
});

function addToCart(item) {
  state.cart.push(item);
  render();
}

function render() {
  if (state.activeTab === "shop") {
    appRoot.innerHTML = `
      <div class="card">
        <h2>Virtus Shop — Inventário Oficial da Loja</h2>
        <p class="muted">Catálogo próprio separado de listagens de afiliados. Carrinho atual: <strong>${state.cart.length}</strong> item(ns).</p>
      </div>
      <div class="grid">
        ${state.storeInventory
          .map(
            (item) => `
          <div class="card">
            <span class="id-pill">${item.tag}</span>
            <h3 style="margin-top:10px;">${item.name}</h3>
            <p class="price">R$ ${item.price.toFixed(2)}</p>
            <div class="row-gap">
              <button class="btn-primary" onclick='addToCart(${JSON.stringify(item)})'>Adicionar ao carrinho</button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
    return;
  }

  if (state.activeTab === "social") {
    appRoot.innerHTML = `
      <div class="card">
        <h2>Virtus Social</h2>
        <p class="muted">Feed iniciado vazio até entrarem utilizadores reais (${state.socialPosts.length} publicação(ões)).</p>
        <div class="row-gap">
          <input id="newPostInput" type="text" placeholder="Escreva uma publicação real..." />
          <button class="btn-primary" id="publishPostBtn" type="button">Publicar</button>
        </div>
      </div>
      ${state.socialPosts.map((p) => `<div class="card"><p>${p}</p></div>`).join("")}
    `;
    document.getElementById("publishPostBtn").addEventListener("click", () => {
      const val = document.getElementById("newPostInput").value.trim();
      if (!val) return;
      state.socialPosts.unshift(val);
      render();
    });
    return;
  }

  if (state.activeTab === "reels") {
    appRoot.innerHTML = `
      <div class="card">
        <h2>Virtus Reels</h2>
        <p class="muted">Feed vertical sem conteúdos falsos iniciais (${state.reelsFeed.length} reel(s)).</p>
      </div>
    `;
    return;
  }

  if (state.activeTab === "marketplace") {
    appRoot.innerHTML = `
      <div class="card">
        <h2>Virtus Marketplace — Listagens de Afiliados</h2>
        <p class="muted">Área isolada do inventário oficial da loja.</p>
      </div>
      <div class="grid">
        ${state.affiliateInventory
          .map(
            (item) => `
          <div class="card">
            <span class="id-pill">${item.tag}</span>
            <h3 style="margin-top:10px;">${item.name}</h3>
            <p class="price">R$ ${item.price.toFixed(2)}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `;
    return;
  }

  if (state.activeTab === "conta") {
    appRoot.innerHTML = `
      <div class="card">
        <h2>Virtus Conta</h2>
        <p class="muted">Sequência de IDs iniciada em #${state.userIdStart}. Suporte para acesso Google / iCloud e planos mensais.</p>
      </div>
    `;
    return;
  }

  appRoot.innerHTML = `
    <div class="card">
      <h2>Virtus Admin &amp; Integração GitHub</h2>
      <p class="muted">Repositório configurado: <strong>${state.githubConfig.owner}/${state.githubConfig.repo}</strong> (${state.githubConfig.branch}).</p>
      <div class="row-gap">
        <button class="btn-outline" id="exportStateBtn" type="button">Exportar estado JSON</button>
      </div>
      <pre id="statePreview" class="card" style="margin-top:14px;overflow:auto;font-size:0.8rem;"></pre>
    </div>
  `;
  document.getElementById("exportStateBtn").addEventListener("click", () => {
    document.getElementById("statePreview").textContent = JSON.stringify(state, null, 2);
  });
}

render();

/* ==========================================================
   app.js — sessão (simulada), proteção de rotas e "shell"
   (cabeçalho do hóspede / menu lateral do painel interno).
   ATENÇÃO: autenticação aqui é só uma simulação em localStorage.
   Em produção use um backend real (veja docs/03-tecnologias.md).
   ========================================================== */
const HOTEL = { nome: "Hotel Marsala", sub: "Hospedagem & Experiência" };

const NAV = {
  guest: [
    ["inicio.html", "Início"],
    ["reservas.html", "Reservas"],
    ["acomodacoes.html", "Acomodações"],
    ["infraestrutura.html", "Infraestrutura"],
    ["localizacao.html", "Localização"],
    ["avaliacoes.html", "Avaliações & Pré-check-in"],
  ],
  admin: [
    ["dashboard.html", "Operação (PMS)"],
    ["comunicacao.html", "Comunicação interna"],
    ["rh.html", "RH & Treinamentos"],
    ["financeiro.html", "Financeiro & Estoque"],
    ["manutencao.html", "Manutenção"],
  ],
};

const Session = {
  get() { try { return JSON.parse(localStorage.getItem("hotel_session")); } catch { return null; } },
  set(role, name) { localStorage.setItem("hotel_session", JSON.stringify({ role, name })); },
  clear() { localStorage.removeItem("hotel_session"); },
};

function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

function guard() {
  const need = document.body.dataset.guard; // "guest" | "admin"
  if (!need) return true;
  const s = Session.get();
  if (!s || s.role !== need) {
    location.href = need === "admin" ? "login.html" : "login.html";
    return false;
  }
  return true;
}

function nav(role, active) {
  return NAV[role].map(([href, label]) =>
    `<a href="${href}" class="${href === active ? "active" : ""}">${label}</a>`).join("");
}

function logout() { Session.clear(); location.href = "../index.html"; }

function buildShell() {
  const role = document.body.dataset.guard;
  const active = document.body.dataset.active;
  const page = document.getElementById("page");
  if (!role || !page) return;
  const s = Session.get() || { name: "Visitante" };

  if (role === "guest") {
    const wrap = document.createElement("div");
    wrap.innerHTML = `
      <header class="g-header"><div class="container">
        <a class="g-brand" href="inicio.html">${HOTEL.nome}</a>
        <nav class="g-nav">${nav("guest", active)}</nav>
        <div class="g-user"><span class="muted">Olá, ${s.name}</span>
          <button class="btn btn-ghost" onclick="logout()">Sair</button></div>
      </div></header>
      <main class="container section"></main>
      <footer class="g-footer">© ${new Date().getFullYear()} ${HOTEL.nome} — protótipo</footer>`;
    wrap.querySelector("main").appendChild(page);
    document.body.prepend(wrap);
  } else {
    const wrap = document.createElement("div");
    wrap.className = "a-layout";
    wrap.innerHTML = `
      <aside class="a-side">
        <div class="brand">${HOTEL.nome}<small>Painel interno</small></div>
        <nav>${nav("admin", active)}</nav>
      </aside>
      <div class="a-main">
        <div class="a-top"><span class="who">${s.name} · ${new Date().toLocaleDateString("pt-BR")}</span>
          <button class="btn btn-outline btn-sm" onclick="logout()">Sair</button></div>
        <div id="slot"></div>
      </div>`;
    wrap.querySelector("#slot").appendChild(page);
    document.body.prepend(wrap);
  }
}

function initTabs() {
  document.querySelectorAll(".tabs").forEach(tabs => {
    tabs.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => {
      tabs.querySelectorAll("button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const group = tabs.dataset.group;
      document.querySelectorAll(`.tab-panel[data-group="${group}"]`).forEach(p =>
        p.classList.toggle("active", p.id === btn.dataset.tab));
    }));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (!guard()) return;
  buildShell();
  initTabs();
  const init = window.PAGES && window.PAGES[document.body.dataset.page];
  if (init) init();
});

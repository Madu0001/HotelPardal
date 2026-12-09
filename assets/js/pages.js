/* ==========================================================
   pages.js — lógica específica de cada página (dados simulados).
   Cada função é ligada ao <body data-page="..."> correspondente.
   ========================================================== */
window.PAGES = {};

/* ---------- Dados de exemplo (troque por chamadas à API) ---------- */
const ROOM_TYPES = [
  { id: "standard", nome: "Standard", preco: 280, cap: 2, foto: "../assets/img/quartos/standard.jpg", desc: "Conforto essencial para estadias práticas.", itens: ["Ar-condicionado", "Wi-Fi", "TV 40\"", "Frigobar"] },
  { id: "luxo", nome: "Luxo", preco: 450, cap: 3, foto: "../assets/img/quartos/luxo.jpg", desc: "Mais espaço, varanda e roupa de cama premium.", itens: ["Ar-condicionado", "Varanda", "Cofre", "Frigobar", "Banheira"] },
  { id: "familia", nome: "Família", preco: 620, cap: 5, foto: "../assets/img/quartos/familia.jpg", desc: "Ambientes integrados para toda a família.", itens: ["2 ambientes", "Ar-condicionado", "Cofre", "Frigobar", "Cozinha compacta"] },
];

/* ===================== HÓSPEDE ===================== */
PAGES.reservas = function () {
  const sel = document.getElementById("tipo");
  ROOM_TYPES.forEach(t => sel.add(new Option(`${t.nome} — R$ ${t.preco}/noite`, t.id)));
  const hoje = new Date().toISOString().slice(0, 10);
  const ci = document.getElementById("checkin"), co = document.getElementById("checkout");
  ci.min = co.min = hoje;

  document.getElementById("form-busca").addEventListener("submit", e => {
    e.preventDefault();
    const noites = Math.round((new Date(co.value) - new Date(ci.value)) / 864e5);
    if (!(noites > 0)) return toast("Check-out deve ser depois do check-in.");
    const tipo = ROOM_TYPES.find(t => t.id === sel.value);
    const disp = 1 + Math.floor(Math.random() * 6); // simulação de disponibilidade
    const total = noites * tipo.preco;
    document.getElementById("resultado").innerHTML = `
      <div class="card">
        <div class="row between">
          <div><h3>${tipo.nome}</h3>
            <span class="badge badge-ok">${disp} quartos disponíveis</span></div>
          <div style="text-align:right"><div class="price">R$ ${total.toLocaleString("pt-BR")}</div>
            <span class="small muted">${noites} noite(s)</span></div>
        </div>
        <hr style="border:0;border-top:1px solid var(--line);margin:1rem 0" />
        <h3>Pagamento (simulado)</h3>
        <div class="grid grid-2">
          <div class="field"><label>Nome no cartão</label><input placeholder="Como está no cartão" /></div>
          <div class="field"><label>Número</label><input placeholder="0000 0000 0000 0000" /></div>
        </div>
        <button class="btn btn-primary" onclick="toast('Reserva confirmada (simulação)!')">Confirmar reserva</button>
      </div>`;
  });
};

PAGES.acomodacoes = function () {
  document.getElementById("lista-quartos").innerHTML = ROOM_TYPES.map(t => `
    <article class="card room-card">
      <div class="photo"><img src="${t.foto}" alt="Quarto ${t.nome}" loading="lazy"></div>
      <h3>${t.nome}</h3>
      <p class="muted">${t.desc}</p>
      <div class="small">Até ${t.cap} hóspedes</div>
      <div class="tags">${t.itens.map(i => `<span class="tag">${i}</span>`).join("")}</div>
      <div class="row between"><span class="price">R$ ${t.preco}<small class="muted" style="font-size:.8rem"> /noite</small></span>
        <a class="btn btn-primary btn-sm" href="reservas.html">Reservar</a></div>
    </article>`).join("");
};

PAGES.avaliacoes = function () {
  document.getElementById("form-precheckin").addEventListener("submit", e => {
    e.preventDefault();
    toast("Pré-check-in (FNRH) enviado!");
  });
};

/* ===================== ADMIN ===================== */
PAGES.dashboard = function () {
  const status = ["vago", "ocupado", "ocupado", "ocupado", "limpeza", "manutencao"];
  const rooms = Array.from({ length: 36 }, (_, i) => ({
    n: 101 + (i % 12) + Math.floor(i / 12) * 100,
    s: status[(i * 7 + 3) % status.length],
  }));
  const labels = { vago: "Vago", ocupado: "Ocupado", limpeza: "Limpeza", manutencao: "Manutenção" };
  document.getElementById("room-grid").innerHTML = rooms.map(r =>
    `<div class="room ${r.s}" title="${labels[r.s]}">${r.n}<small>${labels[r.s]}</small></div>`).join("");

  const count = s => rooms.filter(r => r.s === s).length;
  const occ = Math.round(count("ocupado") / rooms.length * 100);
  document.getElementById("s-occ").textContent = occ + "%";
  document.getElementById("s-vago").textContent = count("vago");
  document.getElementById("s-man").textContent = count("manutencao");
  document.getElementById("s-lim").textContent = count("limpeza");
};

PAGES.financeiro = function () {
  const estoque = [
    { item: "Toalha de banho", qtd: 120, min: 80 },
    { item: "Lençol queen", qtd: 45, min: 60 },
    { item: "Shampoo (amenity)", qtd: 210, min: 150 },
    { item: "Sabonete", qtd: 90, min: 100 },
  ];
  document.getElementById("tbl-estoque").innerHTML = estoque.map(e => `
    <tr><td>${e.item}</td><td>${e.qtd}</td><td>${e.min}</td>
    <td>${e.qtd < e.min ? '<span class="badge badge-danger">Abaixo do mínimo</span>' : '<span class="badge badge-ok">OK</span>'}</td></tr>`).join("");

  document.getElementById("form-pos").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${f.get("quarto")}</td><td>${f.get("item")}</td><td>R$ ${Number(f.get("valor")).toFixed(2)}</td>`;
    document.getElementById("tbl-pos").prepend(tr);
    e.target.reset();
    toast("Consumo lançado no quarto (simulação).");
  });
};

PAGES.manutencao = function () {
  document.getElementById("form-os").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>#${Math.floor(Math.random() * 900 + 100)}</td><td>${f.get("local")}</td><td>${f.get("problema")}</td>
      <td><span class="badge badge-warn">Aberta</span></td>`;
    document.getElementById("tbl-os").prepend(tr);
    e.target.reset();
    toast("O.S. aberta.");
  });
};

/* ===================== AUTENTICAÇÃO (SIMULADA) ===================== */
PAGES.loginHospede = function () {
  document.getElementById("form-login").addEventListener("submit", e => {
    e.preventDefault();
    const email = new FormData(e.target).get("email");
    Session.set("guest", email.split("@")[0]);
    location.href = "inicio.html";
  });
};
PAGES.cadastro = function () {
  document.getElementById("form-cadastro").addEventListener("submit", e => {
    e.preventDefault();
    const nome = new FormData(e.target).get("nome").split(" ")[0];
    Session.set("guest", nome);
    location.href = "reservas.html"; // novo hóspede entra direto no fluxo de reservas
  });
};
PAGES.loginAdmin = function () {
  document.getElementById("form-login").addEventListener("submit", e => {
    e.preventDefault();
    const user = new FormData(e.target).get("usuario");
    Session.set("admin", user);
    location.href = "dashboard.html";
  });
};

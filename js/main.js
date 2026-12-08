/* =====================================================================
   ANIMAÇÕES DO SITE
   1) ANIMAÇÃO DA LOGO
   Uma bolinha azul percorre algumas conexões da logo, na abertura.
   Para mudar o caminho, edite a lista PONTOS (coordenadas dos nós da
   logo). Para mudar a velocidade, altere DURACAO.
   Para tirar a animação, basta apagar a linha <script src="js/main.js">
   do index.html.
   ===================================================================== */
(function () {
  const svg = document.getElementById("markSvg");
  if (!svg) return;

  const PONTOS = [[98, 15], [117, 85], [74, 138], [123, 205], [181, 221]];
  const DURACAO = "3.2s";

  const caminho = "M" + PONTOS.map(p => p.join(" ")).join("L");
  const ns = "http://www.w3.org/2000/svg";

  const bolinha = document.createElementNS(ns, "circle");
  bolinha.setAttribute("r", "9");
  bolinha.setAttribute("class", "pulse");

  const movimento = document.createElementNS(ns, "animateMotion");
  movimento.setAttribute("dur", DURACAO);
  movimento.setAttribute("repeatCount", "indefinite");
  movimento.setAttribute("path", caminho);

  bolinha.appendChild(movimento);
  svg.appendChild(bolinha);
})();


/* =====================================================================
   PARTE DINÂMICA
   Tudo abaixo é opcional. Cada bloco funciona sozinho: se quiser tirar
   um efeito, apague só o bloco dele.
   Quem pediu "menos movimento" no sistema não vê as animações.
   ===================================================================== */
const MENOS_MOVIMENTO = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- Rede animada no fundo da abertura ----------
   Pontos que flutuam e se ligam quando ficam perto, como a logo.
   Ajustes: QUANTIDADE (pontos por área), DISTANCIA (alcance das linhas). */
(function () {
  const canvas = document.querySelector(".rede");
  if (!canvas || MENOS_MOVIMENTO) return;
  const ctx = canvas.getContext("2d");
  const QUANTIDADE = 0.00009;   // pontos por pixel² (mais = rede mais cheia)
  const DISTANCIA = 130;        // distância máxima para ligar dois pontos
  let pontos = [], w = 0, h = 0, cor = "#1238b8", mouse = null, visivel = true;

  function corDestaque() {
    // lê a cor de destaque (--acc) já resolvida para o tema claro ou escuro
    const t = document.createElement("span"); t.style.color = "var(--acc)";
    document.body.appendChild(t); cor = getComputedStyle(t).color; t.remove();
  }
  function iniciar() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(18, Math.min(90, Math.round(w * h * QUANTIDADE)));
    pontos = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35
    }));
    corDestaque();
  }
  function desenhar() {
    if (visivel) {
      ctx.clearRect(0, 0, w, h);
      for (const p of pontos) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      const todos = mouse ? pontos.concat([mouse]) : pontos;
      ctx.strokeStyle = cor; ctx.fillStyle = cor;
      for (let i = 0; i < todos.length; i++) {
        for (let j = i + 1; j < todos.length; j++) {
          const dx = todos[i].x - todos[j].x, dy = todos[i].y - todos[j].y;
          const d = Math.hypot(dx, dy);
          if (d < DISTANCIA) {
            ctx.globalAlpha = (1 - d / DISTANCIA) * .5;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(todos[i].x, todos[i].y); ctx.lineTo(todos[j].x, todos[j].y); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = .8;
      for (const p of pontos) { ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(desenhar);
  }
  const area = canvas.parentElement;
  area.addEventListener("pointermove", e => {
    const r = canvas.getBoundingClientRect();
    mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  area.addEventListener("pointerleave", () => { mouse = null; });
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(canvas);
  window.addEventListener("resize", iniciar);
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", corDestaque);
  iniciar(); desenhar();
})();


/* ---------- Palavras que trocam na abertura ----------
   As frases ficam no index.html, em data-palavras. INTERVALO em milissegundos. */
(function () {
  const el = document.querySelector(".rotate .word");
  if (!el || MENOS_MOVIMENTO) return;
  const palavras = el.dataset.palavras.split("|");
  const INTERVALO = 2600;
  let i = 0;
  setInterval(() => {
    el.classList.add("saindo");
    setTimeout(() => {
      i = (i + 1) % palavras.length;
      el.textContent = palavras[i];
      el.classList.remove("saindo"); el.classList.add("entrando");
      el.offsetWidth; // reinicia a transição
      el.classList.remove("entrando");
    }, 350);
  }, INTERVALO);
})();


/* ---------- Conteúdo aparece suavemente ao rolar ---------- */
(function () {
  if (MENOS_MOVIMENTO || !("IntersectionObserver" in window)) return;
  const alvos = document.querySelectorAll(
    "section h2, .body > p, .sub, .areas li, .ev li, .timeline li, .post, .more, .contacts li"
  );
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  alvos.forEach(el => {
    // itens da mesma lista entram um depois do outro
    const irmaos = [...el.parentElement.children];
    el.style.transitionDelay = Math.min(irmaos.indexOf(el), 6) * 80 + "ms";
    el.classList.add("reveal");
    obs.observe(el);
  });
})();


/* ---------- Linha do tempo: a linha azul "enche" conforme a rolagem ---------- */
(function () {
  const linha = document.querySelector(".timeline");
  if (!linha || MENOS_MOVIMENTO) return;
  function atualizar() {
    const r = linha.getBoundingClientRect();
    const feito = (window.innerHeight * .6 - r.top) / r.height;
    linha.style.setProperty("--progresso", Math.max(0, Math.min(1, feito)) * 100 + "%");
  }
  window.addEventListener("scroll", atualizar, { passive: true });
  atualizar();
})();


/* ---------- Cabeçalho: sombra ao rolar e link da seção atual ---------- */
(function () {
  const header = document.querySelector("header");
  const links = [...document.querySelectorAll("nav a")];
  const secoes = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  function atualizar() {
    header.classList.toggle("rolou", window.scrollY > 8);
    let atual = null;
    for (const s of secoes) if (s.getBoundingClientRect().top < window.innerHeight * .35) atual = s;
    links.forEach(a => a.classList.toggle("ativo", atual && a.getAttribute("href") === "#" + atual.id));
  }
  window.addEventListener("scroll", atualizar, { passive: true });
  atualizar();
})();


/* ---------- Menu do celular ---------- */
(function () {
  const btn = document.querySelector(".menu-btn");
  const menu = document.getElementById("menu");
  if (!btn || !menu) return;
  btn.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    btn.setAttribute("aria-expanded", aberto);
    btn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  menu.addEventListener("click", e => {
    if (e.target.tagName === "A") { menu.classList.remove("aberto"); btn.setAttribute("aria-expanded", "false"); }
  });
})();

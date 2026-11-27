(() => {
  const dados = window.MOODBOARD;
  const textos = Object.assign({
    titulo: "Moodboard", subtitulo: "", descricao: "",
    botaoEmbaralhar: "↻ Embaralhar", botaoGrade: "▦ Grade", botaoTema: "◐ Tema",
    filtroTodas: "todas", contador: "{n} imagens", rodape: "",
  }, dados.textos || {});
  const mural = document.getElementById("mural");
  const filtros = document.getElementById("filtros");
  let imagens = [...dados.imagens];
  let filtroAtual = "todas";

  // ---------- Textos ----------
  const h1 = document.getElementById("titulo");
  const [primeira, ...resto] = textos.titulo.trim().split(/\s+/);
  const em = document.createElement("em");
  h1.textContent = "";
  if (resto.length) { h1.append(primeira + " "); em.textContent = resto.join(" "); }
  else { em.textContent = primeira; }
  h1.append(em);
  document.getElementById("subtitulo").textContent = textos.subtitulo;
  document.title = textos.titulo;
  if (textos.descricao) document.querySelector('meta[name="description"]').setAttribute("content", textos.descricao);
  document.getElementById("embaralhar").textContent = textos.botaoEmbaralhar;
  document.getElementById("densidade").textContent = textos.botaoGrade;
  document.getElementById("tema").textContent = textos.botaoTema;
  document.getElementById("rodape-texto").textContent = textos.rodape;

  // ---------- Animação de entrada ao rolar ----------
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visivel");
        observador.unobserve(e.target);
      }
    });
  }, { rootMargin: "0px 0px -40px 0px" });

  // ---------- Montar o mural ----------
  function montar() {
    mural.innerHTML = "";
    imagens.forEach((img, i) => {
      const fig = document.createElement("figure");
      fig.className = "item";
      fig.dataset.tags = (img.tags || []).join(" ");
      fig.style.transitionDelay = `${(i % 6) * 60}ms`;
      const el = document.createElement("img");
      el.src = img.src; el.alt = ""; el.loading = "lazy";
      fig.appendChild(el);
      fig.addEventListener("click", () => abrir(img));
      mural.appendChild(fig);
      observador.observe(fig);
    });
    aplicarFiltro();
  }

  // ---------- Filtros ----------
  const tags = ["todas", ...new Set(dados.imagens.flatMap((i) => i.tags || []))];
  if (tags.length > 1) {
    tags.forEach((t) => {
      const b = document.createElement("button");
      b.className = "botao" + (t === "todas" ? " ativo" : "");
      b.textContent = t === "todas" ? textos.filtroTodas : t;
      b.onclick = () => {
        filtroAtual = t;
        filtros.querySelectorAll(".botao").forEach((x) => x.classList.toggle("ativo", x === b));
        aplicarFiltro();
      };
      filtros.appendChild(b);
    });
  }

  function aplicarFiltro() {
    let n = 0;
    mural.querySelectorAll(".item").forEach((el) => {
      const mostra = filtroAtual === "todas" || el.dataset.tags.split(" ").includes(filtroAtual);
      el.classList.toggle("oculto", !mostra);
      if (mostra) n++;
    });
    document.getElementById("contador").textContent = textos.contador.replace("{n}", n);
  }

  // ---------- Botões ----------
  document.getElementById("embaralhar").onclick = () => {
    imagens.sort(() => Math.random() - 0.5);
    montar();
  };

  const densidades = [4, 5, 3];
  let d = 0;
  document.getElementById("densidade").onclick = () => {
    d = (d + 1) % densidades.length;
    document.documentElement.style.setProperty("--colunas", densidades[d]);
  };

  const raiz = document.documentElement;
  try { if (localStorage.getItem("tema")) raiz.dataset.tema = localStorage.getItem("tema"); } catch {}
  document.getElementById("tema").onclick = () => {
    raiz.dataset.tema = raiz.dataset.tema === "escuro" ? "claro" : "escuro";
    try { localStorage.setItem("tema", raiz.dataset.tema); } catch {}
  };

  // ---------- Lightbox ----------
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  let atual = 0;

  const visiveis = () => imagens.filter(
    (i) => filtroAtual === "todas" || (i.tags || []).includes(filtroAtual)
  );

  function abrir(img) {
    atual = visiveis().indexOf(img);
    mostrar();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function mostrar() {
    const img = visiveis()[atual];
    lbImg.src = img.src;
    lbImg.style.animation = "none"; lbImg.offsetHeight; lbImg.style.animation = "";
  }
  function passo(n) {
    const total = visiveis().length;
    atual = (atual + n + total) % total;
    mostrar();
  }
  function fechar() { lb.hidden = true; document.body.style.overflow = ""; }

  document.getElementById("lb-fechar").onclick = fechar;
  document.getElementById("lb-ant").onclick = (e) => { e.stopPropagation(); passo(-1); };
  document.getElementById("lb-prox").onclick = (e) => { e.stopPropagation(); passo(1); };
  lb.addEventListener("click", (e) => { if (e.target === lb) fechar(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") fechar();
    if (e.key === "ArrowLeft") passo(-1);
    if (e.key === "ArrowRight") passo(1);
  });

  // Deslizar no celular
  let x0 = null;
  lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX));
  lb.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) passo(dx < 0 ? 1 : -1);
    x0 = null;
  });

  montar();
})();

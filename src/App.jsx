import { useEffect, useState } from "react";

/* ============================================================
   CONFIGURAÇÃO: preencha estes campos antes de publicar.
   Tudo que falta está concentrado aqui, no topo do arquivo.
   ============================================================ */
const CONFIG = {
  email: "davimcoder@gmail.com",
  // WhatsApp: só números, com DDI e DDD. Ex.: "5586999999999".
  // Vazio = botão escondido.
  whatsapp: "86988100050",
  github: "https://github.com/MoreiraCoder", // ex.: "https://github.com/seu-usuario"
  linkedin: "https://www.linkedin.com/in/davimoreira05/", // ex.: "https://www.linkedin.com/in/seu-usuario"
  curriculo: "/curriculo.pdf", // coloque o PDF em /public/curriculo.pdf
  foto: "/foto.jpg", // coloque sua foto em /public/foto.jpg (quadrada, ~600x600)
  // Chave gratuita em https://web3forms.com (cadastre com seu e-mail)
  web3formsKey: "", // sem chave, o formulário abre o e-mail do visitante já preenchido
};

const linkWhatsApp = (mensagem = "Olá, Davi! Vim pelo seu site e quero conversar sobre um projeto.") =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`;

const links = [
  ["Home", "#home"],
  ["Sobre", "#sobre"],
  ["Projetos", "#projetos"],
  ["Tecnologias", "#tecnologias"],
  ["Contato", "#contato"],
];

const projetos = [
  {
    nome: "Ofício",
    tipo: "Projeto conceito",
    desc: "Landing page para ateliê de móveis. O visitante troca o acabamento das peças e vê o resultado na hora, sem recarregar a página.",
    destaque: "Seletor de acabamentos em tempo real, ilustrações em SVG e zero dependências.",
    tags: ["HTML", "CSS", "JavaScript"],
    imagem: "/projetos/oficio.webp", // screenshot em /public/projetos/
    github: "",
    demo: "",
  },
  {
    nome: "Fiore Gelatto",
    tipo: "Projeto conceito",
    desc: "Site institucional para gelateria comercial, pensado para o cliente encontrar sabores, horários e localização em segundos.",
    destaque: "Tailwind CSS em arquivo único: carrega rápido e é simples de manter.",
    tags: ["Tailwind CSS", "HTML5"],
    imagem: "/projetos/fiore-gelatto.webp",
    github: "",
    demo: "",
  },
  {
    nome: "Black Gold",
    tipo: "Projeto conceito",
    desc: "Plataforma de agendamento para barbearia, com fluxo direto para o cliente marcar horário sem fricção.",
    destaque: "Interface em React com componentes reutilizáveis e detalhes visuais refinados.",
    tags: ["React", "CSS"],
    imagem: "/projetos/black-gold.webp",
    github: "",
    demo: "",
  },
];

/* Ícones via CDN do devicon: funcionam sem depender de arquivos locais.
   Se um dia quiser offline, baixe os SVGs para /public/icons/ e troque os src. */
const icon = (slug) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`;

const techs = [
  { nome: "HTML5", src: icon("html5") },
  { nome: "CSS3", src: icon("css3") },
  { nome: "JavaScript", src: icon("javascript") },
  { nome: "React", src: icon("react") },
  { nome: "Tailwind", src: icon("tailwindcss") },
];

const skills = ["Orientação a componentes", "Foco em acessibilidade", "Clean Code", "Performance Web"];

/*
  Superfícies de vidro reutilizáveis.
  PERFORMANCE: o backdrop-blur só vale de md (768px) para cima. No celular o vidro
  é simulado com gradiente + borda + brilho interno, que não custa quase nada na GPU.
*/
const glass =
  "bg-linear-to-br from-white/9 to-white/3 md:backdrop-blur-xl border border-white/10 shadow-[0_4px_16px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] md:shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)]";
const glassNav =
  "bg-[#0d0a18]/90 md:bg-[#0d0a18]/60 md:backdrop-blur-xl border border-white/10 shadow-[0_4px_16px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] md:shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)]";
const glassHover =
  "md:transition-all md:duration-300 md:hover:from-white/[0.13] md:hover:to-white/[0.05] md:hover:border-white/20 md:hover:-translate-y-1 md:hover:shadow-[0_16px_48px_rgba(124,58,237,0.25),inset_0_1px_0_rgba(255,255,255,0.18)]";
const chip = "text-xs px-3.5 py-1.5 rounded-full bg-white/6 border border-white/10 text-zinc-200";
const field =
  "w-full bg-white/4 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-400/70 focus:bg-white/[0.07] focus:ring-4 focus:ring-blue-500/10 transition-all";
const iconBox =
  "w-9 h-9 shrink-0 rounded-full bg-white/6 border border-white/10 flex items-center justify-center text-blue-300";
const botaoPrimario =
  "group relative inline-flex items-center gap-2 overflow-hidden px-7 py-3 rounded-full text-sm font-semibold text-white bg-blue-600 shadow-[0_8px_24px_rgba(37,99,235,0.35)] hover:bg-blue-500 hover:shadow-[0_10px_28px_rgba(37,99,235,0.45)] hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white";
const botaoSecundario =
  "inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-zinc-100 bg-white/6 border border-white/15 hover:bg-white/12 hover:border-white/25 hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";

const Titulo = ({ children }) => (
  <h2 className="font-bold text-3xl md:text-4xl tracking-tight">{children}</h2>
);

/*
  Fallbacks de imagem: se um arquivo de /public ainda não existir
  (ou um ícone do CDN falhar), o site mostra uma alternativa desenhada
  em vez do ícone de imagem quebrada. Assim ele nunca parece incompleto.
*/
const FotoPerfil = () => {
  const [erro, setErro] = useState(false);
  if (erro) {
    return (
      <div
        role="img"
        aria-label="Foto de Davi Moreira"
        className="absolute w-36 h-36 md:w-40 md:h-40 rounded-full bg-blue-600 border-2 border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.45)] flex items-center justify-center text-5xl font-extrabold tracking-tight text-white"
      >
        DM
      </div>
    );
  }
  return (
    <img
      src={CONFIG.foto}
      alt="Foto de Davi Moreira"
      width="160"
      height="160"
      onError={() => setErro(true)}
      className="absolute w-36 h-36 md:w-40 md:h-40 rounded-full object-cover border-2 border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
    />
  );
};

const gradientesProjeto = [
  "from-amber-500/25 via-blue-600/20 to-transparent",
  "from-pink-500/25 via-sky-600/20 to-transparent",
  "from-yellow-500/25 via-zinc-700/30 to-transparent",
];

const PreviaProjeto = ({ projeto, indice }) => {
  const [erro, setErro] = useState(false);
  if (erro) {
    return (
      <div
        role="img"
        aria-label={`Tela do projeto ${projeto.nome}`}
        className={`w-full h-full aspect-[8/5] bg-linear-to-br ${gradientesProjeto[indice % gradientesProjeto.length]} flex flex-col`}
      >
        <div className="flex items-center gap-1.5 px-5 py-4" aria-hidden>
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-3 px-6 text-center">
          <span className="text-3xl md:text-4xl font-extrabold tracking-tight text-white/90">{projeto.nome}</span>
          <span className="text-xs text-zinc-300">{projeto.tags.join(" · ")}</span>
        </div>
      </div>
    );
  }
  return (
    <img
      src={projeto.imagem}
      alt={`Tela do projeto ${projeto.nome}`}
      width="800"
      height="500"
      loading="lazy"
      decoding="async"
      onError={() => setErro(true)}
      className="w-full h-full object-cover aspect-[8/5]"
    />
  );
};

const IconeTech = ({ tech }) => {
  const [erro, setErro] = useState(false);
  if (erro) {
    return (
      <span
        aria-hidden
        className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-sm font-bold text-blue-200 group-hover:scale-110 transition-transform duration-300"
      >
        {tech.nome.slice(0, 2)}
      </span>
    );
  }
  return (
    <img
      src={tech.src}
      alt=""
      width="40"
      height="40"
      loading="lazy"
      decoding="async"
      onError={() => setErro(true)}
      className="w-10 h-10 group-hover:scale-110 transition-transform duration-300"
    />
  );
};

const IconeGitHub = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.67.41.36.78 1.06.78 2.14v3.17c0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

const IconeLinkedIn = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const IconeWhatsApp = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26C2.16 6.44 6.6 2 12.05 2c2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.9-9.88 9.9zm8.42-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.47-8.41z" />
  </svg>
);

export default function App() {
  const [menu, setMenu] = useState(false);
  const [mostrarZap, setMostrarZap] = useState(false);

  // Botão flutuante só aparece depois que a pessoa rola um pouco a página,
  // para não competir com o hero logo de cara.
  useEffect(() => {
    const aoRolar = () => setMostrarZap(window.scrollY > 320);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);
  const [status, setStatus] = useState("idle"); // idle | enviando | ok | erro
  const [assunto, setAssunto] = useState("projeto"); // vaga | projeto | outro
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState("");

  const rotuloAssunto = { vaga: "Vaga", projeto: "Projeto / freela", outro: "Outro" }[assunto];

  function validar(dados) {
    const novos = {};
    if ((dados.get("nome") || "").trim().length < 2) novos.nome = "Me diz teu nome, rapidinho.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((dados.get("email") || "").trim()))
      novos.email = "Esse e-mail parece incompleto. Confere aí?";
    if ((dados.get("mensagem") || "").trim().length < 10)
      novos.mensagem = "Conta um pouquinho mais (pelo menos 10 caracteres).";
    setErros(novos);
    const primeiro = ["nome", "email", "mensagem"].find((campo) => novos[campo]);
    if (primeiro) document.getElementById(primeiro)?.focus();
    return !primeiro;
  }

  async function enviarFormulario(e) {
    e.preventDefault();
    const formulario = e.currentTarget;
    const dados = new FormData(formulario);
    if (!validar(dados)) return;
    dados.set("assunto", rotuloAssunto);
    if (!CONFIG.web3formsKey) {
      const extras = [
        ["Tipo de projeto", dados.get("tipo_projeto")],
        ["Prazo", dados.get("prazo")],
        ["Faixa de orçamento", dados.get("orcamento")],
        ["Empresa", dados.get("empresa")],
        ["Link da vaga", dados.get("link_vaga")],
      ]
        .filter(([, valor]) => valor)
        .map(([rotulo, valor]) => `${rotulo}: ${valor}`)
        .join("\n");
      const titulo = encodeURIComponent(`[${rotuloAssunto}] Contato pelo site MoreiraCoder`);
      const corpo = encodeURIComponent(
        `Nome: ${dados.get("nome")}\nE-mail: ${dados.get("email")}\nAssunto: ${rotuloAssunto}` +
          (extras ? `\n${extras}` : "") +
          `\n\n${dados.get("mensagem")}`
      );
      window.location.href = `mailto:${CONFIG.email}?subject=${titulo}&body=${corpo}`;
      setStatus("ok");
      return;
    }
    setStatus("enviando");
    dados.append("access_key", CONFIG.web3formsKey);
    dados.append("subject", `[${rotuloAssunto}] Novo contato pelo site MoreiraCoder`);
    dados.append("from_name", "Site MoreiraCoder");
    try {
      const resposta = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: dados,
      });
      const resultado = await resposta.json();
      if (!resultado.success) throw new Error("falha no envio");
      setStatus("ok");
      formulario.reset();
      setMensagem("");
    } catch {
      setStatus("erro");
    }
  }

  function enviarOutra() {
    setStatus("idle");
    setErros({});
    setMensagem("");
    setAssunto("projeto");
  }

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#070a12] text-zinc-50 antialiased selection:bg-blue-500/40 selection:text-white">
      {/* FUNDO: manchas de luz em radial-gradient (sem blur de 120px) */}
      <div aria-hidden className="absolute md:fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div
          className="orb absolute -top-40 -left-32 w-130 h-130 rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(37,99,235,0.16), transparent)" }}
        />
        <div
          className="orb absolute top-1/3 -right-40 w-140 h-140 rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(217,119,6,0.10), transparent)", animationDelay: "-6s" }}
        />
        <div
          className="orb absolute -bottom-40 left-1/4 w-130 h-130 rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(30,58,138,0.12), transparent)", animationDelay: "-12s" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.04),transparent_60%)]" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 100%)",
          }}
        />
      </div>

      {/* NAVBAR flutuante */}
      <header className="fixed top-4 inset-x-0 z-50 px-4">
        <nav className={`max-w-5xl mx-auto h-14 rounded-full px-5 md:px-6 flex items-center justify-between ${glassNav}`}>
          <a href="#home" className="font-bold text-lg tracking-tight">
            Moreira<span className="text-blue-400">Coder</span>
          </a>

          <div className="hidden md:flex items-center gap-1 text-sm text-zinc-200">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="px-4 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-colors">
                {label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setMenu(!menu)}
            className="md:hidden p-1 text-white rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            aria-label="Abrir ou fechar menu"
            aria-expanded={menu}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d={menu ? "M6 6l12 12M18 6L6 18" : "M3 6h18M3 12h18M3 18h18"} />
            </svg>
          </button>
        </nav>

        {menu && (
          <div className={`md:hidden max-w-5xl mx-auto mt-2 rounded-3xl p-3 flex flex-col text-sm text-zinc-100 ${glassNav}`}>
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenu(false)} className="px-4 py-3 rounded-2xl hover:bg-white/10">
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="px-4 md:px-8">
        {/* HERO */}
        <section id="home" className="max-w-6xl mx-auto pt-32 pb-14 md:pt-40 md:pb-20 scroll-mt-28">
          <div className={`rounded-4xl p-8 md:p-14 grid md:grid-cols-12 gap-10 items-center ${glass}`}>
            <div className="md:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-emerald-300 bg-emerald-400/10 border border-emerald-400/25 rounded-full px-3.5 py-1.5 mb-6">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-60 md:animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
                </span>
                Disponível para vagas e projetos remotos
              </p>
              <h1 className="font-extrabold text-5xl sm:text-6xl md:text-7xl tracking-tight leading-[1.05] mb-4 text-white">
                Davi Moreira
              </h1>
              <p className="text-lg md:text-xl text-orange-300 font-medium mb-6">Desenvolvedor Front-end</p>
              <p className="text-zinc-200 text-base md:text-lg leading-relaxed max-w-xl mb-9">
                Construo sites e interfaces com HTML, CSS, JavaScript, React e Tailwind, de Parnaíba, Piauí, para
                qualquer lugar. Meu cuidado é com quem visita: página bonita que também roda leve no celular de quem abre.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#contato" className={botaoPrimario}>
                  <span className="absolute -inset-full top-0 block w-1/2 h-full bg-linear-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[400%] transition-transform duration-1000 ease-in-out" />
                  <span className="relative">Vamos conversar</span>
                  <svg className="relative w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
                <a href="#projetos" className={botaoSecundario}>
                  Ver projetos
                </a>
                <a href={CONFIG.curriculo} download className={botaoSecundario}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" />
                  </svg>
                  Baixar CV
                </a>
              </div>
            </div>

            {/* Constelação + foto */}
            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="relative w-full max-w-85 aspect-square rounded-[1.75rem] bg-white/4 border border-white/10 p-6 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                <svg viewBox="0 0 380 380" className="w-full h-full" aria-hidden>
                  <defs>
                    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#D97706" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#D97706" stopOpacity="0.2" />
                    </linearGradient>
                    <radialGradient id="nodeGlow">
                      <stop offset="0%" stopColor="#FEF3C7" />
                      <stop offset="100%" stopColor="#B45309" />
                    </radialGradient>
                  </defs>
                  <g stroke="url(#lineGrad)" strokeWidth="1.5" fill="none">
                    <path d="M90 120 L190 80 L285 135" />
                    <path d="M190 80 L178 190" />
                    <path d="M90 120 L100 265 L178 190 L260 300" />
                    <path d="M285 135 L260 300" />
                    <path d="M100 265 L60 320 M260 300 L300 330" />
                  </g>
                  {[[90,120,5],[190,80,5],[285,135,5],[100,265,4.5],[178,190,4.5],[260,300,4.5],[60,320,3.5],[300,330,3.5]].map(([cx, cy, r]) => (
                    <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="url(#nodeGlow)" />
                  ))}
                </svg>

                <FotoPerfil />
              </div>
            </div>
          </div>
        </section>

        {/* SOBRE MIM */}
        <section id="sobre" className="max-w-6xl mx-auto py-10 md:py-12 scroll-mt-28">
          <div className={`rounded-4xl p-8 md:p-12 grid md:grid-cols-12 gap-8 ${glass}`}>
            <div className="md:col-span-4">
              <Titulo>Sobre mim</Titulo>
            </div>
            <div className="md:col-span-8">
              <p className="text-zinc-200 text-base md:text-lg leading-relaxed mb-8">
                Sou desenvolvedor front-end autodidata. Aprendi construindo: monto meus próprios projetos, rodo servidor
                Linux em casa, já coloquei site no ar com domínio próprio e banco de dados PostgreSQL funcionando entre
                máquinas da minha rede. Quando algo trava, eu isolo a causa testando em ambientes diferentes até achar o
                culpado, em vez de chutar. Uso IA como ferramenta de trabalho, do mesmo jeito que uso o editor e o
                terminal: eu defino o que precisa ser feito, reviso o resultado, testo em aparelho real e ajusto até
                ficar certo. Estou aberto a vagas remotas e a projetos para negócios que precisam de um site rápido,
                bonito e fácil de usar.
              </p>
              <div className="flex flex-wrap gap-3">
                {skills.map((s) => (
                  <span key={s} translate="no" className={chip}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section id="projetos" className="max-w-6xl mx-auto py-10 md:py-12 scroll-mt-28">
          <div className="mb-8 px-2">
            <Titulo>Projetos</Titulo>
            <p className="text-zinc-300 text-sm mt-3">Projetos que construí para provar o que sei fazer. Os marcados como conceito são estudos completos, sem cliente por trás, feitos com o mesmo cuidado de um trabalho real.</p>
          </div>

          <div className="space-y-6">
            {projetos.map((p, i) => (
              <article key={p.nome} className={`grid md:grid-cols-12 rounded-4xl overflow-hidden ${glass} ${glassHover}`}>
                <div className={`md:col-span-6 bg-white/3 ${i % 2 ? "md:order-2 md:border-l" : "md:border-r"} border-b md:border-b-0 border-white/10`}>
                  <PreviaProjeto projeto={p} indice={i} />
                </div>
                <div className={`md:col-span-6 p-8 md:p-10 flex flex-col justify-center ${i % 2 ? "md:order-1" : ""}`}>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="font-bold text-2xl">{p.nome}</h3>
                    {p.tipo && (
                      <span className="text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-200">{p.tipo}</span>
                    )}
                  </div>
                  <p className="text-zinc-200 text-sm leading-relaxed mb-3">{p.desc}</p>
                  <p className="text-orange-300/90 text-sm leading-relaxed mb-6">{p.destaque}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.tags.map((t) => (
                      <span key={t} className={chip}>{t}</span>
                    ))}
                  </div>
                  {(p.github || p.demo) && (
                  <div className="flex gap-3 text-xs font-semibold">
                    {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/6 border border-white/10 text-zinc-100 hover:bg-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <IconeGitHub />
                      GitHub
                    </a>
                    )}
                    {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-100 hover:bg-blue-500/30 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      Demonstração
                    </a>
                    )}
                  </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TECNOLOGIAS */}
        <section id="tecnologias" className="max-w-6xl mx-auto py-10 md:py-12 scroll-mt-28">
          <div className="mb-8 px-2">
            <Titulo>Tecnologias</Titulo>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {techs.map((t, i) => (
              <div key={t.nome} className={`group rounded-3xl px-4 py-5 flex flex-col items-center gap-2.5 ${i === techs.length - 1 ? "col-span-2 sm:col-span-1" : ""} ${glass} ${glassHover}`}>
                <IconeTech tech={t} />
                <span className="text-xs text-zinc-200">{t.nome}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="max-w-6xl mx-auto py-10 md:py-12 pb-16 scroll-mt-28">
          <div className={`rounded-4xl p-8 md:p-12 grid md:grid-cols-12 gap-12 ${glass}`}>
            <div className="md:col-span-5">
              <h2 className="font-bold text-3xl md:text-4xl tracking-tight mb-4">Vamos conversar</h2>
              <p className="text-zinc-200 text-sm leading-relaxed mb-8">
                Aberto a vagas remotas e a projetos como desenvolvedor front-end. Me chame pelo formulário ou pelo e-mail abaixo, respondo pessoalmente.
              </p>
              <div className="space-y-3 text-sm text-zinc-200">
                <a href={`mailto:${CONFIG.email}`} className="group flex items-center gap-3 hover:text-white transition-colors">
                  <span className={`${iconBox} group-hover:bg-blue-500/20 group-hover:border-blue-400/40 transition-colors`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </span>
                  <span>{CONFIG.email}</span>
                </a>

                {CONFIG.whatsapp && (
                  <a
                    href={linkWhatsApp()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 hover:text-white transition-colors"
                  >
                    <span className={`${iconBox} group-hover:bg-sky-500/20 group-hover:border-sky-400/40 group-hover:text-sky-300 transition-colors`}>
                      <IconeWhatsApp />
                    </span>
                    <span>WhatsApp</span>
                  </a>
                )}

                <div className="flex items-center gap-3">
                  <span className={iconBox}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <span>Parnaíba, Piauí (ou Remoto)</span>
                </div>

                {CONFIG.github && (
                <a
                  href={CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 hover:text-white transition-colors"
                >
                  <span className={`${iconBox} group-hover:bg-blue-500/20 group-hover:border-blue-400/40 transition-colors`}>
                    <IconeGitHub />
                  </span>
                  <span>GitHub</span>
                </a>
                )}

                {CONFIG.linkedin && (
                <a
                  href={CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 hover:text-white transition-colors"
                >
                  <span className={`${iconBox} group-hover:bg-blue-500/20 group-hover:border-blue-400/40 transition-colors`}>
                    <IconeLinkedIn />
                  </span>
                  <span>LinkedIn</span>
                </a>
                )}
              </div>
            </div>

            {status === "ok" ? (
              <div className="md:col-span-7 flex flex-col items-start justify-center gap-4 rounded-3xl bg-sky-500/10 border border-sky-400/30 p-8" role="status">
                <span className="w-12 h-12 rounded-full bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </span>
                <h3 className="font-bold text-2xl">Mensagem a caminho</h3>
                <p className="text-sm text-zinc-200 leading-relaxed max-w-md">
                  {CONFIG.web3formsKey
                    ? "Recebi tua mensagem e respondo em até 1 dia útil. Valeu pelo contato!"
                    : "Abri teu aplicativo de e-mail com a mensagem pronta: é só apertar enviar por lá. Respondo em até 1 dia útil."}
                </p>
                <button type="button" onClick={enviarOutra} className={botaoSecundario}>
                  Mandar outra mensagem
                </button>
              </div>
            ) : (
            <form onSubmit={enviarFormulario} noValidate className="md:col-span-7 flex flex-col gap-4">
              <fieldset>
                <legend className="block text-xs text-zinc-300 mb-2">Assunto</legend>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Assunto">
                  {[
                    ["vaga", "Vaga"],
                    ["projeto", "Projeto / freela"],
                    ["outro", "Outro"],
                  ].map(([valor, rotulo]) => (
                    <button
                      key={valor}
                      type="button"
                      role="radio"
                      aria-checked={assunto === valor}
                      onClick={() => setAssunto(valor)}
                      className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                        assunto === valor
                          ? "bg-blue-500/25 border-blue-400/60 text-white"
                          : "bg-white/4 border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {rotulo}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nome" className="block text-xs text-zinc-300 mb-2">Nome</label>
                  <input id="nome" name="nome" type="text" autoComplete="name" placeholder="Seu nome"
                    aria-invalid={Boolean(erros.nome)} aria-describedby={erros.nome ? "erro-nome" : undefined}
                    className={`${field} ${erros.nome ? "border-red-400/60" : ""}`} />
                  {erros.nome && <p id="erro-nome" role="alert" className="text-xs text-red-300 mt-1.5">{erros.nome}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs text-zinc-300 mb-2">E-mail</label>
                  <input id="email" name="email" type="email" autoComplete="email" placeholder="seu@email.com"
                    aria-invalid={Boolean(erros.email)} aria-describedby={erros.email ? "erro-email" : undefined}
                    className={`${field} ${erros.email ? "border-red-400/60" : ""}`} />
                  {erros.email && <p id="erro-email" role="alert" className="text-xs text-red-300 mt-1.5">{erros.email}</p>}
                </div>
              </div>

              {assunto === "projeto" && (
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="tipo_projeto" className="block text-xs text-zinc-300 mb-2">Tipo de projeto</label>
                    <select id="tipo_projeto" name="tipo_projeto" className={`${field} [&>option]:bg-zinc-900`} defaultValue="">
                      <option value="">Prefiro não dizer</option>
                      <option>Landing page</option>
                      <option>Site institucional</option>
                      <option>Loja / e-commerce</option>
                      <option>Sistema / painel</option>
                      <option>Outro</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="prazo" className="block text-xs text-zinc-300 mb-2">Prazo</label>
                    <select id="prazo" name="prazo" className={`${field} [&>option]:bg-zinc-900`} defaultValue="">
                      <option value="">Sem pressa definida</option>
                      <option>Urgente (até 2 semanas)</option>
                      <option>Até 1 mês</option>
                      <option>1 a 3 meses</option>
                      <option>Flexível</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="orcamento" className="block text-xs text-zinc-300 mb-2">Orçamento</label>
                    <select id="orcamento" name="orcamento" className={`${field} [&>option]:bg-zinc-900`} defaultValue="">
                      <option value="">Prefiro conversar</option>
                      <option>Até R$ 1.000</option>
                      <option>R$ 1.000 a R$ 3.000</option>
                      <option>R$ 3.000 a R$ 6.000</option>
                      <option>Acima de R$ 6.000</option>
                    </select>
                  </div>
                </div>
              )}

              {assunto === "vaga" && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="empresa" className="block text-xs text-zinc-300 mb-2">Empresa</label>
                    <input id="empresa" name="empresa" type="text" autoComplete="organization" placeholder="Nome da empresa" className={field} />
                  </div>
                  <div>
                    <label htmlFor="link_vaga" className="block text-xs text-zinc-300 mb-2">Link da vaga</label>
                    <input id="link_vaga" name="link_vaga" type="url" inputMode="url" placeholder="https://..." className={field} />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="mensagem" className="block text-xs text-zinc-300 mb-2">Mensagem</label>
                <textarea id="mensagem" name="mensagem" rows={4} maxLength={1000}
                  value={mensagem}
                  onChange={(e) => {
                    setMensagem(e.target.value);
                    e.target.style.height = "auto";
                    e.target.style.height = `${e.target.scrollHeight}px`;
                  }}
                  placeholder={
                    assunto === "vaga"
                      ? "Conta um pouco da vaga e do que vocês procuram"
                      : assunto === "projeto"
                        ? "Conta sobre o teu projeto: o que é, pra quem e o que não pode faltar"
                        : "Como posso te ajudar?"
                  }
                  aria-invalid={Boolean(erros.mensagem)} aria-describedby={erros.mensagem ? "erro-mensagem" : undefined}
                  className={`${field} resize-none overflow-hidden ${erros.mensagem ? "border-red-400/60" : ""}`} />
                <div className="flex items-start justify-between gap-4 mt-1.5">
                  {erros.mensagem ? (
                    <p id="erro-mensagem" role="alert" className="text-xs text-red-300">{erros.mensagem}</p>
                  ) : (
                    <span />
                  )}
                  <span className="text-[11px] text-zinc-500 shrink-0">{mensagem.length}/1000</span>
                </div>
              </div>

              {/* Honeypot antispam do Web3Forms */}
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <button
                  type="submit"
                  disabled={status === "enviando"}
                  className="px-8 py-3 rounded-full text-sm font-semibold text-white bg-blue-600 shadow-[0_8px_24px_rgba(37,99,235,0.35)] hover:bg-blue-500 hover:shadow-[0_10px_28px_rgba(37,99,235,0.45)] hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {status === "enviando" ? "Enviando..." : "Enviar mensagem"}
                </button>
                {CONFIG.whatsapp && (
                  <a
                    href={linkWhatsApp()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-semibold text-sky-200 bg-sky-500/15 border border-sky-400/35 hover:bg-sky-500/25 hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                  >
                    <IconeWhatsApp />
                    Chamar no WhatsApp
                  </a>
                )}
                {status === "erro" && (
                  <p role="alert" className="text-sm text-red-300">
                    Não consegui enviar. Me chama direto em {CONFIG.email}.
                  </p>
                )}
              </div>
              <p className="text-[11px] text-zinc-500">
                Seus dados vão só pro meu e-mail, sem spam e sem lista de divulgação.
              </p>
            </form>
            )}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="px-4 pb-8">
        <div className={`max-w-6xl mx-auto rounded-full px-6 py-4 text-xs text-zinc-300 flex flex-col md:flex-row items-center justify-between gap-3 ${glass}`}>
          <span>© 2026 MoreiraCoder. Feito com React e Tailwind.</span>
          <span className="flex items-center gap-4">
            {CONFIG.github && (
              <a href={CONFIG.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white transition-colors">
                <IconeGitHub />
              </a>
            )}
            {CONFIG.linkedin && (
              <a href={CONFIG.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors">
                <IconeLinkedIn />
              </a>
            )}
            <a href={`mailto:${CONFIG.email}`} className="hover:text-white transition-colors">
              {CONFIG.email}
            </a>
          </span>
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE DO WHATSAPP */}
      {CONFIG.whatsapp && (
        <a
          href={linkWhatsApp()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar no WhatsApp"
          className={`group fixed right-5 bottom-5 z-40 flex items-center gap-0 rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition-all duration-500 hover:bg-[#1fb857] focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            mostrarZap ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-20 opacity-0"
          }`}
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          <span className="relative flex w-14 h-14 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-[#25d366] opacity-40 md:animate-ping [animation-duration:2.4s]" />
            <span className="relative scale-150">
              <IconeWhatsApp />
            </span>
          </span>
          <span className="hidden md:block max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-500 group-hover:max-w-44 group-hover:pr-5">
            Falar no WhatsApp
          </span>
        </a>
      )}
    </div>
  );
}

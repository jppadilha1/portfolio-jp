// Conteúdo do caderno, organizado em capítulos. Cada capítulo tem quantas
// páginas quiser; o caderno monta as folhas sozinho:
//   - todo capítulo (menos o primeiro) começa numa página da esquerda, então
//     uma dupla "foto + texto" sempre fica lado a lado;
//   - se faltar página pra fechar a dupla, entra uma página em branco.
//
// Tipos de página:
//   { type: "text", kicker?, title?, big?, sub?, logo?: { src, alt }, photo?: { src, alt, note? }, text: string | string[], tags?, link?: { href, label } | [{ href, label }], footer? }
//     (logo = imagem pequena ao lado do título; sub = linhas menores logo abaixo do título; um item de text pode ser { list: [...] } = lista com marcadores)
//     (photo = foto pequena pregada no canto superior direito, texto em volta)
//   { type: "photo", src?, video?, poster?, narrow?, alt?, art?, note?, text?, link?, footer? }   (text = parágrafo embaixo da foto; video = mp4 em loop sem som)   (src = foto em /public; sem src, usa art = chave de ART, abaixo)
//   { type: "gallery", title?, big?, sub?, cols?: 3, photos: [{ src?, alt?, art?, note, wide?, center?, tall? }] }   (fotos pequenas com legenda, 2 por linha; wide = linha toda; center = sozinha, maior, no meio; tall = foto em pé)
//   { type: "contact", title, text, links }
//   { type: "blank" }
//
// Textos entre [colchetes] são rascunho, pra preencher página por página.
// Um parágrafo pode ser texto puro ou JSX (pra ícones no meio da frase).

import { GoldBars } from "../icons/gold-bars.js";

export const COVER = {
  title: ["Port", "fólio"],
  name: "João Pedro Padilha",
  backMark: "JP",
};

const CONTACT = {
  type: "contact",
  title: "Vamos conversar",
  text: "Se quiser falar comigo, é só entrar em contato por um destes canais:",
  links: [
    {
      label: "E-mail",
      value: "jppadilha11@gmail.com",
      href: "mailto:jppadilha11@gmail.com",
    },
    {
      label: "LinkedIn",
      value: "/in/joão-pedro-padilha",
      href: "https://www.linkedin.com/in/jo%C3%A3o-pedro-padilha-b8852b239/",
    },
    {
      label: "GitHub",
      value: "@jppadilha1",
      href: "https://github.com/jppadilha1",
    },
  ],
};

export const CHAPTERS = [
  {
    label: "Sobre mim",
    pages: [
      {
        type: "text",
        big: true,
        title: "Eae, eu sou o João Pedro!",
        photo: {
          src: "/photos/joao-aws-summit.jpg",
          alt: "João Pedro sorrindo em frente ao painel do AWS Summit São Paulo",
        },
        text: [
          "Tenho 23 anos e estou no 8º e último período de Sistemas de Informação. Trabalho com desenvolvimento web há 2 anos.",
          "Gosto de entender a raiz dos problemas e resolvê-los da forma mais simples possível.",
        ],
      },
      {
        type: "photo",
        src: "/photos/delusional-until-it-works.jpg",
        alt: "Frase escrita à mão em vermelho: It's only delusional until it works.",
        note: "Em algum momento da minha vida, vou construir ou pelo menos fazer parte de algo muito foda!",
      },
      {
        type: "text",
        text: [
          "Acredito que compartilhar conhecimento e cultivar boas relações é o melhor caminho pra me tornar um profissional excepcional.",
          "Tenho vontade de construir coisas grandes e, um dia, colher os frutos disso.",
          <>
            Enxergo o avanço das IAs como a maior oportunidade da história pra
            quem gosta de criar e desenvolver soluções. Definitivamente, estamos
            vivendo no tempo do ouro <GoldBars />
          </>,
        ],
      },
    ],
  },
  {
    label: "Faculdade",
    pages: [
      {
        type: "text",
        big: true,
        title: "UFCI-MG",
        logo: { src: "/photos/ufci-logo.png", alt: "Logo da UFCI" },
        sub: [
          "Universidade Federal de Ciência e Inovação de Minas Gerais",
          "Campus Varginha-MG (antigo CEFET-MG, eu gostava mais dessa sigla)",
        ],
        text: [
          "A faculdade me ensinou muita coisa boa, mas, se eu pudesse ser direto, diria algo nesse sentido:",
          {
            list: [
              "Estudar sempre é importante. Pensar e fazer esforço cognitivo faz bem!",
            ],
          },
        ],
      },
      {
        type: "text",
        text: [
          {
            list: [
              "Conversar com gente da mesma área é a melhor forma de aprender. É na troca que a gente entende um assunto de verdade.",
              "Boas experiências, trabalhos em grupo, provas e prazos: tudo isso me ensinou a gerir melhor o meu próprio tempo.",
            ],
          },
          <strong>Nas próximas páginas, alguns momentos legais que vivi na UFCI, vulgo CEFET-MG →</strong>,
        ],
      },
      {
        type: "gallery",
        photos: [
          {
            wide: true,
            src: "/photos/leucotron-grupo.jpg",
            alt: "Turma de jaleco azul em frente à Leucotron",
            note: "Visita técnica à Leucotron, em Santa Rita · 2024",
          },
          {
            src: "/photos/leucotron-selfie.jpg",
            alt: "Selfie com amigos de jaleco azul no pátio da Leucotron",
            note: "o que eu gosto desses caras aqui é brincadeira",
          },
          {
            src: "/photos/aula-c-varginha.jpg",
            alt: "Dois amigos nos computadores de um laboratório de informática",
            note: "montando o lab pra uma aula de C em Varginha · 2024",
          },
        ],
      },
      {
        type: "gallery",
        photos: [
          {
            wide: true,
            src: "/photos/maratona-machado.jpg",
            alt: "Quatro amigos à noite no campus, com balões branco e verde e crachás da maratona",
            note: "Maratona de Programação no IF Machado · 2024: 2 problemas resolvidos!",
          },
          {
            center: true,
            src: "/photos/maratona-itajuba.jpg",
            alt: "Três amigos com camisetas da maratona e balões, num campus em Itajubá",
            note: "Itajubá · 2025: mais 2 resolvidos!",
          },
        ],
      },
      {
        type: "photo",
        src: "/photos/saude-e-vida.jpg",
        alt: "Meu grupo com os dois instrutores da academia Saúde & Vida, todos em pé entre os aparelhos",
        note: "Saúde & Vida · 2025",
        text: "Numa optativa, criamos um sistema com Firebase pra essa academia. Gostei bastante de ir conhecer o pessoal e apresentar nossa solução.",
      },
      {
        type: "gallery",
        title: "AWS Summit São Paulo · 2025",
        sub: "meu primeiro evento tech!",
        photos: [
          {
            tall: true,
            src: "/photos/aws-summit-cracha.jpg",
            alt: "Meu crachá do AWS Summit: João Pedro Marques Lopes Padilha, CEFET-MG, Estudante",
            note: "crachá de estudante, pelo CEFET-MG",
          },
          {
            tall: true,
            src: "/photos/aws-card-clash.jpg",
            alt: "Dois participantes jogando AWS Card Clash em notebooks, em frente a telões do jogo",
            note: "jogando o AWS Card Clash",
          },
        ],
      },
      {
        type: "photo",
        video: "/videos/aws-summit-perfume.mp4",
        poster: "/videos/aws-summit-perfume.jpg",
        alt: "Vídeo: eu testando um perfume num estande do AWS Summit",
      },
      {
        type: "photo",
        video: "/videos/desafio-chute-a-gol.mp4",
        poster: "/videos/desafio-chute-a-gol.jpg",
        alt: "Vídeo: eu chutando a bola no desafio de chute a gol do AWS Summit",
        text: "Se esse software medisse acerto no travessão, eu tinha ganhado. Mas era precisão rs",
      },
    ],
  },
  {
    label: "Projetos",
    pages: [
      {
        type: "text",
        title: "Doc Draw",
        text: [
          "Você sobe um desenho e a IA gera a documentação técnica em markdown.",
          "Foi meu projeto final na matéria de nuvem e me ensinou que estudar na prática rende muito mais: aprendi mais de AWS usando os serviços do que na teoria.",
        ],
      },
      {
        type: "photo",
        src: "/photos/doc-draw-arquitetura.jpg",
        alt: "Diagrama da arquitetura do Doc Draw: Next.js na Vercel chama uma Lambda Function URL, que salva o desenho no S3 e invoca o Claude Haiku pelo Amazon Bedrock",
        note: "arquitetura da V1",
        text: "Next.js na Vercel chama uma Lambda, que guarda o desenho no S3 e pede a documentação pro Claude Haiku, via Bedrock.",
        link: { href: "https://github.com/jppadilha1/doc-draw", label: "Ver projeto →" },
        footer: "Se o projeto perdeu acesso, é porque meu free tier acabou.",
      },
      {
        type: "text",
        title: "Cube Habits",
        text: [
          "App pra acompanhar hábitos e ver o progresso. Fiz na disciplina de Desenvolvimento Web: desenhei as telas no Figma e codei tudo à mão, com Next.js, TypeScript, Tailwind, Zod e Jest.",
          "Foi onde mais aprendi sobre SOLID, DDD e Clean Architecture. Entidades, objetos de valor e repositories ficam no domínio da aplicação e representam a regra de negócio.",
        ],
      },
      {
        type: "gallery",
        photos: [
          {
            src: "/photos/cube-habits-login.jpg",
            alt: "Tela de login do Cube Habits: formulário à esquerda e ilustração de cubos de gelo à direita",
            note: "tela de login",
            wide: true,
          },
          {
            src: "/photos/cube-habits-dashboard.jpg",
            alt: "Dashboard do Cube Habits com gráfico de barras dos hábitos e um anel com o streak",
            note: "dashboard de progresso",
            wide: true,
          },
        ],
        link: { href: "https://github.com/jppadilha1/interface-cube-habits", label: "Ver projeto →" },
      },
    ],
  },
  {
    label: "Hobbies",
    pages: [
      {
        type: "gallery",
        big: true,
        title: "Hobbies",
        sub: "No geral, curto livros, séries e esportes.",
        photos: [
          {
            wide: true,
            src: "/photos/livros-na-cama.jpg",
            alt: "Livros espalhados em cima da cama, junto com bonés, fones e outros objetos",
            note: "dia de faxina: joguei os livros na cama e deu pra ver a variedade do que já li",
          },
        ],
      },
      {
        type: "photo",
        narrow: true,
        src: "/photos/livro-previsivelmente-irracional.jpg",
        alt: "Capa do livro Previsivelmente Irracional, de Dan Ariely",
        text: "Esse do Dan Ariely abriu muito minha mente, com ideias como o preço zero, as âncoras e os vieses que guiam nossas decisões.",
      },
      {
        type: "gallery",
        title: "Outros da estante",
        cols: 3,
        photos: [
          { src: "/photos/livro-sociedade-do-cansaco.jpg", alt: "Capa de Sociedade do Cansaço, de Byung-Chul Han", tall: true },
          { src: "/photos/livro-o-ato-criativo.jpg", alt: "Capa de O Ato Criativo, de Rick Rubin", tall: true },
          { src: "/photos/livro-refatoracao.jpg", alt: "Capa de Refatoração, de Martin Fowler", tall: true },
          {
            center: true,
            src: "/photos/machado-de-assis.jpg",
            alt: "Ilustração de Machado de Assis num livro antigo",
            note: "olha que ilustração foda do Machado de Assis",
          },
        ],
      },
      {
        type: "gallery",
        title: "Basquete",
        sub: "Já pratiquei vários esportes, mas o basquete é o que mais curto hoje. É onde mais aprendi a lidar com pessoas e a trabalhar em equipe.",
        photos: [
          {
            tall: true,
            src: "/photos/basquete-quadra.jpg",
            alt: "Jogo de basquete numa quadra coberta, com o céu do fim de tarde ao fundo",
            note: "fim de tarde na quadra",
          },
          {
            tall: true,
            src: "/photos/basquete-time.jpg",
            alt: "Quatro jogadores com uniformes de basquete, encostados num muro",
            note: "dream team",
          },
        ],
      },
    ],
  },
  {
    label: "Contato",
    pages: [CONTACT],
  },
];

// Ilustrações provisórias (SVG 200x150) até entrarem as fotos de verdade.
export const ART = {
  placeholder:
    '<rect width="200" height="150" fill="#ffe0ce"/><rect x="14" y="12" width="172" height="126" rx="4" fill="none" stroke="#00381c" stroke-opacity=".35" stroke-width="2" stroke-dasharray="7 6"/><g fill="none" stroke="#00381c" stroke-opacity=".55" stroke-width="3.5" stroke-linejoin="round"><path d="M74 62h12l6-9h16l6 9h12a4 4 0 0 1 4 4v32a4 4 0 0 1-4 4H74a4 4 0 0 1-4-4V66a4 4 0 0 1 4-4z"/><circle cx="100" cy="81" r="11"/></g>',
  site: '<rect width="200" height="150" fill="#ffe0ce"/><rect x="22" y="18" width="156" height="114" rx="6" fill="#fffaf4" stroke="#272221" stroke-width="2"/><path d="M22 24a6 6 0 0 1 6-6h144a6 6 0 0 1 6 6v8H22z" fill="#00381c"/><g fill="#ff8370"><circle cx="31" cy="25" r="2.5"/><circle cx="39" cy="25" r="2.5"/><circle cx="47" cy="25" r="2.5"/></g><rect x="34" y="44" width="74" height="16" rx="2" fill="#ff8370"/><rect x="34" y="66" width="62" height="4" rx="2" fill="#272221" opacity=".35"/><rect x="34" y="74" width="54" height="4" rx="2" fill="#272221" opacity=".35"/><rect x="118" y="44" width="48" height="38" rx="3" fill="#d1adff"/><circle cx="142" cy="63" r="9" fill="#00381c"/><g fill="#00381c" opacity=".13"><rect x="34" y="92" width="40" height="28" rx="3"/><rect x="80" y="92" width="40" height="28" rx="3"/><rect x="126" y="92" width="40" height="28" rx="3"/></g>',
  app: '<rect width="200" height="150" fill="#00381c"/><circle cx="40" cy="40" r="16" fill="#ff8370"/><rect x="146" y="96" width="34" height="34" rx="8" fill="#ffe0ce" transform="rotate(12 163 113)"/><rect x="68" y="8" width="64" height="134" rx="12" fill="#272221"/><rect x="73" y="16" width="54" height="118" rx="6" fill="#fffaf4"/><rect x="73" y="16" width="54" height="26" rx="6" fill="#d1adff"/><g fill="#00381c" opacity=".16"><rect x="80" y="50" width="40" height="8" rx="4"/><rect x="80" y="64" width="40" height="8" rx="4"/><rect x="80" y="78" width="40" height="8" rx="4"/></g><rect x="80" y="112" width="40" height="12" rx="6" fill="#ff8370"/>',
};

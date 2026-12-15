import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Big_Shoulders_Display, Caveat, Outfit } from "next/font/google";
import styles from "./notebook.module.css";
import { ART, CHAPTERS, COVER } from "./content.js";

const display = Big_Shoulders_Display({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-display",
});
const hand = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hand",
});
const ui = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ui",
});

const cx = (...classes) => classes.filter(Boolean).join(" ");

const KIND_CLASS = {
  cover: styles.cover,
  end: styles.end,
  pg: styles.pg,
  bcov: styles.bcov,
};

function PageNumber({ n }) {
  return <span className={styles.pn}>{n}</span>;
}

// Clipe de papel prendendo a foto na página. A dobra fica acima da borda
// da foto (sobre o papel); a perna da frente desce por cima da foto e a de
// trás fica escondida atrás dela, só aparecendo um pedacinho acima da borda.
// No viewBox, a borda de cima da foto fica em y = 12.
const CLIP_BACK = "M8 18V33a3 3 0 0 0 6 0V10";
const CLIP_FRONT = "M14 10a5.5 5.5 0 0 0-11 0V36a7 7 0 0 0 14 0V16";

function PaperClip() {
  const id = useId();
  const metal = `url(#${id}m)`;
  return (
    <svg className={styles.clip} viewBox="0 0 20 46" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef0f2" />
          <stop offset=".4" stopColor="#8d9299" />
          <stop offset=".65" stopColor="#d3d6da" />
          <stop offset="1" stopColor="#5b6067" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <rect x="0" y="0" width="20" height="12" />
        </clipPath>
        <filter id={`${id}s`} x="-50%" y="-20%" width="200%" height="140%">
          <feGaussianBlur stdDeviation=".7" />
        </filter>
      </defs>
      <g fill="none" strokeLinecap="round" strokeWidth="1.8">
        {/* sombra no papel e na foto */}
        <path
          d={CLIP_FRONT}
          stroke="#1a1008"
          strokeOpacity=".45"
          transform="translate(1 1.4)"
          filter={`url(#${id}s)`}
        />
        {/* perna de trás: só o pedaço acima da borda da foto */}
        <g clipPath={`url(#${id}c)`}>
          <path d={CLIP_BACK} stroke="#3f444a" strokeOpacity=".6" strokeWidth="2.4" />
          <path d={CLIP_BACK} stroke={metal} />
        </g>
        {/* dobra e perna da frente: contorno escuro, metal e brilho */}
        <path d={CLIP_FRONT} stroke="#3f444a" strokeOpacity=".6" strokeWidth="2.4" />
        <path d={CLIP_FRONT} stroke={metal} />
        <path d={CLIP_FRONT} stroke="#fff" strokeOpacity=".7" strokeWidth=".5" transform="translate(-.4 -.25)" />
      </g>
    </svg>
  );
}

// Imagem de uma foto: arquivo de verdade (src) ou ilustração provisória (art).
// Vídeo curto em loop, sem som, tocando sozinho como um GIF. O `muted` é
// aplicado via ref porque o React não garante o atributo no HTML do servidor,
// e sem ele o navegador bloqueia o autoplay.
function LoopVideo({ src, poster, label }) {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
}

function PhotoImage({ photo }) {
  if (photo.video) {
    return <LoopVideo src={photo.video} poster={photo.poster} label={photo.alt} />;
  }
  return photo.src ? (
    <img src={photo.src} alt={photo.alt ?? ""} draggable={false} />
  ) : (
    <svg
      viewBox="0 0 200 150"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ART[photo.art] }}
    />
  );
}

// Links no pé da página (um ou vários, lado a lado).
function Links({ link }) {
  if (!link) return null;
  return (
    <div className={styles.lnks}>
      {[].concat(link).map((item) => (
        <a
          key={item.href}
          className={styles.lnk}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}

function PageBody({ page, n }) {
  switch (page.type) {
    case "gallery":
      return (
        <div className={styles.in}>
          {page.title && (page.big ? <h2>{page.title}</h2> : <h3>{page.title}</h3>)}
          {page.sub && <div className={styles.sub}>{page.sub}</div>}
          <div
            className={cx(
              styles.gallery,
              page.title && styles.galleryTitled,
              page.cols === 3 && styles.cols3,
            )}
          >
            {page.photos.map((photo, i) => (
              <figure key={i} className={cx(
                  photo.wide && styles.wide,
                  photo.center && styles.center,
                  photo.tall && styles.tall,
                )}>
                <PhotoImage photo={photo} />
                {photo.note && <figcaption>{photo.note}</figcaption>}
              </figure>
            ))}
          </div>
          <Links link={page.link} />
        </div>
      );

    case "photo":
      return (
        <div className={styles.in}>
          <figure className={cx(styles.ph, n % 2 === 1 && styles.r, (page.video || page.narrow) && styles.vid)}>
            <PhotoImage photo={page} />
            {page.note && <figcaption>{page.note}</figcaption>}
          </figure>
          {[].concat(page.text ?? []).map((text, i) => (
            <p key={i} className={styles.phText}>
              {text}
            </p>
          ))}
          <Links link={page.link} />
          {page.footer && <div className={styles.when}>{page.footer}</div>}
        </div>
      );

    case "contact":
      return (
        <div className={styles.in}>
          <h2>{page.title}</h2>
          <p>{page.text}</p>
          <ul className={styles.ct}>
            {page.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                >
                  {link.label} <span>{link.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      );

    case "text": {
      const Title = page.big ? "h2" : "h3";
      const paragraphs = [].concat(page.text ?? []);
      const body = (
        <>
          {page.kicker && <div className={styles.yr}>{page.kicker}</div>}
          {page.title &&
            (page.logo ? (
              <div className={styles.head}>
                <Title>{page.title}</Title>
                <img
                  className={styles.logo}
                  src={page.logo.src}
                  alt={page.logo.alt}
                  draggable={false}
                />
              </div>
            ) : (
              <Title>{page.title}</Title>
            ))}
          {page.sub && (
            <div className={styles.sub}>
              {[].concat(page.sub).map((line, i) => (
                <span key={i}>{line}</span>
              ))}
            </div>
          )}
          {paragraphs.map((text, i) =>
            text?.list ? (
              <ul key={i} className={styles.list}>
                {text.list.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>{text}</p>
            ),
          )}
        </>
      );
      return (
        <div className={styles.in}>
          {page.photo ? (
            // Foto presa com clipe no canto superior direito; o texto
            // contorna ela em "L" (ao lado do título e depois por baixo).
            <div className={styles.flow}>
              <figure className={styles.snap}>
                <PaperClip />
                <img src={page.photo.src} alt={page.photo.alt} draggable={false} />
                {page.photo.note && <figcaption>{page.photo.note}</figcaption>}
              </figure>
              {body}
            </div>
          ) : (
            body
          )}
          {page.tags && (
            <div className={styles.tags}>feito com {page.tags.join(", ")}</div>
          )}
          <Links link={page.link} />
          {page.footer && <div className={styles.when}>{page.footer}</div>}
        </div>
      );
    }

    default:
      return null;
  }
}

// Enfileira as páginas dos capítulos. Cada capítulo (menos o primeiro)
// começa numa página par, que fica à esquerda; o total também fecha par.
function buildPages(chapters) {
  const pages = [];
  const blank = (chapter) => pages.push({ chapter, page: { type: "blank" } });
  chapters.forEach((ch, chapter) => {
    if (chapter > 0 && pages.length % 2 === 0) blank(chapter - 1);
    ch.pages.forEach((page) => pages.push({ chapter, page }));
  });
  if (pages.length % 2 === 1) blank(chapters.length - 1);
  return pages.map((p, i) => ({ ...p, n: i + 1 }));
}

const PAGES = buildPages(CHAPTERS);

// Cada folha tem frente e verso; SIDES lista os lados em ordem.
const SIDES = [
  {
    kind: "cover",
    content: (
      <>
        <div className={styles.in}>
          <div className={styles.cvT}>
            {COVER.title[0]}
            <br />
            {COVER.title[1]}
          </div>
          <div className={styles.cvS}>{COVER.name}</div>
        </div>
        <i className={styles.band} />
      </>
    ),
  },
  { kind: "end", skip: true, content: <div className={styles.ep} /> },
  ...PAGES.map(({ page, n }) => ({
    kind: "pg",
    skip: page.type === "blank",
    content: (
      <>
        <PageBody page={page} n={n} />
        <PageNumber n={n} />
      </>
    ),
  })),
  {
    kind: "end",
    skip: true,
    content: (
      <div className={styles.ep}>
        <div className={styles.pk} />
      </div>
    ),
  },
  {
    kind: "bcov",
    content: (
      <div className={styles.in}>
        <div className={styles.mark}>{COVER.backMark}</div>
      </div>
    ),
  },
];

const N = SIDES.length / 2;
// Arrastar: distância mínima pra começar e fração do caminho pra virar.
const DRAG_START_PX = 6;
const DRAG_COMMIT = 0.3;
const TURN_SOUND = "/sounds/page-turn.mp3";

// Na dupla f, a página da esquerda é a n = 2f - 2 e a da direita, 2f - 1.
// O capítulo da dupla é o da esquerda (na primeira dupla, a da direita).
const chapterAt = (f) =>
  (PAGES[2 * f - 3] ?? PAGES[2 * f - 2])?.chapter ?? -1;

// Página n ímpar fica na direita da dupla (n + 1) / 2; par, na esquerda da n / 2 + 1.
const spreadOf = (n) => (n % 2 ? (n + 1) / 2 : n / 2 + 1);

const CAPTIONS = Array.from({ length: N + 1 }, (_, f) => {
  // Capa fechada: sem legenda, o caderno flutuando já chama o clique.
  if (f === 0) return "";
  if (f === N) return "Fim do caderno";
  return CHAPTERS[chapterAt(f)]?.label ?? "";
});

const STOPS = CHAPTERS.map((ch, chapter) => {
  const { n } = PAGES.find((p) => p.chapter === chapter);
  return { label: ch.label, chapter, f: spreadOf(n), side: n % 2 ? "r" : "l" };
});

// Celular em pé: uma página por vez (mesma media query do CSS).
const SINGLE_QUERY = "(max-width: 599px) and (orientation: portrait)";

// No modo de uma página, a ordem de leitura: cada lado de folha vira uma
// parada { f, side }. O lado k fica na dupla k / 2 (direita) se k é par,
// ou (k + 1) / 2 (esquerda) se é ímpar. Guardas e páginas em branco ficam
// de fora: não têm nada pra ler.
const VIEWS = SIDES.flatMap((s, k) =>
  s.skip
    ? []
    : [k % 2 ? { f: (k + 1) / 2, side: "l" } : { f: k / 2, side: "r" }]
);

export function Notebook() {
  // f = quantas folhas já foram viradas (0 = fechado, N = contracapa)
  const [f, setF] = useState(0);
  // z-index temporário da folha que está virando, pra ela passar por cima
  const [moving, setMoving] = useState({});
  // Vira true na primeira folheada; até lá o caderno fica flutuando.
  const [touched, setTouched] = useState(false);
  const fRef = useRef(0);
  const goTimer = useRef(null);
  const leafTimers = useRef({});
  const pointerX = useRef(null);
  const swiped = useRef(false);
  const bookRef = useRef(null);
  const leafRefs = useRef([]);
  // Arrasto em andamento: { i, d, x0, pointerId, started, progress }
  const drag = useRef(null);
  const turnSound = useRef(null);
  // Modo de uma página por vez (celular em pé) e qual lado da dupla aparece.
  const [single, setSingle] = useState(false);
  const singleRef = useRef(false);
  const [side, setSide] = useState("r");
  const sideRef = useRef("r");

  useEffect(() => {
    const mq = window.matchMedia(SINGLE_QUERY);
    const sync = () => {
      singleRef.current = mq.matches;
      setSingle(mq.matches);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const showSide = useCallback((s) => {
    sideRef.current = s;
    setSide(s);
  }, []);

  // Barulho de folha. Cada virada toca uma cópia (podem se sobrepor ao
  // pular várias páginas) com velocidade um pouco diferente, pra não soar
  // sempre igual.
  const playTurn = useCallback(() => {
    if (!turnSound.current) return;
    const a = turnSound.current.cloneNode();
    a.volume = 0.5;
    a.preservesPitch = false;
    a.playbackRate = 0.92 + Math.random() * 0.16;
    a.play().catch(() => {});
  }, []);

  // Já deixa o áudio carregado pra primeira virada não atrasar.
  useEffect(() => {
    turnSound.current = new Audio(TURN_SOUND);
    turnSound.current.preload = "auto";
  }, []);

  // Coloca a folha i por cima das outras enquanto ela vira.
  const raiseLeaf = useCallback((i, d) => {
    setMoving((m) => ({ ...m, [i]: 50 + (d > 0 ? i : N - i) }));
    clearTimeout(leafTimers.current[i]);
    leafTimers.current[i] = setTimeout(() => {
      setMoving((m) => {
        const next = { ...m };
        delete next[i];
        return next;
      });
    }, 950);
  }, []);

  const step = useCallback((d) => {
    const current = fRef.current;
    const target = current + d;
    if (target < 0 || target > N) return;

    const i = d > 0 ? current : current - 1;
    raiseLeaf(i, d);
    // Capa e contracapa são duras: barulho de folha só nas páginas.
    if (i > 0 && i < N - 1) playTurn();
    // Solta qualquer posição deixada pelo arrastar: daqui em diante quem
    // manda é a classe .flipped (com a transição do CSS).
    const el = leafRefs.current[i];
    if (el) el.style.transform = "";

    fRef.current = target;
    setF(target);
    setTouched(true);
  }, [raiseLeaf, playTurn]);

  const go = useCallback(
    (target) => {
      clearTimeout(goTimer.current);
      const d = Math.sign(target - fRef.current);
      if (!d) return;
      step(d);
      if (fRef.current !== target) {
        goTimer.current = setTimeout(() => go(target), 150);
      }
    },
    [step]
  );

  // Avança/volta uma página. Com duas páginas na tela, vira uma folha; com
  // uma só, anda pela lista VIEWS: às vezes só desliza pro outro lado da
  // mesma dupla, às vezes vira a folha também.
  const stepNow = useCallback(
    (d) => {
      clearTimeout(goTimer.current);
      if (!singleRef.current) {
        step(d);
        return;
      }
      const f = fRef.current;
      let v = VIEWS.findIndex((view) => view.f === f && view.side === sideRef.current);
      if (v < 0) v = VIEWS.findIndex((view) => view.f >= f);
      const target = VIEWS[v + d];
      if (!target) return;
      showSide(target.side);
      setTouched(true);
      if (target.f !== f) go(target.f);
    },
    [step, go, showSide]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") stepNow(1);
      if (e.key === "ArrowLeft") stepNow(-1);
    };
    document.addEventListener("keydown", onKey);
    const timers = leafTimers.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      clearTimeout(goTimer.current);
      Object.values(timers).forEach(clearTimeout);
    };
  }, [stepNow]);

  const onPointerDown = (e) => {
    pointerX.current = e.clientX;
    swiped.current = false;
    drag.current = null;

    // Com uma página só, folhear é por toque ou deslize (onPointerUp).
    if (singleRef.current) return;
    if (e.button !== 0 || e.target.closest("a")) return;
    const face = e.target.closest("[data-side]");
    if (!face) return;
    const i = Number(face.parentElement.dataset.leaf);
    // Capa e contracapa não arrastam: só abrem/fecham com clique.
    if (i === 0 || i === N - 1) return;

    drag.current = {
      i,
      d: face.dataset.side === "front" ? 1 : -1,
      x0: e.clientX,
      pointerId: e.pointerId,
      started: false,
      progress: 0,
    };
  };

  const onPointerMove = (e) => {
    const g = drag.current;
    if (!g || e.pointerId !== g.pointerId) return;
    const dx = e.clientX - g.x0;

    if (!g.started) {
      if (Math.abs(dx) < DRAG_START_PX) return;
      // Página da direita só vai pra esquerda e vice-versa.
      if (Math.sign(dx) !== -g.d) {
        drag.current = null;
        return;
      }
      g.started = true;
      clearTimeout(goTimer.current);
      bookRef.current.setPointerCapture(e.pointerId);
      bookRef.current.dataset.dragging = "true";
      raiseLeaf(g.i, g.d);
      leafRefs.current[g.i].style.transition = "none";
    }

    const width = bookRef.current.getBoundingClientRect().width;
    const p = Math.min(1, Math.max(0, (-g.d * dx) / (width * 0.8)));
    g.progress = p;
    const angle = g.d > 0 ? -180 * p : -180 * (1 - p);
    leafRefs.current[g.i].style.transform = `perspective(2400px) rotateY(${angle}deg)`;
  };

  // Solta a folha: termina de virar se passou do ponto, senão volta.
  const endDrag = (commit) => {
    const g = drag.current;
    drag.current = null;
    if (!g || !g.started) return false;

    delete bookRef.current.dataset.dragging;
    const el = leafRefs.current[g.i];
    el.style.transition = "";
    swiped.current = true;
    pointerX.current = null;

    if (commit && g.progress > DRAG_COMMIT) {
      clearTimeout(goTimer.current);
      step(g.d);
      // Segura o ângulo final até o React aplicar a classe .flipped.
      el.style.transform = `perspective(2400px) rotateY(${g.d > 0 ? -180 : 0}deg)`;
    } else {
      el.style.transform = "";
      raiseLeaf(g.i, g.d);
    }
    return true;
  };

  const onPointerCancel = () => {
    endDrag(false);
  };

  const onPointerUp = (e) => {
    if (endDrag(true)) return;
    if (pointerX.current === null) return;
    const dx = e.clientX - pointerX.current;
    pointerX.current = null;
    if (Math.abs(dx) > 40) {
      swiped.current = true;
      stepNow(dx < 0 ? 1 : -1);
    }
  };

  const onBookClick = (e) => {
    if (e.target.closest("a")) return;
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    const face = e.target.closest("[data-side]");
    if (!face) return;
    // Uma página só: toque na metade direita avança, na esquerda volta.
    if (singleRef.current) {
      const box = bookRef.current.parentElement.getBoundingClientRect();
      stepNow(e.clientX >= box.left + box.width / 2 ? 1 : -1);
      return;
    }
    stepNow(face.dataset.side === "front" ? 1 : -1);
  };

  const currentChapter = f > 0 && f < N ? chapterAt(f) : -1;
  const state = f === 0 ? "front" : f === N ? "back" : "open";

  return (
    <main
      className={cx(styles.stage, display.variable, hand.variable, ui.variable)}
    >
      <div className={styles.wrap} data-float={touched ? undefined : ""}>
        <div
          ref={bookRef}
          className={styles.book}
          data-state={state}
          data-focus={single ? side : undefined}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onLostPointerCapture={onPointerCancel}
          onClick={onBookClick}
        >
          {Array.from({ length: N }, (_, i) => {
            const flipped = i < f;
            const front = SIDES[2 * i];
            const back = SIDES[2 * i + 1];
            return (
              <div
                key={i}
                ref={(el) => {
                  leafRefs.current[i] = el;
                }}
                data-leaf={i}
                className={cx(
                  styles.leaf,
                  flipped && styles.flipped,
                  i > 0 && i < N - 1 && styles.draggable
                )}
                style={{ zIndex: moving[i] ?? (flipped ? i + 1 : N - i) }}
                inert={!(i === f - 1 || i === f)}
              >
                <div
                  data-side="front"
                  className={cx(styles.face, styles.front, KIND_CLASS[front.kind])}
                >
                  {front.content}
                </div>
                <div
                  data-side="back"
                  className={cx(styles.face, styles.back, KIND_CLASS[back.kind])}
                >
                  {back.content}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.cap} aria-live="polite">
        {CAPTIONS[f]}
      </div>

      <nav className={styles.tl} aria-label="Capítulos">
        {STOPS.map((stop) => (
          <button
            key={stop.label}
            type="button"
            aria-current={String(stop.chapter === currentChapter)}
            onClick={() => {
              clearTimeout(goTimer.current);
              showSide(stop.side);
              go(stop.f);
            }}
          >
            {stop.label}
          </button>
        ))}
      </nav>
    </main>
  );
}

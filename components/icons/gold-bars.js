// Barras de ouro empilhadas. Não existe emoji de barra de ouro no Unicode,
// então este ícone faz o papel dele no meio do texto (tamanho = 1em).
export function GoldBars(props) {
  const bar = (x, y) => (
    <g transform={`translate(${x} ${y})`}>
      {/* corpo */}
      <path d="M0 6.5h10L8.6 0H1.4z" fill="url(#goldBarsFace)" stroke="#8a5a00" strokeWidth=".6" strokeLinejoin="round" />
      {/* face de cima, mais clara */}
      <path d="M1.4 0h7.2l.35 1.6H1.05z" fill="#fff3b0" opacity=".85" />
    </g>
  );
  return (
    <svg
      viewBox="0 0 22 14"
      width="1.4em"
      height="0.9em"
      aria-label="barras de ouro"
      role="img"
      style={{ verticalAlign: "-0.1em" }}
      {...props}
    >
      <defs>
        <linearGradient id="goldBarsFace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe27a" />
          <stop offset=".5" stopColor="#f2b400" />
          <stop offset="1" stopColor="#c68400" />
        </linearGradient>
      </defs>
      {bar(0.5, 7)}
      {bar(11.5, 7)}
      {bar(6, 0.5)}
    </svg>
  );
}

// Ícone de unha: o portfólio antigo foi feito "na unha", à mão, sem IA.
export function NailIcon({ size = 20, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {/* dedo */}
      <path d="M6.5 22V9.5a5.5 5.5 0 0 1 11 0V22" />
      {/* unha */}
      <path
        d="M9 11.5V7.8a3 3 0 0 1 6 0v3.7a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 11.5z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      {/* lúnula */}
      <path d="M10.4 12.2c1-.7 2.2-.7 3.2 0" />
      {/* dobra da articulação */}
      <path d="M10 17.5h4" />
    </svg>
  );
}

// Lápis escrevendo: ícone do Blog.
export function PencilIcon({ size = 20, ...props }) {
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
      {/* corpo */}
      <path
        d="M4 20l1.1-4.3L15.6 5.2a2.1 2.1 0 0 1 3 3L8.1 18.7z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      {/* borracha */}
      <path d="M14 6.8l3 3" />
      {/* ponta */}
      <path d="M5.1 15.7l3 3" />
      {/* risco no papel */}
      <path d="M13 20h7" />
    </svg>
  );
}

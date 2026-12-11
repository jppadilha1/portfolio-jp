// Livro aberto: ícone de Livros.
export function BookIcon({ size = 20, ...props }) {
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
      {/* páginas */}
      <path
        d="M12 6.5C10.3 5.2 7.7 4.6 3.5 4.8v13c4.2-.2 6.8.4 8.5 1.7 1.7-1.3 4.3-1.9 8.5-1.7v-13c-4.2-.2-6.8.4-8.5 1.7z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      {/* lombada */}
      <path d="M12 6.5v13" />
      {/* linhas de texto */}
      <path d="M6 9c1.4 0 2.6.2 3.6.6" />
      <path d="M6 12c1.4 0 2.6.2 3.6.6" />
      <path d="M18 9c-1.4 0-2.6.2-3.6.6" />
    </svg>
  );
}

// Icone a linea (disegno lucide, ISC), inline perché la CSP non carica nulla da fuori.
// Una sola taglia e un solo tratto: prendono il colore del testo che le circonda.
const PERCORSI = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  calendario: '<rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M8 2.5v4M16 2.5v4M3 10h18"/>',
  classifica: '<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4.5a2.5 2.5 0 0 0 2.5 4M17 6h2.5a2.5 2.5 0 0 1-2.5 4"/>',
  statistiche: '<path d="M3 3v18h18"/><path d="M8 17v-5M13 17V8M18 17v-8"/>',
  cassa: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/><path d="M17 14h.01"/>',
  stella: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
  spunta: '<path d="M20 6 9 17l-5-5"/>',
  avviso: '<path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
};

export const icona = (nome, etichetta = '') =>
  `<svg class="icona" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"${etichetta ? ` role="img" aria-label="${etichetta}"` : ' aria-hidden="true"'}>${PERCORSI[nome]}</svg>`;

// Cartellini: piccoli rettangoli come quelli veri, non emoji.
export const cartellino = (colore) =>
  `<span class="cartellino ${colore}" role="img" aria-label="${colore === 'rosso' ? 'espulso' : 'ammonito'}"></span>`;

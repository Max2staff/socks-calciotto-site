import { andamentoPosizione } from '../stats.js';
import { esc } from '../util.js';

let tipo = 'totale'; // 'totale' | 'casa' | 'trasferta'

// L'andamento è il pezzo ricco della pagina: tutto il resto tace, qui c'è il rosso.
// Il tracciato è un SVG che si allarga alla card; scritte e tappe sono HTML, così restano
// a misura vera (12px) sia sul telefono sia sul computer invece di scalare con il disegno.
export function graficoPosizione(punti, nSquadre) {
  if (punti.length < 2) return '<p class="vuoto">Il grafico compare dopo la seconda giornata</p>';
  const gMin = punti[0].giornata, gMax = punti[punti.length - 1].giornata;
  const x = (g) => ((g - gMin) / Math.max(1, gMax - gMin)) * 100;
  const y = (pos) => ((pos - 1) / Math.max(1, nSquadre - 1)) * 100;
  const ora = punti[punti.length - 1];
  const migliore = punti.reduce((a, b) => (b.pos < a.pos ? b : a));
  const peggiore = punti.reduce((a, b) => (b.pos > a.pos ? b : a));
  // Pallini solo dove la storia cambia: partenza, punto più alto, più basso, oggi.
  const tappe = [...new Set([punti[0], migliore, peggiore, ora])];
  const pts = punti.map(p => `${x(p.giornata).toFixed(2)},${y(p.pos).toFixed(2)}`).join(' ');
  const righe = [...new Set([1, Math.ceil(nSquadre / 2), nSquadre])];
  const pct = (v) => `${v.toFixed(2)}%`;
  return `
    <div class="andamento">
      <div class="andamento-testa">
        <span class="grande">${ora.pos}º</span>
        <span class="muto">dopo la giornata ${ora.giornata} · migliore ${migliore.pos}º alla giornata ${migliore.giornata}</span>
      </div>
      <div class="piano">
        ${righe.map(r => `<span class="asse-y" style="top:${pct(y(r))}">${r}º</span>`).join('')}
        <div class="tracciato">
          <svg class="grafico" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Posizione in classifica per giornata: ora ${ora.pos}º">
            ${righe.map(r => `<line class="griglia-riga" x1="0" x2="100" y1="${y(r)}" y2="${y(r)}"/>`).join('')}
            <polygon class="area" points="0,100 ${pts} 100,100"/>
            <polyline class="linea" points="${pts}"/>
          </svg>
          ${tappe.map(p => `<span class="tappa${p === ora ? ' ora' : ''}" style="left:${pct(x(p.giornata))};top:${pct(y(p.pos))}" title="giornata ${p.giornata}: ${p.pos}º, ${p.pt} pt"></span>`).join('')}
        </div>
      </div>
      <div class="asse-x"><span>giornata ${gMin}</span><span>giornata ${gMax}</span></div>
    </div>`;
}

export function render({ dati }) {
  const t = dati.torneo;
  const righe = t.classifica[tipo] || [];
  const tabella = righe.length ? `
    <div class="scroll-x"><table class="tab">
      <thead><tr><th>#</th><th class="sx">Squadra</th><th>PT</th><th>G</th><th>V</th><th>N</th><th>P</th><th>GF</th><th>GS</th><th>DR</th></tr></thead>
      <tbody>${righe.map(r => `<tr class="${r.squadraId === t.squadra.id ? 'noi' : ''}"><td>${r.pos}</td><td class="sx nome">${esc(r.nome)}</td><td><strong>${r.pt}</strong></td><td>${r.g}</td><td>${r.v}</td><td>${r.n}</td><td>${r.p}</td><td>${r.gf}</td><td>${r.gs}</td><td>${r.dr > 0 ? '+' : ''}${r.dr}</td></tr>`).join('')}</tbody>
    </table></div>` : '<p class="vuoto">Classifica non disponibile</p>';
  return `
    <h2>Classifica</h2>
    <div class="segmenti">${[['totale', 'Totale'], ['casa', 'Casa'], ['trasferta', 'Trasferta']].map(([k, l]) => `<button data-tipo="${k}" class="${tipo === k ? 'attivo' : ''}">${l}</button>`).join('')}</div>
    <section class="card">${tabella}</section>
    <h3>Andamento in classifica</h3>
    <section class="card">${graficoPosizione(andamentoPosizione(t), t.squadre.length)}</section>`;
}

export function dopo(ctx, root) {
  root.querySelectorAll('.segmenti button').forEach(b => { b.onclick = () => { tipo = b.dataset.tipo; root.innerHTML = render(ctx); dopo(ctx, root); }; });
}

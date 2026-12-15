import React from 'react';
import s from '../styles/cabecalho.module.css';

/* Cabeçalho animado da página inicial. Desenho próprio em SVG, sem imagens externas. */

const FRASES = [
  ['Na tela', 'Aulas curtas para assistir no celular, no seu horário.'],
  ['No pasto', 'Cada aula vira uma tarefa feita na sua propriedade.'],
  ['No balde e na conta', 'Acompanhe o leite de cada vaca e o custo do litro.'],
];

function Vaca({ x, y, e = 1, atraso = 0, vira = false }) {
  const t = { animationDelay: `${atraso}s` };
  return (
    <g transform={`translate(${x} ${y}) scale(${vira ? -e : e} ${e})`}>
      <ellipse cx="0" cy="62" rx="72" ry="8" fill="#000" opacity=".15" />
      <path className={s.rabo} style={t} d="M-58 -12 q-22 14 -14 46" stroke="#2b2b2b" strokeWidth="5" fill="none" strokeLinecap="round" />
      {[-44, -24, 22, 42].map((px) => <rect key={px} x={px} y="18" width="12" height="42" rx="5" fill="#f4f1ea" />)}
      {[-44, -24, 22, 42].map((px) => <rect key={px} x={px} y="52" width="12" height="9" rx="3" fill="#2b2b2b" />)}
      <ellipse cx="0" cy="4" rx="62" ry="34" fill="#f4f1ea" />
      <path d="M-42 -20 q24 -14 36 4 q4 22 -20 24 q-28 -2 -16 -28Z M14 -2 q26 -14 36 6 q-4 24 -28 20 q-20 -8 -8 -26Z" fill="#2b2b2b" />
      <ellipse cx="-20" cy="36" rx="17" ry="11" fill="#eaa9a0" />
      <g className={s.cabeca} style={t}>
        <path d="M44 -18 L70 -34 L78 -4 L54 8Z" fill="#f4f1ea" />
        <ellipse cx="80" cy="-22" rx="22" ry="25" fill="#2b2b2b" />
        <path d="M76 -46 q4 -12 14 -10 M66 -42 q-6 -12 -14 -8" stroke="#d9c79a" strokeWidth="5" fill="none" strokeLinecap="round" />
        <ellipse cx="60" cy="-32" rx="12" ry="6" fill="#2b2b2b" />
        <ellipse cx="88" cy="-6" rx="17" ry="12" fill="#eaa9a0" />
        <circle cx="83" cy="-7" r="2.5" fill="#7a4a45" /><circle cx="94" cy="-7" r="2.5" fill="#7a4a45" />
        <circle cx="86" cy="-28" r="3.5" fill="#fff" />
      </g>
    </g>
  );
}

/* Figurino: chapéu de palha, camisa xadrez, calça jeans e botina. */
function Produtor() {
  return (
    <g transform="translate(445 268)">
      <ellipse cx="0" cy="138" rx="48" ry="8" fill="#000" opacity=".18" />
      <path d="M-22 58 L-24 126 H-6 L0 80 L6 126 H24 L22 58Z" fill="#2f4f7f" />
      <path d="M-28 124 h23 v14 h-30 q0 -10 7 -14Z M5 124 h23 q7 4 7 14 h-30Z" fill="#5a3a22" />
      <path d="M-28 4 q28 -16 56 0 L24 62 H-24Z" fill="#b8432f" />
      <path d="M-13 -1 V62 M13 -1 V62 M-27 20 H27 M-25 42 H25" stroke="#f2c9a0" strokeWidth="3" opacity=".65" />
      <rect x="-24" y="58" width="48" height="8" fill="#3b2716" />
      <path d="M-26 10 L-42 50 L-32 58" stroke="#b8432f" strokeWidth="14" fill="none" strokeLinecap="round" />
      <circle cx="-30" cy="60" r="7" fill="#b9835a" />
      <g className={s.braco}>
        <path d="M26 10 L48 36 L66 14" stroke="#b8432f" strokeWidth="14" fill="none" strokeLinecap="round" />
        <circle cx="68" cy="11" r="7" fill="#b9835a" />
        <rect x="60" y="-30" width="24" height="42" rx="5" fill="#17241c" />
        <rect x="63" y="-25" width="18" height="31" rx="2" fill="#e8eede" />
        <path className={s.play} d="M68 -16 L78 -10 L68 -4Z" fill="#1f4a32" />
      </g>
      <rect x="-7" y="-14" width="14" height="14" fill="#a8744d" />
      <circle cx="0" cy="-28" r="20" fill="#b9835a" />
      <circle cx="-7" cy="-28" r="2.5" fill="#2b1a10" /><circle cx="8" cy="-28" r="2.5" fill="#2b1a10" />
      <path d="M-7 -18 q7 6 15 0" stroke="#5a2f1c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="0" cy="-42" rx="42" ry="9" fill="#e3bd68" />
      <path d="M-22 -43 q2 -28 22 -28 q20 0 22 28Z" fill="#eccb7c" />
      <path d="M-21 -49 q21 7 42 0" stroke="#1f4a32" strokeWidth="6" fill="none" />
    </g>
  );
}

function Cena() {
  return (
    <svg className={s.cena} viewBox="0 0 600 440" role="img" aria-label="Produtor com celular ao lado de vacas leiteiras no pasto">
      <defs>
        <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fd3e8" /><stop offset="1" stopColor="#f6edd0" /></linearGradient>
        <clipPath id="moldura"><rect width="600" height="440" rx="22" /></clipPath>
      </defs>
      <g clipPath="url(#moldura)">
        <rect width="600" height="440" fill="url(#ceu)" />
        <g transform="translate(510 78)">
          <g className={s.raios}>{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x="-3" y="-58" width="6" height="16" rx="3" fill="#f2b33d" transform={`rotate(${a})`} />)}</g>
          <circle r="34" fill="#f6c453" />
        </g>
        {[[40, 70, 0, 1], [240, 40, -14, 0.7]].map(([x, y, d, e]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${e})`}>
            <path className={s.nuvem} style={{ animationDelay: `${d}s` }} d="M0 30 q4 -24 30 -18 q10 -26 42 -14 q26 -4 26 18 q22 2 16 18 H6 q-16 0 -6 -4Z" fill="#fff" />
          </g>
        ))}
        <path d="M0 250 Q130 150 280 235 T600 200 V440 H0Z" fill="#7fae62" />
        <path d="M0 295 Q170 225 340 290 T600 270 V440 H0Z" fill="#5b8a3c" />
        <path d="M0 282 H340 M0 302 H340" stroke="#7b5a36" strokeWidth="4" />
        {[12, 72, 132, 192, 252, 312].map((x) => <rect key={x} x={x} y="270" width="9" height="46" rx="3" fill="#8b6840" />)}
        <path d="M0 345 Q200 315 380 350 T600 345 V440 H0Z" fill="#3f7a34" />
        <Vaca x={160} y={328} e={1.05} />
        <Vaca x={325} y={285} e={0.66} atraso={-2.4} vira />
        <Produtor />
        {Array.from({ length: 26 }, (_, i) => (
          <g key={i} transform={`translate(${i * 24 + 6} ${425 + (i % 3) * 6})`}>
            <path className={s.capim} style={{ animationDelay: `${-(i % 7) * 0.4}s` }} d="M-9 16 Q-8 -6 -14 -18 Q-2 -8 0 4 Q0 -18 5 -28 Q9 -10 6 4 Q10 -10 18 -16 Q10 -2 10 16Z" fill={i % 2 ? '#2f6b2c' : '#4f9440'} />
          </g>
        ))}
        {[['🌱 Aula 2: manejo do pasto', 28, 118, 0], ['🥛 Leite anotado hoje', 345, 140, -3]].map(([texto, x, y, d]) => (
          <g key={texto} transform={`translate(${x} ${y})`}>
            <g className={s.aviso} style={{ animationDelay: `${d}s` }}>
              <rect width="220" height="40" rx="20" fill="#fff" />
              <text x="110" y="26" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1b2a1f">{texto}</text>
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function CabecalhoAnimado({ diagnostico, curso }) {
  return (
    <section className={s.hero}>
      <div className={s.caixa}>
        <div>
          <span className={s.selo}>Ensino a distância e serviços rurais</span>
          <h1>Agroecologia que se aprende na tela e se prova no campo</h1>
          <div className={s.frases}>
            {FRASES.map(([titulo, texto], i) => (
              <p key={titulo} style={{ animationDelay: `${i * 5}s` }}><strong>{titulo}.</strong> {texto}</p>
            ))}
          </div>
          <div className={s.botoes}>
            <a className={s.principal} href={diagnostico}>Pedir diagnóstico</a>
            <a className={s.secundario} href={curso}>Avise-me do curso</a>
          </div>
        </div>
        <Cena />
      </div>
    </section>
  );
}

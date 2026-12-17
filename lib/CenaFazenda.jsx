import React from 'react';
import s from '../styles/fazenda.module.css';

/* Desenho próprio em SVG: fazenda agropecuária ecológica ao amanhecer. Sem imagens externas. */

function Arvore({ x, y, e = 1, cor = '#2f6b3f' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <ellipse cx="0" cy="34" rx="24" ry="5" fill="#000" opacity=".14" />
      <rect x="-4" y="6" width="8" height="28" rx="3" fill="#7a5233" />
      <circle cx="0" cy="-8" r="24" fill={cor} />
      <circle cx="-16" cy="4" r="16" fill={cor} />
      <circle cx="17" cy="3" r="17" fill={cor} />
      <circle cx="-7" cy="-12" r="4" fill="#f0a13a" /><circle cx="12" cy="-2" r="4" fill="#f0a13a" /><circle cx="-14" cy="7" r="3.5" fill="#f0a13a" />
    </g>
  );
}

function Vaca({ x, y, e = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      {[-22, -10, 10, 20].map((p) => <rect key={p} x={p} y="6" width="6" height="22" rx="2" fill="#f4f1ea" />)}
      <ellipse cx="0" cy="2" rx="32" ry="18" fill="#f4f1ea" />
      <path d="M-20 -8 q14 -10 20 4 q-2 14 -16 10Z M8 -8 q14 -4 18 8 q-10 10 -18 2Z" fill="#3a2b22" />
      <ellipse cx="36" cy="-10" rx="12" ry="13" fill="#3a2b22" />
      <ellipse cx="40" cy="-2" rx="9" ry="6" fill="#eaa9a0" />
      <circle cx="39" cy="-13" r="2" fill="#fff" />
    </g>
  );
}

function Galinha({ x, y, atraso = 0 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={s.bicar} style={{ animationDelay: `${atraso}s` }}>
        <ellipse cx="0" cy="0" rx="13" ry="10" fill="#fff" />
        <path d="M-12 -2 q-12 -8 -7 -15 q5 7 12 8Z" fill="#fff" />
        <circle cx="11" cy="-9" r="7" fill="#fff" />
        <path d="M17 -10 l8 3 -8 3Z" fill="#f2b33d" />
        <path d="M7 -15 q2 -7 5 -1 q4 -5 4 2Z" fill="#d8432f" />
        <circle cx="13" cy="-10" r="1.4" fill="#222" />
      </g>
      <path d="M-4 9 v8 M5 9 v8" stroke="#f2b33d" strokeWidth="2.5" />
    </g>
  );
}

export default function CenaFazenda() {
  return (
    <svg className={s.cena} viewBox="0 0 1440 480" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Fazenda ecológica com casa, horta, pomar, açude, vacas e galinhas">
      <defs>
        <linearGradient id="fzAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9d8de" /><stop offset="1" stopColor="#4f97a8" /></linearGradient>
      </defs>
      <circle className={s.sol} cx="1090" cy="200" r="66" fill="#ffd36b" />
      <path d="M0 230 C180 130 330 150 520 215 C720 110 930 120 1110 205 C1240 150 1360 160 1440 190 V480 H0Z" fill="#8fb26a" opacity=".85" />
      <path d="M0 280 C220 205 420 245 640 285 C880 200 1140 225 1440 270 V480 H0Z" fill="#5f9148" />
      {/* casa */}
      <g transform="translate(720 232)">
        <rect x="0" y="30" width="110" height="64" fill="#f7ecd4" />
        <path d="M-12 34 L55 -8 L122 34Z" fill="#b5503a" />
        <rect x="44" y="56" width="24" height="38" fill="#7a5233" />
        <rect x="12" y="46" width="22" height="20" fill="#f6c453" /><rect x="78" y="46" width="22" height="20" fill="#f6c453" />
      </g>
      <Arvore x={680} y={292} e={1.1} />
      <Arvore x={880} y={296} e={0.9} cor="#3d7d46" />
      <Arvore x={1220} y={262} e={1.25} />
      <Arvore x={1300} y={288} cor="#3d7d46" />
      <Arvore x={1372} y={264} e={1.1} />
      <path d="M0 335 C260 290 520 330 760 350 C1000 310 1230 310 1440 340 V480 H0Z" fill="#3f7a34" />
      {/* horta em curvas de nível */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path d={`M-10 ${368 + i * 32} C150 ${335 + i * 32} 320 ${350 + i * 32} 520 ${380 + i * 32}`} stroke="#8a5f3b" strokeWidth="18" fill="none" />
          <path d={`M-10 ${362 + i * 32} C150 ${329 + i * 32} 320 ${344 + i * 32} 520 ${374 + i * 32}`} stroke={i % 2 ? '#b7d35c' : '#78b84a'} strokeWidth="11" strokeLinecap="round" strokeDasharray="2 19" fill="none" />
        </g>
      ))}
      {/* açude */}
      <ellipse cx="1180" cy="420" rx="170" ry="38" fill="url(#fzAgua)" />
      <path className={s.onda} d="M1085 415 q24 -8 48 0 t48 0 M1190 434 q22 -8 44 0 t44 0" stroke="#e8f7f8" strokeWidth="3" fill="none" strokeLinecap="round" />
      <Vaca x={820} y={382} e={1.15} />
      <Vaca x={950} y={362} e={0.8} />
      <Galinha x={630} y={438} />
      <Galinha x={675} y={452} atraso={-1.3} />
      <Galinha x={722} y={434} atraso={-2.1} />
    </svg>
  );
}

import React, { useRef } from 'react';
import c from '../styles/cena.module.css';

/* Paisagem animada do topo da home: céu do amanhecer, sol com raios, nuvens, pássaros,
   folhas caindo, vaga-lumes, floresta em camadas e rio. Tudo em CSS e SVG, sem imagens.
   Mexer o mouse desloca as camadas (efeito de profundidade). Para quem prefere menos movimento, fica parada. */

function rand(semente) { // número "aleatório" fixo, para o servidor e o navegador gerarem a mesma coisa
  const x = Math.sin(semente * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function copa(semente, base, amplitude, passo) { // contorno arredondado de copas de árvores
  let d = `M0 200 L0 ${base}`;
  for (let x = 0; x <= 1560; x += passo) {
    const topo = base - rand(semente + x) * amplitude;
    d += ` Q${x + passo / 2} ${topo - 14} ${x + passo} ${base - rand(semente + x + 7) * amplitude * 0.5}`;
  }
  return d + ' L1560 200 Z';
}

function onda(altura, comp) {
  let d = `M0 ${altura}`;
  for (let x = 0; x < 2880; x += comp) d += ` q${comp / 4} -${altura * 0.55} ${comp / 2} 0 t${comp / 2} 0`;
  return d + ' V60 H0 Z';
}

const FLORESTA = [
  { cls: 'f1', cor: '#1d4a33', d: copa(1, 96, 70, 46) },
  { cls: 'f2', cor: '#143a27', d: copa(40, 120, 62, 40) },
  { cls: 'f3', cor: '#0c2619', d: copa(90, 150, 50, 34) },
];
const ONDA1 = onda(22, 120);
const ONDA2 = onda(16, 90);
const FOLHAS = Array.from({ length: 14 }, (_, i) => ({
  x: Math.round(rand(i + 1) * 96), d: 11 + Math.round(rand(i + 20) * 10), dl: -Math.round(rand(i + 40) * 20),
  t: 10 + Math.round(rand(i + 60) * 12), cor: ['#E3A93B', '#6FB36B', '#9CCB6E', '#F0C766'][i % 4],
}));
const VAGALUMES = Array.from({ length: 16 }, (_, i) => ({
  x: 4 + Math.round(rand(i + 100) * 92), y: 52 + Math.round(rand(i + 120) * 40), d: 5 + Math.round(rand(i + 140) * 6), dl: -Math.round(rand(i + 160) * 8),
}));
const PASSAROS = [
  { y: 18, d: 34, dl: -4, t: 1 }, { y: 26, d: 40, dl: -14, t: 0.8 }, { y: 12, d: 46, dl: -25, t: 0.65 },
  { y: 31, d: 38, dl: -30, t: 0.9 }, { y: 22, d: 52, dl: -9, t: 0.55 },
];

export default function CenaIgreja() {
  const ref = useRef(null);
  const mover = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  return (
    <div className={c.cena} ref={ref} aria-hidden="true" onMouseMove={mover}>
      <div className={c.ceu} />
      <div className={c.estrelas} />
      <div className={`${c.par} ${c.pSol}`}>
        <div className={c.sol}><div className={c.raios} /><div className={c.disco} /></div>
      </div>
      <div className={`${c.par} ${c.pNuvem}`}>
        <i className={c.nuvem} style={{ top: '14%', '--d': '120s', '--dl': '-30s', '--w': '220px' }} />
        <i className={c.nuvem} style={{ top: '30%', '--d': '150s', '--dl': '-90s', '--w': '320px' }} />
        <i className={c.nuvem} style={{ top: '8%', '--d': '180s', '--dl': '-140s', '--w': '180px' }} />
      </div>
      <div className={`${c.par} ${c.pPassaro}`}>
        {PASSAROS.map((p, i) => (
          <span key={i} className={c.passaro} style={{ top: `${p.y}%`, '--d': `${p.d}s`, '--dl': `${p.dl}s`, '--t': p.t }}>
            <svg viewBox="0 0 34 14" width="34" height="14"><path d="M1 12 Q9 -2 17 10 Q25 -2 33 12" fill="none" stroke="#F7F2E7" strokeWidth="2" strokeLinecap="round" /></svg>
          </span>
        ))}
      </div>
      {FLORESTA.map((f) => (
        <div key={f.cls} className={`${c.par} ${c[f.cls + 'p']}`}>
          <svg className={`${c.floresta} ${c[f.cls]}`} viewBox="0 0 1560 200" preserveAspectRatio="none"><path d={f.d} fill={f.cor} /></svg>
        </div>
      ))}
      <div className={c.rio}>
        <svg className={c.onda1} viewBox="0 0 2880 60" preserveAspectRatio="none"><path d={ONDA1} fill="#1c4f37" opacity=".9" /></svg>
        <svg className={c.onda2} viewBox="0 0 2880 60" preserveAspectRatio="none"><path d={ONDA2} fill="#0f2a1e" /></svg>
        <div className={c.brilho} />
      </div>
      <div className={`${c.par} ${c.pFolha}`}>
        {FOLHAS.map((f, i) => (
          <span key={i} className={c.folha} style={{ left: `${f.x}%`, '--d': `${f.d}s`, '--dl': `${f.dl}s`, '--t': `${f.t}px`, '--cor': f.cor }} />
        ))}
        {VAGALUMES.map((v, i) => (
          <span key={i} className={c.vaga} style={{ left: `${v.x}%`, top: `${v.y}%`, '--d': `${v.d}s`, '--dl': `${v.dl}s` }} />
        ))}
      </div>
      <div className={c.veu} />
    </div>
  );
}

import React, { useRef } from 'react';
import Link from 'next/link';
import s from '../styles/vitrineEscola.module.css';
import { CURSOS, brl, zapAvisar } from './cursos';

/* Banner e carrossel da Escola da Igreja, no alto da home. Os cursos vêm de lib/cursos.js. */
export default function VitrineEscola() {
  const trilho = useRef(null);
  const destaque = CURSOS.find((c) => c.disponivel) || CURSOS[0];
  const rolar = (sentido) => {
    const el = trilho.current;
    if (el) el.scrollBy({ left: sentido * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  return (
    <section id="cursos" className={s.secao} aria-label="Cursos da Escola da Igreja">
      <div className={s.banner}>
        <div className={s.texto}>
          <span className={s.selo}>{destaque.disponivel ? 'Novo curso em e-book' : 'Lançamento em breve'}</span>
          <h2>{destaque.titulo}</h2>
          <p>{destaque.subtitulo}</p>
        </div>
        <div className={s.chamada}>
          <strong>A partir de {brl(destaque.preco || 2)}</strong>
          {destaque.disponivel
            ? <Link className={s.botao} href={`/cursos/${destaque.slug}`}>Quero comprar</Link>
            : <a className={s.botao} href={zapAvisar(destaque)} target="_blank" rel="noopener noreferrer">Quero ser avisado</a>}
        </div>
      </div>

      <div className={s.topo}>
        <h3>Escola da Igreja</h3>
        <div className={s.atalhos}><Link href="/cursos">Ver todos os cursos</Link><Link href="/cursos/carrinho">🛒 Carrinho</Link></div>
        <div className={s.setas}>
          <button type="button" onClick={() => rolar(-1)} aria-label="Cursos anteriores">‹</button>
          <button type="button" onClick={() => rolar(1)} aria-label="Próximos cursos">›</button>
        </div>
      </div>

      <div className={s.trilho} ref={trilho}>
        {CURSOS.map((c, i) => (
          <article key={c.slug} className={`${s.cartao} ${s['cor' + (i % 4)]}`}>
            <span className={s.numero}>Curso {i + 1}{c.disponivel ? '' : ' · em breve'}</span>
            <h4>{c.titulo}</h4>
            <p>{c.subtitulo}</p>
            {c.disponivel
              ? <Link href={`/cursos/${c.slug}`}>A partir de {brl(c.preco)} →</Link>
              : <a href={zapAvisar(c)} target="_blank" rel="noopener noreferrer">Avise-me →</a>}
          </article>
        ))}
      </div>
    </section>
  );
}

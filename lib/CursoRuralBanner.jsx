import React from 'react';
import Link from 'next/link';
import s from '../styles/cursoRural.module.css';
import { PAGINA } from './cursoRural';

/* Anúncio do curso. Para colocar em outra página: <CursoRuralBanner /> */
export default function CursoRuralBanner() {
  return (
    <aside className={s.anuncio} aria-label="Anúncio do curso de negócio rural">
      <div className={s.anuncioDentro}>
        <div>
          <span className={s.selo}>Novo · pré-lançamento</span>
          <h2>Quer produzir alimentos e criar animais como negócio?</h2>
          <p>Curso do básico ao avançado: terra, construções, criação, venda legal e custos.</p>
        </div>
        <Link href={PAGINA} className={s.anuncioBotao}>Conhecer o curso →</Link>
        <span className={s.bichos} aria-hidden="true">🌽 🐔 🐟 🐖 🐑</span>
      </div>
    </aside>
  );
}

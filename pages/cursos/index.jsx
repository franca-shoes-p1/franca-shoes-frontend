import React, { useState } from 'react';
import Link from 'next/link';
import s from '../../styles/curso.module.css';
import { Loja, CartaoCurso } from '../../lib/EscolaLoja';
import { useCarrinho } from '../../lib/carrinhoCursos';
import { CURSOS, brl } from '../../lib/cursos';

const semAcento = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const FILTROS = [['todos', 'Todos'], ['prontos', 'Disponíveis'], ['breve', 'Em breve']];

export default function Catalogo() {
  const carrinho = useCarrinho();
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState('todos');
  const lista = CURSOS.filter((c) => (filtro === 'todos' || (filtro === 'prontos') === c.disponivel)
    && semAcento(`${c.titulo} ${c.subtitulo}`).includes(semAcento(busca)));

  return (
    <Loja titulo="Cursos">
      <section className={s.abre}>
        <h1>Cursos de ovinocultura em e-book</h1>
        <p>Escolha, leia a amostra grátis e pague por PIX. Você recebe o e-book por e-mail.</p>
      </section>
      <div className={s.filtros}>
        <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar curso" aria-label="Buscar curso" />
        {FILTROS.map(([id, nome]) => (
          <button key={id} type="button" aria-pressed={filtro === id} onClick={() => setFiltro(id)}>{nome}</button>
        ))}
      </div>
      {lista.length === 0 && <p>Nenhum curso encontrado com essa busca.</p>}
      <div className={s.grade}>{lista.map((c) => <CartaoCurso key={c.slug} curso={c} carrinho={carrinho} />)}</div>
      {carrinho.itens.length > 0 && (
        <div className={s.barra}>
          <span>{carrinho.itens.length} no carrinho · {brl(carrinho.total)}</span>
          <Link className={s.botao} href="/cursos/carrinho">Ir para o carrinho →</Link>
        </div>
      )}
    </Loja>
  );
}

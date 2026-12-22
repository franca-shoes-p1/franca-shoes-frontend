import React from 'react';
import Link from 'next/link';
import s from '../../styles/curso.module.css';
import { Loja, Capa, CartaoCurso } from '../../lib/EscolaLoja';
import { useCarrinho, curso, ajustar, MAXIMO } from '../../lib/carrinhoCursos';
import { CURSOS, brl } from '../../lib/cursos';

export default function Carrinho() {
  const carrinho = useCarrinho();
  const { itens, total, pronto } = carrinho;
  const sugestoes = CURSOS.filter((c) => c.disponivel && !carrinho.tem(c.slug));

  return (
    <Loja titulo="Carrinho" passo={0}>
      <h1>Seu carrinho</h1>
      {!pronto ? <p>Carregando…</p> : itens.length === 0 ? (
        <div className={s.caixaBranca}>
          <p>Seu carrinho está vazio.</p>
          <Link className={s.botao} href="/cursos">Ver os cursos</Link>
        </div>
      ) : (
        <div className={s.duas}>
          <div>
            {itens.map((i) => {
              const c = curso(i.slug);
              const opcoes = [c.preco, 5, 10, 20].filter((v, n, a) => v >= c.preco && a.indexOf(v) === n);
              return (
                <div key={i.slug} className={`${s.caixaBranca} ${s.item}`}>
                  <Capa curso={c} />
                  <div>
                    <h3>{c.titulo}</h3>
                    <p>E-book por e-mail</p>
                    <fieldset>
                      <legend>Quanto você quer pagar? (mínimo {brl(c.preco)})</legend>
                      {opcoes.map((v) => (
                        <button key={v} type="button" aria-pressed={i.valor === v} onClick={() => carrinho.mudarValor(i.slug, v)}>{brl(v)}</button>
                      ))}
                      <label>Outro: R$ <input key={i.valor} type="number" inputMode="decimal" min={c.preco} max={MAXIMO} step="0.01" defaultValue={i.valor}
                        onBlur={(e) => { const v = ajustar(i.slug, e.target.value); e.target.value = v; carrinho.mudarValor(i.slug, v); }}
                        onKeyDown={(e) => e.key === 'Enter' && e.target.blur()} /></label>
                    </fieldset>
                    <button type="button" className={s.remover} onClick={() => carrinho.remover(i.slug)}>Remover</button>
                  </div>
                </div>
              );
            })}
          </div>
          <aside className={s.caixaBranca}>
            <h2>Resumo</h2>
            {itens.map((i) => <p key={i.slug} className={s.linha}><span>{curso(i.slug).titulo}</span><span>{brl(i.valor)}</span></p>)}
            <p className={`${s.linha} ${s.total}`}><span>Total</span><span>{brl(total)}</span></p>
            <Link className={s.botao} href="/cursos/finalizar">Continuar →</Link>
            <Link href="/cursos">Continuar escolhendo</Link>
            <ul className={s.garantias}>
              <li>Pagamento por PIX</li>
              <li>Sem frete: entrega por e-mail</li>
              <li>7 dias para desistir</li>
            </ul>
          </aside>
        </div>
      )}
      {pronto && sugestoes.length > 0 && itens.length > 0 && (
        <>
          <h2>Você também pode gostar</h2>
          <div className={s.grade}>{sugestoes.map((c) => <CartaoCurso key={c.slug} curso={c} carrinho={carrinho} />)}</div>
        </>
      )}
    </Loja>
  );
}

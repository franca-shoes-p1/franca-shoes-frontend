import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import s from '../styles/curso.module.css';
import { useCarrinho } from './carrinhoCursos';
import { CURSOS, zap, zapAvisar, brl } from './cursos';

const PASSOS = ['Carrinho', 'Seus dados', 'Pagamento', 'Pronto'];

export function Loja({ titulo, descricao, passo, children }) {
  const { itens } = useCarrinho();
  return (
    <div className={s.pagina}>
      <Head>
        <title>{`${titulo} · Escola da Igreja`}</title>
        <meta name="description" content={descricao || 'Cursos em e-book da Escola da Igreja.'} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@600;700&family=Source+Sans+3:wght@400;600;700&display=swap" />
      </Head>
      <header className={s.topo}>
        <div className={s.topoIn}>
          <Link href="/cursos" className={s.marca}>Escola da Igreja</Link>
          <nav aria-label="Loja">
            <Link href="/">Início</Link>
            <Link href="/cursos">Cursos</Link>
            <Link href="/cursos/carrinho" className={s.sacola}>🛒 Carrinho <b>{itens.length}</b></Link>
          </nav>
        </div>
      </header>
      {passo !== undefined && (
        <ol className={s.passos} aria-label="Etapas da compra">
          {PASSOS.map((p, i) => (
            <li key={p} className={i < passo ? s.feito : i === passo ? s.atual : ''} aria-current={i === passo ? 'step' : undefined}>
              <span>{i < passo ? '✓' : i + 1}</span>{p}
            </li>
          ))}
        </ol>
      )}
      <main className={s.principal}>{children}</main>
      <footer className={s.rodape}>
        <p>Cursos livres em e-book, sem diploma reconhecido pelo MEC. Dúvidas? <a href={zap('Paz! Tenho uma dúvida sobre os cursos.')} target="_blank" rel="noopener noreferrer">Fale no WhatsApp</a>.</p>
      </footer>
    </div>
  );
}

export function Capa({ curso, grande }) {
  const cor = CURSOS.findIndex((c) => c.slug === curso.slug) % 4;
  return (
    <div className={`${s.capa} ${s['cor' + cor]} ${grande ? s.grande : ''}`} role="img" aria-label={`Capa: ${curso.titulo}`}>
      <b>{curso.titulo}</b>
      {curso.imagem ? <img src={curso.imagem} alt="" style={{ width: '100%' }} /> : (
      <svg viewBox="80 105 200 290" aria-hidden="true">
        <path d="M90 190 L180 115 L270 190 V285 H90 Z" fill="#f4e3c1" />
        <rect x="160" y="230" width="40" height="55" fill="#8a5300" />
        <circle cx="130" cy="326" r="17" fill="#fff" /><path d="M105 380 Q130 320 155 380 Z" fill="#fff" />
        <circle cx="230" cy="326" r="17" fill="#fff" /><path d="M205 380 Q230 320 255 380 Z" fill="#fff" />
        <circle cx="180" cy="344" r="13" fill="#f4e3c1" /><path d="M162 380 Q180 340 198 380 Z" fill="#f4e3c1" />
      </svg>
      )}
      <span>Escola da Igreja</span>
    </div>
  );
}

export function CartaoCurso({ curso, carrinho }) {
  const noCarrinho = carrinho.tem(curso.slug);
  return (
    <article className={s.cartao}>
      <Capa curso={curso} />
      <h3>{curso.titulo}</h3>
      <p>{curso.subtitulo}</p>
      {curso.disponivel ? (
        <>
          <strong className={s.valor}>A partir de {brl(curso.preco)}</strong>
          {noCarrinho
            ? <Link className={s.botao} href="/cursos/carrinho">✓ No carrinho · ver</Link>
            : <button type="button" className={s.botao} onClick={() => carrinho.adicionar(curso.slug)}>Adicionar ao carrinho</button>}
          <Link href={`/cursos/${curso.slug}`}>Ver detalhes e amostra</Link>
        </>
      ) : (
        <>
          <strong className={s.breve}>Em breve</strong>
          <a className={s.borda} href={zapAvisar(curso)} target="_blank" rel="noopener noreferrer">Quero ser avisado</a>
        </>
      )}
    </article>
  );
}

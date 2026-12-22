import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import s from '../../styles/curso.module.css';
import { CURSOS, brl, zapComprar } from '../../lib/cursos';

// Página de venda de cada curso disponível. O conteúdo vem de lib/cursos.js.
export async function getStaticPaths() {
  return { paths: CURSOS.filter((c) => c.disponivel).map((c) => ({ params: { slug: c.slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  return { props: { curso: CURSOS.find((c) => c.slug === params.slug) } };
}

export default function Curso({ curso }) {
  const comprar = <a className={s.botao} href={zapComprar(curso)} target="_blank" rel="noopener noreferrer">Comprar pelo WhatsApp</a>;
  return (
    <div className={s.pagina}>
      <Head>
        <title>{`${curso.titulo} · Escola da Igreja`}</title>
        <meta name="description" content={curso.subtitulo} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@600;700&family=Source+Sans+3:wght@400;600;700&display=swap" />
      </Head>

      <header className={s.topo}>
        <div className={s.caixa}><strong>Escola da Igreja</strong><Link href="/#cursos">← Todos os cursos</Link></div>
      </header>

      <section className={`${s.caixa} ${s.hero}`}>
        <div className={s.texto}>
          <span className={s.selo}>E-book · curso livre</span>
          <h1>{curso.titulo}</h1>
          <p>{curso.subtitulo}</p>
          <p className={s.preco}>A partir de {brl(curso.preco)}</p>
          <p>Quem quiser pode contribuir com um valor maior.</p>
          <div className={s.botoes}>{comprar}<a className={s.borda} href="#amostra">Ler amostra grátis</a></div>
        </div>
        <div className={s.capa} role="img" aria-label={`Capa do e-book ${curso.titulo}`}>
          <b>{curso.titulo}</b>
          <svg viewBox="80 105 200 290" aria-hidden="true">
            <path d="M90 190 L180 115 L270 190 V285 H90 Z" fill="#f4e3c1" />
            <rect x="160" y="230" width="40" height="55" fill="#8a5300" />
            <circle cx="130" cy="326" r="17" fill="#fff" /><path d="M105 380 Q130 320 155 380 Z" fill="#fff" />
            <circle cx="230" cy="326" r="17" fill="#fff" /><path d="M205 380 Q230 320 255 380 Z" fill="#fff" />
            <circle cx="180" cy="344" r="13" fill="#f4e3c1" /><path d="M162 380 Q180 340 198 380 Z" fill="#f4e3c1" />
          </svg>
          <span>Escola da Igreja</span>
        </div>
      </section>

      <section className={s.branco}>
        <div className={s.caixa}>
          <h2>O que você aprende</h2>
          <ol className={s.lista}>{curso.aprende.map((a) => <li key={a}>{a}</li>)}</ol>
        </div>
      </section>

      <section id="amostra" className={s.leitura}>
        <h2>Amostra grátis</h2>
        {curso.amostra.map(([titulo, paragrafos]) => (
          <React.Fragment key={titulo}>
            <h3>{titulo}</h3>
            {paragrafos.map((p) => <p key={p}>{p}</p>)}
          </React.Fragment>
        ))}
      </section>

      <section className={s.branco}>
        <div className={s.leitura}>
          <h2>Como comprar</h2>
          <ol>
            <li>Toque em “Comprar pelo WhatsApp” e informe seu nome e e-mail.</li>
            <li>Pague por PIX o valor que escolher, a partir de {brl(curso.preco)}.</li>
            <li>Receba o e-book por e-mail depois da confirmação do pagamento.</li>
          </ol>
          <p>Você pode desistir em até 7 dias e receber o valor de volta.</p>
          <p>Seu nome e e-mail são usados para entregar o e-book e atender você.</p>
          <div className={s.botoes}>{comprar}</div>
        </div>
      </section>

      <footer className={s.rodape}>
        <div className={s.leitura}>
          <p>Material educativo atualizado em {curso.atualizado}. {curso.aviso} Curso livre, sem diploma reconhecido pelo MEC.</p>
        </div>
      </footer>
    </div>
  );
}

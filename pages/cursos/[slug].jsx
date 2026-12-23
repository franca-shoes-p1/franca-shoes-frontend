import React from 'react';
import { useRouter } from 'next/router';
import s from '../../styles/curso.module.css';
import { CURSOS, brl } from '../../lib/cursos';
import { Loja, Capa } from '../../lib/EscolaLoja';
import { useCarrinho } from '../../lib/carrinhoCursos';

// Página de venda de cada curso disponível. O conteúdo vem de lib/cursos.js.
export async function getStaticPaths() {
  return { paths: CURSOS.filter((c) => c.disponivel).map((c) => ({ params: { slug: c.slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  return { props: { curso: CURSOS.find((c) => c.slug === params.slug) } };
}

export default function Curso({ curso }) {
  const router = useRouter();
  const carrinho = useCarrinho();
  const comprar = () => { carrinho.adicionar(curso.slug); router.push('/cursos/carrinho'); };

  return (
    <Loja titulo={curso.titulo} descricao={curso.subtitulo}>
      <section className={s.hero}>
        <div className={s.texto}>
          <span className={s.selo}>E-book · curso livre</span>
          <h1>{curso.titulo}</h1>
          <p>{curso.subtitulo}</p>
          <p className={s.preco}>A partir de {brl(curso.preco)}</p>
          <p>Quem quiser pode contribuir com um valor maior.</p>
          <div className={s.botoes}>
            <button type="button" className={s.botao} onClick={comprar}>Comprar agora</button>
            <button type="button" className={s.borda} onClick={() => carrinho.adicionar(curso.slug)}>{carrinho.tem(curso.slug) ? '✓ No carrinho' : 'Adicionar ao carrinho'}</button>
          </div>
          <p><a href="#amostra">Ler amostra grátis ↓</a></p>
        </div>
        <Capa curso={curso} grande />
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
            <li>Coloque o e-book no carrinho e escolha o valor, a partir de {brl(curso.preco)}.</li>
            <li>Informe nome e e-mail e pague por PIX.</li>
            <li>Depois da confirmação do pagamento, receba o e-book por e-mail.</li>
          </ol>
          <p>Você pode desistir em até 7 dias e receber o valor de volta.</p>
          <div className={s.botoes}><button type="button" className={s.botao} onClick={comprar}>Comprar agora</button></div>
          <p className={s.falta}>Material educativo atualizado em {curso.atualizado}. {curso.aviso}</p>
        </div>
      </section>
    </Loja>
  );
}

import React, { useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import s from '../styles/fazenda.module.css';
import CenaFazenda from '../lib/CenaFazenda';

/* Página inicial: coleção de e-books "Como montar uma fazenda agropecuária ecológica".
   Era a página inicial; desde a home da comunidade de discípulos fica em /fazenda. A home Igreja Eco Agro está em /agro e a da comunidade em /comunidade.
   Para mudar preços, volumes ou contato, edite só as listas abaixo. */

/* Links antigos que apontavam para partes de homes anteriores. */
const ANTIGOS = {
  '#servicos': '/agro#servicos',
  '#cursos': '/agro#cursos',
  '#campo': '/agro#campo',
  '#comunidade': '/comunidade#comunidade',
  '#ministerios': '/comunidade#ministerios',
  '#obra': '/comunidade#obra',
  '#apoie': '/comunidade#apoie',
  '#como-funciona': '/comunidade#como-funciona',
  '#agenda': '/loja-moda#agenda',
  '#calcados': '/loja-de-calcados-pronta',
  '#video': '/loja-de-calcados-pronta#video',
  '#recebe': '/loja-de-calcados-pronta#recebe',
  '#como': '/loja-de-calcados-pronta#como',
  '#niveis': '/loja-de-calcados-pronta#niveis',
  '#duvidas': '/loja-de-calcados-pronta#duvidas',
  '#campanha': '/campanha',
  '#atendente': '/atendente',
  '#construcao': '/construcao',
};

const TITULO = 'Como montar uma fazenda agropecuária ecológica · E-books | Igreja Eco';
const DESCRICAO = 'Seis e-books para planejar, do terreno à colheita, uma fazenda ecológica para consumo próprio.';
const zap = (texto) => `https://wa.me/5516991543663?text=${encodeURIComponent(texto)}`;
const LISTA = zap('Olá! Quero entrar na lista dos e-books da fazenda ecológica e receber o checklist do terreno quando ficar pronto.');

const VOLUMES = [
  ['🧭', 'Começar certo', 'Terra e planejamento', 'O que é agropecuária ecológica, escolha do terreno, água, documentos e mapa.', 'Ficha de diagnóstico e croqui', '#1f4a32'],
  ['🌱', 'Solo vivo', 'A base de tudo', 'Análise de solo, compostagem, adubação verde, cobertura e erosão.', 'Plano de recuperação do solo', '#7a4a2b'],
  ['🥬', 'Horta, roça e pomar', 'Plantar o ano todo', 'Culturas, calendário, rotação, consórcio, sementes, pragas e doenças.', 'Calendário de 12 meses', '#4f7d22'],
  ['🐄', 'Criação integrada', 'Animais no sistema', 'Galinhas, pequenos ruminantes, pastagem, bem-estar e uso do esterco.', 'Plano de manejo dos animais', '#9c3f2c'],
  ['📋', 'Regras e registros', 'Fazer do jeito certo', 'Produção sem venda, cadastro dos animais, CAR, uso da água e registros.', 'Caderno de campo', '#245a72'],
  ['🧺', 'Custos e autossuficiência', 'A casa abastecida', 'Investimento inicial, orçamento, conservação e abastecimento da família.', 'Planilha de custos', '#8a6a12'],
];

const CAMINHO = [
  ['🗺️', 'Conhecer a terra'],
  ['🪱', 'Cuidar do solo'],
  ['🌾', 'Plantar'],
  ['🐓', 'Criar'],
  ['📒', 'Registrar'],
  ['🍲', 'Colher e comer'],
];

const OUTROS = [
  ['Agroecologia: serviços e curso', 'Diagnóstico da propriedade e curso de leite a pasto.', '/agro'],
  ['Igreja e comunidade', 'Ministérios, obra rural e vitrine de projetos.', '/comunidade'],
  ['Outros e-books', 'Guias práticos já cadastrados no site.', '/ebooks'],
  ['Loja de calçados', 'Sua loja on-line de calçados.', '/loja-de-calcados-pronta'],
  ['Mais vitrines', 'As vitrines da página Início 2.', '/inicio-2'],
  ['Todos os projetos', 'A lista completa do portal.', '/projetos'],
];

export default function FazendaEbooks() {
  useEffect(() => {
    const destino = ANTIGOS[window.location.hash];
    if (destino) window.location.replace(destino);
  }, []);

  return (
    <div className={s.pagina}>
      <Head>
        <title>{TITULO}</title>
        <meta name="description" content={DESCRICAO} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={TITULO} />
        <meta property="og:description" content={DESCRICAO} />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=Source+Sans+3:wght@400;600;700&display=swap" />
      </Head>

      <header className={s.topo}>
        <div className={`${s.caixa} ${s.barra}`}>
          <a href="#inicio" className={s.marca}>Igreja Eco <span>Fazenda</span></a>
          <nav className={s.menu} aria-label="Principal">
            <a href="#colecao">E-books</a>
            <a href="#caminho">Como funciona</a>
            <a href="#precos">Preços</a>
            <a href="#projetos">Outros projetos</a>
          </nav>
        </div>
      </header>

      <main id="inicio">
        <section className={s.hero}>
          <div className={`${s.caixa} ${s.heroTexto}`}>
            <span className={s.selo}>Coleção em preparação · 6 volumes</span>
            <h1>Como montar uma <em>fazenda agropecuária ecológica</em></h1>
            <p>Do terreno à primeira colheita: um passo de cada vez, para produzir o alimento da sua própria mesa.</p>
            <div className={s.botoes}>
              <a className={s.principal} href={LISTA}>Entrar na lista pelo WhatsApp</a>
              <a className={s.secundario} href="#colecao">Ver os 6 volumes</a>
            </div>
          </div>
          <CenaFazenda />
        </section>

        <section id="colecao" className={s.secao}>
          <div className={s.caixa}>
            <h2>A coleção</h2>
            <p className={s.apoio}>Cada volume ensina o que fazer, o passo a passo e os erros comuns, e termina com uma entrega sua.</p>
            <div className={s.grade}>
              {VOLUMES.map(([icone, nome, sub, texto, entrega, cor], i) => (
                <article key={nome} className={s.volume} style={{ '--cor': cor }}>
                  <div className={s.palco}>
                    <div className={s.livro}>
                      <span className={s.num}>Volume {i + 1}</span>
                      <span className={s.icone} aria-hidden="true">{icone}</span>
                      <strong>{nome}</strong>
                      <small>{sub}</small>
                    </div>
                  </div>
                  <div className={s.info}>
                    <h3>{nome}</h3>
                    <p>{texto}</p>
                    <p className={s.entrega}><span>Você entrega:</span> {entrega}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="caminho" className={s.faixaVerde}>
          <div className={s.caixa}>
            <h2>O caminho na sua terra</h2>
            <ol className={s.caminho}>
              {CAMINHO.map(([icone, passo]) => (
                <li key={passo}><span aria-hidden="true">{icone}</span>{passo}</li>
              ))}
            </ol>
            <p className={s.aviso}>A produção ensinada aqui é para consumo próprio, sem venda de alimentos. É um guia de estudo e planejamento: não substitui agrônomo, zootecnista ou veterinário.</p>
          </div>
        </section>

        <section id="precos" className={s.secao}>
          <div className={s.caixa}>
            <h2>Preços previstos</h2>
            <p className={s.apoio}>As vendas ainda não abriram. Entre na lista para saber quando o primeiro volume sair.</p>
            <div className={s.precos}>
              <article>
                <h3>Checklist do terreno</h3>
                <b>Grátis</b>
                <p>Amostra para começar a avaliar a terra.</p>
                <a href={LISTA}>Quero receber</a>
              </article>
              <article>
                <h3>Volume avulso</h3>
                <b>R$ 29,90</b>
                <p>Um e-book em PDF, com a ficha de campo.</p>
                <a href={zap('Olá! Quero ser avisado quando o volume 1 da fazenda ecológica ficar pronto.')}>Avise-me</a>
              </article>
              <article className={s.destaque}>
                <h3>Coleção completa</h3>
                <b>R$ 119,90</b>
                <p>Os 6 volumes e todas as fichas e planilhas.</p>
                <a href={zap('Olá! Tenho interesse na coleção completa da fazenda ecológica.')}>Tenho interesse</a>
              </article>
            </div>
          </div>
        </section>

        <section id="projetos" className={`${s.secao} ${s.creme}`}>
          <div className={s.caixa}>
            <h2>Outros projetos do portal</h2>
            <div className={s.outros}>
              {OUTROS.map(([nome, texto, href]) => (
                <Link key={href} href={href} className={s.outro}>
                  <strong>{nome}</strong>
                  <span>{texto}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className={s.rodape}>
        <div className={s.caixa}>
          <p><a href={LISTA}>WhatsApp (16) 99154-3663</a> · <a href="mailto:ricardobelo1973@gmail.com">ricardobelo1973@gmail.com</a></p>
          <p>Empresa em formação, ainda sem CNPJ. · <Link href="/central">Negócios Rurais</Link> · <Link href="/calcados/politicas">Políticas da loja de calçados</Link></p>
        </div>
      </footer>
    </div>
  );
}

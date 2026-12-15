import React, { useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import s from '../styles/agro.module.css';

/* Página inicial: serviços e ensino a distância em agronegócio agroecológico.
   A home anterior (Igreja e comunidade) está em /comunidade. */

/* Links antigos que apontavam para partes de homes anteriores. */
const ANTIGOS = {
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

const TITULO = 'Igreja Eco Agro · Serviços e ensino a distância em agroecologia';
const DESCRICAO = 'Serviços e cursos on-line de agronegócio agroecológico, com apoio digital e prática no campo.';
const zap = (texto) => `https://wa.me/5516991543663?text=${encodeURIComponent(texto)}`;

const SERVICOS = [
  ['Diagnóstico da propriedade', 'Levantamento do pasto, dos animais, da água e dos custos, por fotos, vídeo ou visita combinada.'],
  ['Plano de pasto e alimentação', 'Começando pelo gado de leite: como atravessar a seca e acompanhar o custo por litro.'],
  ['Acompanhamento', 'Revisão do que foi planejado e dúvidas pelo WhatsApp.'],
  ['Turmas para empresas', 'Palestra, material e dia de campo para cooperativas, laticínios e lojas agropecuárias.'],
];

const TRILHA = [
  ['Solo e capim', 'Coletar a amostra de solo'],
  ['Manejo do pasto', 'Medir o capim e dividir piquetes'],
  ['Lotação', 'Calcular animais por hectare'],
  ['Seca', 'Calcular a comida que falta'],
  ['Suplementação', 'Anotar leite e consumo no cocho'],
  ['Custos', 'Fechar o custo do litro no mês'],
];

export default function Home() {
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
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bitter:wght@700&family=Source+Sans+3:wght@400;700&display=swap" />
      </Head>

      <header className={s.topo}>
        <div className={s.caixa}>
          <strong className={s.marca}>Igreja Eco <span>Agro</span></strong>
          <nav className={s.menu}>
            <a href="#servicos">Serviços</a>
            <a href="#cursos">Cursos</a>
            <a href="#campo">Digital e campo</a>
            <Link href="/comunidade">Comunidade</Link>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>

      <main>
        <section className={s.hero}>
          <div className={s.caixa}>
            <h1>Agroecologia que se aprende na tela e se prova no campo</h1>
            <p>Serviços para propriedades rurais e cursos a distância em agronegócio agroecológico, começando por pasto e alimentação do gado de leite.</p>
            <div className={s.botoes}>
              <a className={s.principal} href={zap('Olá! Quero um diagnóstico da minha propriedade.')}>Pedir diagnóstico</a>
              <a className={s.secundario} href={zap('Olá! Quero ser avisado quando abrir o curso.')}>Avise-me do curso</a>
            </div>
          </div>
        </section>

        <section id="servicos" className={s.secao}>
          <div className={s.caixa}>
            <h2>Serviços</h2>
            <p className={s.apoio}>Planos técnicos de alimentação e manejo são entregues com profissional habilitado. A parceria está em formação.</p>
            <div className={s.grade}>
              {SERVICOS.map(([nome, texto]) => (
                <article key={nome} className={s.cartao}>
                  <h3>{nome}</h3>
                  <p>{texto}</p>
                  <a href={zap(`Olá! Quero saber sobre: ${nome}.`)}>Perguntar no WhatsApp →</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="cursos" className={`${s.secao} ${s.clara}`}>
          <div className={s.caixa}>
            <h2>Curso em preparação: leite a pasto</h2>
            <p className={s.apoio}>Seis módulos. Cada um tem uma aula curta e uma tarefa na propriedade.</p>
            <ol className={s.trilha}>
              {TRILHA.map(([modulo, pratica]) => (
                <li key={modulo}><h3>{modulo}</h3><p>Na prática: {pratica.toLowerCase()}.</p></li>
              ))}
            </ol>
            <p><Link href="/escola">Conhecer a Escola de Agropecuária Ecológica</Link> · <Link href="/ebooks">Ver os e-books</Link></p>
          </div>
        </section>

        <section id="campo" className={s.secao}>
          <div className={s.caixa}>
            <h2>Digital e campo</h2>
            <div className={s.duas}>
              <article>
                <h3>No digital</h3>
                <ul>
                  <li>Aulas gravadas para ver no celular</li>
                  <li>Planilhas e cartilhas</li>
                  <li>Dúvidas pelo WhatsApp</li>
                </ul>
              </article>
              <article>
                <h3>No campo</h3>
                <ul>
                  <li>Visitas combinadas</li>
                  <li>Dias de campo para turmas</li>
                  <li>Exercícios feitos no seu pasto</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="contato" className={s.contato}>
          <div className={s.caixa}>
            <h2>Conte como é a sua propriedade</h2>
            <p>Diga a cidade, o que você cria e o que mais aperta hoje.</p>
            <div className={s.botoes}>
              <a className={s.principal} href={zap('Olá! Minha cidade é ... , eu crio ... e minha maior dificuldade é ...')}>Chamar no WhatsApp</a>
              <a className={s.secundario} href="mailto:ricardobelo1973@gmail.com">Enviar e-mail</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.rodape}>
        <div className={s.caixa}>
          <p>Empresa em formação, ainda sem CNPJ.</p>
          <p>
            <Link href="/comunidade">Igreja e comunidade</Link> · <Link href="/projetos">Todos os projetos</Link> · <Link href="/inicio-2">Mais vitrines</Link> · <Link href="/central">Negócios Rurais</Link> · <Link href="/calcados/politicas">Políticas da loja de calçados</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}

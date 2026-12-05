import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/home.module.css';
import AtelieBanner from '../lib/AtelieBanner';
import OficinaHomeBanner from '../lib/OficinaHomeBanner';
import PraiaHomeBanner from '../lib/PraiaHomeBanner';
import LivrosBanner from '../lib/LivrosBanner';
import AssistentesBanner from '../lib/AssistentesBanner';
import CampanhaBanner from '../lib/CampanhaBanner';
import AtendenteBanner from '../lib/AtendenteBanner';
import ConstrucaoBanner from '../lib/ConstrucaoBanner';
import VitrineFaixa from '../lib/VitrineFaixa';
import AfiliadosBanner from '../lib/AfiliadosBanner';
import FestaBanner from '../lib/FestaBanner';
import SitesVitrine from '../lib/SitesVitrine';
import RadarBanner from '../lib/RadarBanner';
import EntregaBanner from '../lib/EntregaBanner';
import ParceirosPainel from '../lib/ParceirosPainel';
import RodapeSite from '../lib/RodapeSite';

/* ------------------------------------------------------------------
   INÍCIO 2: vitrine dos projetos. A Loja de Calçados Pronta tem página própria (/loja-de-calcados-pronta).
   A home anterior (portal com todos os ramos) continua intacta em /portal.
   Para trocar o contato, edite só este bloco.
------------------------------------------------------------------- */
const CONFIG = {
  nome: 'Igreja Eco',
  whatsapp: '5516991543663',
  email: 'ricardobelo1973@gmail.com',
};

// Os três projetos ativos, mostrados no menu do topo.
const PROJETOS = [
  { e: '🧩', t: 'Ateliê Sob Medida', d: 'Sites, agentes de WhatsApp e automações montados para você', href: '/atelie' },
  { e: '🛠️', t: 'Oficina Digital', d: 'Tarefas curtas pelo celular, com Pontos Oficina', href: '/oficina' },
  { e: '🏖️', t: 'Parceiros da Praia', d: 'Venda comida na praia em parceria, vagas limitadas', href: '/praia' },
  { e: '👟', t: 'Loja de Calçados Pronta', d: 'Sua loja online de calçados, entregue funcionando', href: '/loja-de-calcados-pronta' },
  { e: '💬', t: 'Atendente WhatsApp', d: 'Assistente com IA que atende, agenda e avisa você', href: '#atendente' },
  { e: '🧱', t: 'Monte o seu negócio', d: 'Descreva o negócio e receba o projeto, com Atendente opcional', href: '#construcao' },
  { e: '🏠', t: 'Entrega em Casa', d: 'Peça o que quiser, prove em casa e só pague se gostar', href: '/entrega-em-casa' },
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [mais, setMais] = useState(false);
  const fechar = () => { setMenu(false); setMais(false); };
  return (
    <div className={styles.pagina}>
      <Head>
        <title>{`Início 2 | ${CONFIG.nome}`}</title>
        <meta name="description" content="Projetos, ofertas e serviços da Igreja Eco em uma só página." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Início 2 | Igreja Eco" />
      </Head>

      <header className={styles.cabecalho}>
        <div className={styles.contido + ' ' + styles.barra}>
          <a href="#topo" className={styles.marca} onClick={fechar}>
            <span className={styles.selo}>IE</span>
            <span>{CONFIG.nome}</span>
          </a>
          <button className={styles.botaoMenu} aria-label="Abrir menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <span /><span /><span />
          </button>
          <nav className={`${styles.topoMenu} ${menu ? styles.topoMenuAberto : ''}`} aria-label="Projetos">
            {PROJETOS.slice(0, 5).map((p) => (
              <Link key={p.t} href={p.href} className={styles.projeto} onClick={fechar}>
                <span className={styles.projIcone} aria-hidden="true">{p.e}</span>
                <span className={styles.projTexto}><b>{p.t}</b><small>{p.d}</small></span>
              </Link>
            ))}
            <a href="#campanha" className={styles.projCampanha} onClick={fechar}>🎁 Campanha</a>
            <Link href="/catalogo" className={styles.projCampanha} onClick={fechar}>📚 Catálogo</Link>
            <Link href="/sites" className={styles.projCampanha} onClick={fechar}>🌐 Fábrica de Sites</Link>
            <div className={`${styles.maisBox} ${mais ? styles.maisAberto : ''}`}>
              <button type="button" className={styles.maisBtn} aria-expanded={mais} onClick={() => setMais(!mais)}>Mais ▾</button>
              <div className={styles.maisLista}>
                {PROJETOS.slice(5).map((p) => (
                  <Link key={p.t} href={p.href} className={styles.projeto} onClick={fechar}>
                    <span className={styles.projIcone} aria-hidden="true">{p.e}</span>
                    <span className={styles.projTexto}><b>{p.t}</b><small>{p.d}</small></span>
                  </Link>
                ))}
                <Link href="/seja-membro" className={styles.projeto} onClick={fechar}>
                  <span className={styles.projIcone} aria-hidden="true">🙏</span>
                  <span className={styles.projTexto}><b>Seja membro</b><small>Cadastro gratuito na igreja</small></span>
                </Link>
                <Link href="/construcao" className={styles.projeto} onClick={fechar}>
                  <span className={styles.projIcone} aria-hidden="true">🏗️</span>
                  <span className={styles.projTexto}><b>Pedido de Construção</b><small>Peça o projeto do seu negócio</small></span>
                </Link>
                <Link href="/livros" className={styles.projeto} onClick={fechar}>
                  <span className={styles.projIcone} aria-hidden="true">📘</span>
                  <span className={styles.projTexto}><b>Livros e manuais</b><small>Capítulo grátis e tarefas</small></span>
                </Link>
                <Link href="/radar" className={styles.projeto} onClick={fechar}>
                  <span className={styles.projIcone} aria-hidden="true">📍</span>
                  <span className={styles.projTexto}><b>Radar de Pontos</b><small>Pontos de venda e parceiros</small></span>
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main id="topo">
        <FestaBanner />
        <AtendenteBanner />
        <ConstrucaoBanner />
        <CampanhaBanner />
        <VitrineFaixa />
        <AtelieBanner />
        <div id="livros"><LivrosBanner /></div>
        <OficinaHomeBanner />
        <div id="praia"><PraiaHomeBanner /></div>
        <AfiliadosBanner />
        <SitesVitrine />
        <EntregaBanner />

        <RadarBanner />

        <AssistentesBanner />
        <ParceirosPainel />
      </main>

      <RodapeSite nome={CONFIG.nome} whatsapp={CONFIG.whatsapp} email={CONFIG.email} />
    </div>
  );
}

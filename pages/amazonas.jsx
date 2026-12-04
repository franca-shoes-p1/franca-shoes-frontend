import React, { useState } from 'react';
import Link from 'next/link';
import SiteLayout from '../lib/SiteLayout';
import s from '../styles/site.module.css';

/* Convite para quem mora no Amazonas. Nada é salvo no site: o formulário só monta a mensagem do WhatsApp. */
const FORMAS = ['Quero participar dos encontros on-line', 'Sou pastor ou líder de igreja', 'Sou produtor ou tenho área rural',
  'Faço parte de associação ou cooperativa', 'Sou técnico ou professor da área agrícola', 'Quero apenas conhecer'];
const campo = { display: 'block', width: '100%', maxWidth: 480, padding: '12px', margin: '6px 0 16px', font: 'inherit', fontSize: 16, color: '#17241c', background: '#fff', border: '1px solid #b9c4b3', borderRadius: 8, boxSizing: 'border-box' };

export default function Amazonas() {
  const [nome, setNome] = useState('');
  const [cidade, setCidade] = useState('');
  const [forma, setForma] = useState(FORMAS[0]);

  function enviar(e) {
    e.preventDefault();
    const t = `Olá! Vi o convite para o Amazonas.\nNome: ${nome.trim()}\nMunicípio: ${cidade.trim()}\nComo quero participar: ${forma}`;
    window.open(`https://wa.me/5516991543663?text=${encodeURIComponent(t)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <SiteLayout titulo="Você mora no Amazonas?" descricao="Convite para pessoas, igrejas e produtores do Amazonas conversarem sobre uma comunidade cristã ligada à produção de alimentos.">
      <section className={s.hero}>
        <div className={s.contido}>
          <span className={s.selinho}>Comunidade em formação</span>
          <h1>Você mora no Amazonas?</h1>
          <p>Estamos formando uma comunidade cristã ligada à produção de alimentos, planejada para o Amazonas. Procuramos pessoas, igrejas e produtores da região para conversar.</p>
          <div className={s.acoes}><a href="#conversar" className={s.botao}>Quero conversar</a></div>
        </div>
      </section>
      <section className={s.secao}>
        <div className={s.contido}>
          <h2>Como está o projeto hoje</h2>
          <div className={s.grade}>
            <article className={s.cartao}><h3>Base no Amazonas</h3><p>Igreja, comunidade, terra e alimentos. O município ainda não foi escolhido.</p></article>
            <article className={s.cartao}><h3>Apoio em Franca (SP)</h3><p>Cadastro, comunicação e contas. Ainda sem sede formal.</p></article>
            <article className={s.cartao}><h3>Sem cobrança</h3><p>Não pedimos dinheiro nesta fase e não prometemos terra, moradia, emprego ou lucro.</p></article>
          </div>
          <p>A igreja ainda não tem registro, CNPJ nem local físico.</p>
        </div>
      </section>
      <section id="conversar" className={`${s.secao} ${s.clara}`}>
        <div className={s.contido}>
          <h2>Vamos conversar</h2>
          <form onSubmit={enviar}>
            <label>Seu nome<input style={campo} required maxLength={80} value={nome} onChange={(e) => setNome(e.target.value)} /></label>
            <label>Município onde mora<input style={campo} required maxLength={80} value={cidade} onChange={(e) => setCidade(e.target.value)} /></label>
            <label>Como quer participar<select style={campo} value={forma} onChange={(e) => setForma(e.target.value)}>{FORMAS.map((f) => <option key={f}>{f}</option>)}</select></label>
            <button type="submit" style={{ border: 0, cursor: 'pointer', fontSize: 16, fontWeight: 800, padding: '14px 24px', borderRadius: 999, background: 'linear-gradient(135deg, #0f7fd0, #1e5bef)', color: '#fff' }}>Abrir no WhatsApp</button>
          </form>
          <p>O site não guarda esses dados. Eles vão na mensagem, que você revisa antes de enviar pelo WhatsApp, e serão usados só para esta conversa.</p>
          <p><Link href="/">← Voltar à página inicial</Link></p>
        </div>
      </section>
    </SiteLayout>
  );
}

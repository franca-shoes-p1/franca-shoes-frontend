import React, { useState } from 'react';
import Link from 'next/link';
import SiteLayout from '../lib/SiteLayout';
import s from '../styles/site.module.css';

/* Convite para quem mora no Amazonas. Nada é salvo no site: o formulário só monta a mensagem do WhatsApp. */
const FORMAS = ['Quero participar dos encontros on-line', 'Sou pastor ou líder de igreja', 'Sou produtor ou tenho área rural',
  'Faço parte de associação ou cooperativa', 'Sou técnico ou professor da área agrícola', 'Quero apenas conhecer'];
const CARTA = [
  'Participo por fé e vontade própria, para conhecer e conversar.',
  'Não assumo tarefa obrigatória, horário nem trabalho.',
  'Não pago nada e não recebo promessa de terra, moradia, emprego ou lucro.',
  'Posso sair quando quiser.',
  'Autorizo guardar meu nome, município e contato só para a comunidade, e posso pedir a exclusão.',
];
const campo = { display: 'block', width: '100%', maxWidth: 480, padding: '12px', margin: '6px 0 16px', font: 'inherit', fontSize: 16, color: '#17241c', background: '#fff', border: '1px solid #b9c4b3', borderRadius: 8, boxSizing: 'border-box' };

export default function Amazonas() {
  const [nome, setNome] = useState('');
  const [cidade, setCidade] = useState('');
  const [forma, setForma] = useState(FORMAS[0]);
  const [aceito, setAceito] = useState(false);

  function enviar(e) {
    e.preventDefault();
    if (!aceito) return;
    const t = `Olá! Vi o convite para o Amazonas.\nNome: ${nome.trim()}\nMunicípio: ${cidade.trim()}\nComo quero participar: ${forma}\nLi e concordo com a Carta de participação comunitária.`;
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
            <h3>Carta de participação comunitária</h3>
            <ol style={{ maxWidth: 560, lineHeight: 1.6, paddingLeft: 22 }}>{CARTA.map((c) => <li key={c}>{c}</li>)}</ol>
            <label style={{ display: 'flex', gap: 10, alignItems: 'center', margin: '12px 0 18px', fontWeight: 700 }}>
              <input type="checkbox" required checked={aceito} onChange={(e) => setAceito(e.target.checked)} style={{ width: 22, height: 22, flex: '0 0 auto' }} />Li e concordo
            </label>
            <button type="submit" style={{ border: 0, cursor: 'pointer', fontSize: 16, fontWeight: 800, padding: '14px 24px', borderRadius: 999, background: 'linear-gradient(135deg, #0f7fd0, #1e5bef)', color: '#fff' }}>Abrir no WhatsApp</button>
          </form>
          <p>O site não guarda esses dados. Eles vão na mensagem, que você revisa antes de enviar pelo WhatsApp, e serão usados só para esta conversa.</p>
          <p><Link href="/">← Voltar à página inicial</Link></p>
        </div>
      </section>
    </SiteLayout>
  );
}

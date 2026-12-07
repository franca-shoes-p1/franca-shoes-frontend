import React, { useState } from 'react';
import Link from 'next/link';
import SiteLayout from '../lib/SiteLayout';
import s from '../styles/site.module.css';
import c from '../styles/cursoRural.module.css';
import { NOVIDADES, NIVEIS, MODULOS, PERGUNTAS, responder, TITULO } from '../lib/cursoRural';

const zap = (t) => `https://wa.me/5516991543663?text=${encodeURIComponent(t)}`;
const DIVULGAR = `https://wa.me/?text=${encodeURIComponent('Conheça o curso de negócio rural da Igreja Eco: https://www.igreja.eco.br/curso-negocio-rural')}`;

/* Respostas prontas: não usa IA paga e não envia o que a pessoa escreve. */
function Assistente() {
  const [msg, setMsg] = useState(null);
  const [texto, setTexto] = useState('');
  const enviar = (e) => {
    e.preventDefault();
    const q = texto.trim();
    if (!q) return;
    setMsg({ q, p: responder(q) });
    setTexto('');
  };
  return (
    <div className={c.assistente}>
      <b>🤖 Assistente do curso</b> <small>(respostas prontas, sem enviar seus dados)</small>
      <div className={c.perguntas}>
        {PERGUNTAS.map((p) => <button key={p.id} type="button" onClick={() => setMsg({ q: p.q, p })}>{p.q}</button>)}
      </div>
      <div className={c.resposta} aria-live="polite">
        {!msg && 'Toque numa pergunta ou escreva a sua.'}
        {msg && (<><b>{msg.q}</b><br />{msg.p ? msg.p.r : <>Não tenho essa resposta pronta. <a href={zap('Olá! Tenho uma dúvida sobre o curso de negócio rural: ' + msg.q)} target="_blank" rel="noopener noreferrer">Perguntar no WhatsApp →</a></>}</>)}
      </div>
      <form className={c.campo} onSubmit={enviar}>
        <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escreva a sua dúvida…" aria-label="Escreva a sua dúvida" maxLength={140} />
        <button type="submit">Perguntar</button>
      </form>
    </div>
  );
}

function Interesse() {
  const [d, setD] = useState({ nome: '', cidade: '', nivel: NIVEIS[0][0] });
  const muda = (k) => (e) => setD({ ...d, [k]: e.target.value });
  const enviar = (e) => {
    e.preventDefault();
    window.open(zap(`Olá! Quero entrar na lista de interesse do curso de negócio rural.\nNome: ${d.nome.trim()}\nMunicípio/UF: ${d.cidade.trim()}\nNível: ${d.nivel}`), '_blank', 'noopener,noreferrer');
  };
  return (
    <form className={c.form} onSubmit={enviar}>
      <label>Nome<input required value={d.nome} onChange={muda('nome')} maxLength={80} /></label>
      <label>Município e estado<input required value={d.cidade} onChange={muda('cidade')} maxLength={80} /></label>
      <label>Nível de interesse<select value={d.nivel} onChange={muda('nivel')}>{NIVEIS.map(([n]) => <option key={n}>{n}</option>)}</select></label>
      <button type="submit" className={c.enviar}>Enviar pelo WhatsApp</button>
      <p>O formulário abre o seu WhatsApp com a mensagem pronta. O site não guarda esses dados.</p>
    </form>
  );
}

export default function CursoNegocioRural() {
  return (
    <SiteLayout titulo="Curso de Negócio Rural" descricao="Curso on-line, do básico ao avançado, sobre produção de alimentos e criação de animais como negócio. Em pré-lançamento.">
      <section className={s.hero}>
        <div className={s.contido}>
          <span className={s.selinho}>Pré-lançamento · lista de interesse</span>
          <h1>{TITULO}</h1>
          <p>Do planejamento à implantação: terra, casa e construções, produção, criação para abate, venda legal, logística, investimento e operação.</p>
          <div className={s.acoes}>
            <a href="#interesse" className={s.botao}>Quero entrar na lista</a>
            <a href="#assistente" className={s.contorno}>Tirar dúvidas</a>
          </div>
        </div>
      </section>
      <section className={s.secao}>
        <div className={s.contido}>
          <h2>Para quem é</h2>
          <p>Para iniciantes, famílias, grupos de igreja e pequenos produtores que querem transformar o campo em trabalho e alimento. A proposta é de 80 horas em 16 semanas, com aulas on-line e prática em campo.</p>
          <div className={s.grade}>{NIVEIS.map(([n, t]) => <article key={n} className={s.cartao}><h3>{n}</h3><p>{t}</p></article>)}</div>
        </div>
      </section>
      <section className={`${s.secao} ${s.clara}`}>
        <div className={s.contido}>
          <h2>Vitrine dos módulos</h2>
          <div className={s.grade}>
            {MODULOS.map(([e, n, t]) => <article key={n} className={s.cartao}><span className={s.emoji} aria-hidden="true">{e}</span><h3>{n}</h3><p>{t}</p></article>)}
          </div>
          <p>O curso inclui uma planilha de custos para o aluno trocar os valores pelos da sua região.</p>
        </div>
      </section>
      <section id="assistente" className={s.secao}>
        <div className={s.contido}><h2>Dúvidas</h2><Assistente /></div>
      </section>
      <section id="interesse" className={`${s.secao} ${s.clara}`}>
        <div className={s.contido}><h2>Lista de interesse</h2><Interesse /></div>
      </section>
      <section className={s.secao}>
        <div className={s.contido}>
          <h2>Atualizações</h2>
          {NOVIDADES.map(([data, t]) => <p key={data + t}><b>{data}:</b> {t}</p>)}
          <p>O material ainda não passou por revisão de um técnico agrícola ou veterinário. Não há promessa de lucro. A igreja está em formação, sem registro e sem CNPJ.</p>
          <p><a href={DIVULGAR} target="_blank" rel="noopener noreferrer">Compartilhar no WhatsApp →</a> · <Link href="/">Voltar à página inicial</Link></p>
        </div>
      </section>
    </SiteLayout>
  );
}

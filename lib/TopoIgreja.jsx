import React, { useState } from 'react';
import s from '../styles/topoIgreja.module.css';

/* Topo da home: texto à esquerda; à direita, cena rural ilustrada e assistente virtual.
   O assistente usa respostas prontas (sem IA paga) e não envia o que a pessoa escreve.
   Para incluir uma pergunta, acrescente um item em PERGUNTAS. */
const ZAP = 'https://wa.me/5516991543663?text=' + encodeURIComponent('Olá! Vi o site da igreja e tenho uma dúvida.');

const PERGUNTAS = [
  { id: 'sementeira', q: 'O que é a Sementeira?', chaves: ['sementeira', 'encontro', 'plant', 'horta', 'curso'],
    r: 'São 4 encontros on-line gratuitos, com uma conversa sobre fé e uma prática simples em vaso ou canteiro. As datas ainda serão combinadas.', href: '/sementeira', link: 'Ver a Sementeira' },
  { id: 'membro', q: 'Como ser membro?', chaves: ['membro', 'participar', 'cadastr', 'entrar'],
    r: 'O cadastro é gratuito e feito pelo celular. Uma pessoa responde pelo WhatsApp.', href: '/seja-membro', link: 'Fazer cadastro' },
  { id: 'custo', q: 'Preciso pagar?', chaves: ['pag', 'custo', 'custa', 'dízimo', 'dizimo', 'oferta', 'preço', 'grátis', 'gratis'],
    r: 'Ser membro e participar da Sementeira é gratuito. A igreja não pede dízimo nem oferta para ser membro.' },
  { id: 'local', q: 'Onde fica a igreja?', chaves: ['onde', 'endereço', 'endereco', 'local', 'fica', 'cidade', 'amazon', 'município', 'municipio'],
    r: 'A comunidade está sendo planejada para o Amazonas. O município ainda não foi escolhido e não temos local físico. Começamos pela internet.', href: '/amazonas', link: 'Moro no Amazonas' },
  { id: 'escola', q: 'Quero aprender a cultivar', chaves: ['aprend', 'cultiv', 'escola', 'agro', 'estud'],
    r: 'Conheça a Escola de Agropecuária Ecológica.', href: '/escola', link: 'Ir para a Escola' },
];

function responder(texto) {
  const t = texto.toLowerCase();
  // dúvidas de dinheiro vêm primeiro: "preciso pagar o curso?" fala de custo
  const ordem = [...PERGUNTAS].sort((a, b) => (b.id === 'custo') - (a.id === 'custo'));
  return ordem.find((p) => p.chaves.some((c) => t.includes(c)));
}

function Cena() {
  return (
    <svg className={s.cena} viewBox="0 0 520 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ti-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b2f66" /><stop offset="1" stopColor="#4aa3e8" /></linearGradient>
      </defs>
      <rect width="520" height="220" fill="url(#ti-ceu)" />
      <circle className={s.sol} cx="410" cy="66" r="30" fill="#ffd86b" />
      <path d="M0 140 C110 96 210 150 320 122 S460 100 520 124 V220 H0z" fill="#2f7d55" />
      <g>
        <path d="M96 128 L132 100 L168 128z" fill="#163f8f" />
        <rect x="102" y="128" width="60" height="38" fill="#eaf3ff" />
        <rect x="124" y="142" width="16" height="24" rx="8" fill="#1c4fa3" />
        <rect x="130" y="78" width="4" height="22" fill="#ffd86b" /><rect x="123" y="84" width="18" height="4" fill="#ffd86b" />
      </g>
      <path d="M0 176 C130 150 280 188 520 158 V220 H0z" fill="#1f5c3d" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i} transform={`translate(${210 + i * 42} ${196 - (i % 2) * 8})`}>
          <g className={s.broto} style={{ animationDelay: `${i * 0.35}s` }}>
            <path d="M0 8V-12" stroke="#bff0a8" strokeWidth="3" strokeLinecap="round" />
            <path d="M0 -8C-14 -8 -16 -20 -15 -22C-4 -22 0 -16 0 -8z" fill="#8fdc6f" />
            <path d="M0 -12C13 -12 16 -24 15 -26C4 -26 0 -20 0 -12z" fill="#bff0a8" />
          </g>
        </g>
      ))}
    </svg>
  );
}

function Assistente() {
  const [msg, setMsg] = useState(null);
  const [texto, setTexto] = useState('');
  const enviar = (ev) => {
    ev.preventDefault();
    const q = texto.trim();
    if (!q) return;
    setMsg({ q, p: responder(q) });
    setTexto('');
  };
  return (
    <div className={s.cartao}>
      <div className={s.cartaoTopo}>
        <span className={s.avatar} aria-hidden="true">🤖</span>
        <div><b>Assistente da Comunidade</b><small>Respostas prontas, sem enviar seus dados</small></div>
      </div>
      <div className={s.perguntas} role="group" aria-label="Perguntas frequentes">
        {PERGUNTAS.map((p) => <button key={p.id} type="button" onClick={() => setMsg({ q: p.q, p })}>{p.q}</button>)}
      </div>
      <div className={s.conversa} aria-live="polite">
        {!msg && <p className={s.resposta}>Olá! Toque numa pergunta ou escreva a sua.</p>}
        {msg && (
          <>
            <p className={s.pergunta}>{msg.q}</p>
            <p className={s.resposta}>
              {msg.p ? msg.p.r : 'Não tenho essa resposta pronta. Fale com a gente pelo WhatsApp.'}{' '}
              {msg.p && msg.p.href && <a href={msg.p.href}>{msg.p.link} →</a>}
              {!msg.p && <a href={ZAP} target="_blank" rel="noopener noreferrer">Abrir WhatsApp →</a>}
            </p>
          </>
        )}
      </div>
      <form className={s.form} onSubmit={enviar}>
        <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escreva a sua dúvida…" aria-label="Escreva a sua dúvida" maxLength={140} />
        <button type="submit">Perguntar</button>
      </form>
    </div>
  );
}

export default function TopoIgreja() {
  return (
    <section className={s.topo}>
      <div className={s.dentro}>
        <div>
          <span className={s.selo}>Comunidade em formação · Amazonas</span>
          <h1 className={s.titulo}>Igreja Evangelho dos Pobres dos Alimentos Sagrados</h1>
          <p className={s.texto}>Comunhão cristã, aprendizado e trabalho em conjunto para construir, passo a passo, uma comunidade com alimentação e alojamento na zona rural do Amazonas.</p>
          <div className={s.acoes}>
            <a href="#contato" className={s.principal}>Quero participar</a>
            <a href="/amazonas" className={s.contorno}>Moro no Amazonas</a>
            <a href="/sementeira" className={s.contorno}>Encontros gratuitos on-line</a>
          </div>
        </div>
        <div className={s.palco}>
          <div className={s.moldura}><Cena /></div>
          <Assistente />
          <span className={`${s.chip} ${s.c1}`} aria-hidden="true">🌱 Fé e plantio</span>
          <span className={`${s.chip} ${s.c2}`} aria-hidden="true">📖 Estudo da Palavra</span>
        </div>
      </div>
    </section>
  );
}

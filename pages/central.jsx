import React, { useState } from 'react';
import Link from 'next/link';
import SiteLayout from '../lib/SiteLayout';
import CursoRuralBanner from '../lib/CursoRuralBanner';
import s from '../styles/site.module.css';

/* Central de Negócios Rurais, fase de cadastro. Nada é salvo no site: o formulário só monta a mensagem do WhatsApp. */
const AREAS = [
  ['Alimentos e produção', 'Frutas, hortaliças, farinhas, mel, chás e outros produtos da roça.'],
  ['Animais e criação', 'Aves, peixes, ovinos e insumos para criação.'],
  ['Sementes, mudas e insumos', 'Viveiros, adubos orgânicos e materiais de plantio.'],
  ['Máquinas e ferramentas', 'Venda, troca, aluguel e conserto.'],
  ['Terras e construção', 'Arrendamento, parceria, obras rurais, água e energia.'],
  ['Serviços no campo', 'Transporte, assistência técnica e serviços em geral.'],
  ['Produtos e serviços digitais', 'Divulgação, sites, cursos, guias e atendimento on-line.'],
  ['Outros assuntos', 'Não achou sua área? Conte o que precisa.'],
];
const PEDIDOS = ['Quero cadastrar meu empreendimento', 'Quero oferecer um produto', 'Quero oferecer um serviço', 'Estou procurando um produto ou serviço', 'Tenho uma dúvida'];
const campo = { display: 'block', width: '100%', maxWidth: 480, padding: '12px', margin: '6px 0 16px', font: 'inherit', fontSize: 16, color: '#17241c', background: '#fff', border: '1px solid #b9c4b3', borderRadius: 8, boxSizing: 'border-box' };

export default function Central() {
  const [d, setD] = useState({ nome: '', negocio: '', cidade: '', pedido: PEDIDOS[0], area: AREAS[0][0], tipo: 'Físico', descricao: '' });
  const [aceito, setAceito] = useState(false);
  const muda = (k) => (e) => setD({ ...d, [k]: e.target.value });

  function enviar(e) {
    e.preventDefault();
    if (!aceito) return;
    const t = `Olá! Cadastro na Central de Negócios Rurais.\nNome: ${d.nome.trim()}\nEmpreendimento: ${d.negocio.trim() || 'não informado'}\nMunicípio/UF: ${d.cidade.trim()}\nPedido: ${d.pedido}\nÁrea: ${d.area}\nTipo: ${d.tipo}\nDescrição: ${d.descricao.trim()}\nLi e concordo com as regras do balcão.`;
    window.open(`https://wa.me/5516991543663?text=${encodeURIComponent(t)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <SiteLayout titulo="Central de Negócios Rurais" descricao="Balcão on-line para cadastrar empreendimentos rurais e pedir ou oferecer produtos e serviços físicos e digitais.">
      <section className={s.hero}>
        <div className={s.contido}>
          <span className={s.selinho}>Fase de cadastro · gratuito</span>
          <h1>Central de Negócios Rurais</h1>
          <p>Um balcão on-line para quem produz, vende, presta serviço ou procura algo ligado ao campo. Produtos e serviços físicos e digitais.</p>
          <div className={s.acoes}><a href="#cadastro" className={s.botao}>Cadastrar no balcão</a></div>
        </div>
      </section>
      <section className={s.secao}>
        <div className={s.contido}>
          <h2>Áreas do balcão</h2>
          <div className={s.grade}>{AREAS.map(([n, t]) => <article key={n} className={s.cartao}><h3>{n}</h3><p>{t}</p></article>)}</div>
        </div>
      </section>
      <section className={s.secao}>
        <div className={s.contido}>
          <h2>Como funciona</h2>
          <ol style={{ maxWidth: 620, lineHeight: 1.7, paddingLeft: 22 }}>
            <li>Você preenche o cadastro e envia pelo WhatsApp.</li>
            <li>Respondemos para entender o pedido.</li>
            <li>Quando houver alguém que combine, apresentamos o contato somente com a autorização dos dois lados.</li>
          </ol>
        </div>
      </section>
      <section id="cadastro" className={`${s.secao} ${s.clara}`}>
        <div className={s.contido}>
          <h2>Cadastro no balcão</h2>
          <form onSubmit={enviar}>
            <label>Seu nome<input style={campo} required maxLength={80} value={d.nome} onChange={muda('nome')} /></label>
            <label>Nome do empreendimento (se tiver)<input style={campo} maxLength={80} value={d.negocio} onChange={muda('negocio')} /></label>
            <label>Município e estado<input style={campo} required maxLength={80} value={d.cidade} onChange={muda('cidade')} /></label>
            <label>O que você precisa<select style={campo} value={d.pedido} onChange={muda('pedido')}>{PEDIDOS.map((p) => <option key={p}>{p}</option>)}</select></label>
            <label>Área<select style={campo} value={d.area} onChange={muda('area')}>{AREAS.map(([n]) => <option key={n}>{n}</option>)}</select></label>
            <label>Tipo<select style={campo} value={d.tipo} onChange={muda('tipo')}><option>Físico</option><option>Digital</option><option>Físico e digital</option></select></label>
            <label>Descreva em poucas palavras<textarea style={campo} required rows={4} maxLength={500} value={d.descricao} onChange={muda('descricao')} /></label>
            <h3>Regras do balcão</h3>
            <ul style={{ maxWidth: 620, lineHeight: 1.6, paddingLeft: 22 }}>
              <li>O cadastro é gratuito. A Central não recebe pagamentos nem garante venda, compra ou parceria.</li>
              <li>Cada pessoa responde pelo que oferece, pelos documentos e licenças e pelo que combinar.</li>
              <li>Não entram produtos proibidos, armas, animais silvestres, agrotóxicos ou remédios. Alimentos, animais e sementes precisam cumprir as exigências dos órgãos responsáveis.</li>
              <li>Autorizo guardar estes dados para o atendimento do balcão e posso pedir a exclusão.</li>
            </ul>
            <label style={{ display: 'flex', gap: 10, alignItems: 'center', margin: '12px 0 18px', fontWeight: 700 }}>
              <input type="checkbox" required checked={aceito} onChange={(e) => setAceito(e.target.checked)} style={{ width: 22, height: 22, flex: '0 0 auto' }} />Li e concordo
            </label>
            <button type="submit" style={{ border: 0, cursor: 'pointer', fontSize: 16, fontWeight: 800, padding: '14px 24px', borderRadius: 999, background: 'linear-gradient(135deg, #0f7fd0, #1e5bef)', color: '#fff' }}>Abrir no WhatsApp</button>
          </form>
          <p>O site não guarda esses dados. Eles vão na mensagem, que você revisa antes de enviar.</p>
          <p><Link href="/">← Voltar à página inicial</Link></p>
        </div>
      </section>
      <CursoRuralBanner />
    </SiteLayout>
  );
}

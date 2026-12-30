// Página pública de inscrição: igreja.eco.br/associacao
import { useState } from 'react';
import SiteLayout, { EMAIL } from '../lib/SiteLayout';
import s from '../styles/site.module.css';
import { ESTADOS, AREAS, INTERNET } from '../lib/associacao';

const campo = { width: '100%', boxSizing: 'border-box', padding: 12, borderRadius: 10, border: '1px solid #c3d3ee', font: 'inherit', background: '#fff', color: '#0f1b33' };
const rotulo = { display: 'block', fontWeight: 700, margin: '14px 0 4px' };
const marca = { display: 'flex', gap: 10, alignItems: 'flex-start', margin: '10px 0' };
const vazio = { nome: '', whatsapp: '', estado: '', municipio: '', localidade: '', areas: [], internet: '', mensagem: '', como_soube: '', maior: false, aceite: false, site: '' };

export default function Associacao() {
  const [f, setF] = useState(vazio);
  const [estado, setEstado] = useState({ envio: false, ok: false, erro: '' });
  const m = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const area = (a) => () => setF({ ...f, areas: f.areas.includes(a) ? f.areas.filter((x) => x !== a) : [...f.areas, a] });

  async function enviar(ev) {
    ev.preventDefault();
    setEstado({ envio: true, ok: false, erro: '' });
    try {
      const r = await fetch('/api/associacao/inscrever', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.erro || 'Não foi possível enviar.');
      setEstado({ envio: false, ok: true, erro: '' });
    } catch (e) {
      setEstado({ envio: false, ok: false, erro: e.message });
    }
  }

  return (
    <SiteLayout titulo="Associação no Norte" descricao="Inscrição para moradores do Norte que querem conhecer e participar da associação cristã da Igreja Eco.">
      <section className={s.hero}>
        <div className={s.contido}>
          <span className={s.selinho}>Acre · Amazonas · Amapá · Pará · Rondônia · Roraima · Tocantins</span>
          <h1>Você mora no Norte? Venha conhecer a associação.</h1>
          <p>Estamos formando uma comunidade cristã para viver, plantar e trabalhar na floresta com respeito. O projeto está no começo: ainda não há terra comprada nem moradia.</p>
        </div>
      </section>
      <section className={s.secao}>
        <div className={s.contido} style={{ maxWidth: 640 }}>
          <div className={s.vazio}>
            <b>Antes de se inscrever</b>
            <p>A inscrição é gratuita. Não pedimos dinheiro, documentos nem bens. Não é oferta de emprego e não promete terra ou casa. Você pode sair quando quiser.</p>
          </div>
          {estado.ok ? (
            <div className={s.vazio} role="status"><b>Inscrição recebida.</b><p>Vamos chamar você no WhatsApp para uma primeira conversa.</p></div>
          ) : (
            <form onSubmit={enviar}>
              <label style={rotulo}>Nome<input style={campo} value={f.nome} onChange={m('nome')} required maxLength={80} /></label>
              <label style={rotulo}>WhatsApp com DDD<input style={campo} value={f.whatsapp} onChange={m('whatsapp')} required inputMode="tel" maxLength={20} /></label>
              <label style={rotulo}>Estado<select style={campo} value={f.estado} onChange={m('estado')} required>
                <option value="">Escolha</option>{ESTADOS.map(([uf, n]) => <option key={uf} value={uf}>{n}</option>)}
              </select></label>
              <label style={rotulo}>Município<input style={campo} value={f.municipio} onChange={m('municipio')} required maxLength={80} /></label>
              <label style={rotulo}>Comunidade, ramal ou rio (se quiser)<input style={campo} value={f.localidade} onChange={m('localidade')} maxLength={120} /></label>
              <p style={rotulo}>Em que você gostaria de ajudar?</p>
              {AREAS.map((a) => <label key={a} style={marca}><input type="checkbox" checked={f.areas.includes(a)} onChange={area(a)} />{a}</label>)}
              <label style={rotulo}>Você tem internet<select style={campo} value={f.internet} onChange={m('internet')}>
                <option value="">Escolha</option>{INTERNET.map((i) => <option key={i}>{i}</option>)}
              </select></label>
              <label style={rotulo}>Como soube do projeto<input style={campo} value={f.como_soube} onChange={m('como_soube')} maxLength={80} /></label>
              <label style={rotulo}>Conte um pouco sobre você<textarea style={{ ...campo, minHeight: 100 }} value={f.mensagem} onChange={m('mensagem')} maxLength={600} /></label>
              <input value={f.site} onChange={m('site')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999 }} />
              <label style={marca}><input type="checkbox" checked={f.maior} onChange={m('maior')} required />Tenho 18 anos ou mais.</label>
              <label style={marca}><input type="checkbox" checked={f.aceite} onChange={m('aceite')} required />Autorizo a Igreja Eco a usar estes dados, inclusive o meu interesse em participar de uma comunidade cristã, só para falar comigo sobre a associação.</label>
              <p style={{ fontSize: 14 }}>Para ver, corrigir ou apagar os seus dados, escreva para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
              {estado.erro && <p role="alert" style={{ color: '#b91c1c', fontWeight: 700 }}>{estado.erro}</p>}
              <button type="submit" disabled={estado.envio} style={{ ...campo, background: '#1e6bff', color: '#fff', fontWeight: 800, cursor: 'pointer' }}>{estado.envio ? 'Enviando…' : 'Quero conhecer'}</button>
            </form>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

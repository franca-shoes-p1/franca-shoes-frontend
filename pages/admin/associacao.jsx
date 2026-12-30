// Painel do dono: inscrições da associação, por etapa.
import { useCallback, useEffect, useState } from 'react';
import Head from 'next/head';
import { api, ADMIN_CSS } from '../../lib/adminClient';
import AdminNav from '../../lib/AdminNav';
import { ETAPAS, ESTADOS } from '../../lib/associacao';

export default function AdminAssociacao() {
  const [lista, setLista] = useState(null);
  const [login, setLogin] = useState(false);
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [etapa, setEtapa] = useState('');
  const [uf, setUf] = useState('');

  const carregar = useCallback(async () => {
    try { setLista((await api('/api/admin/associacao')).lista); setLogin(false); setErro(''); }
    catch (e) { if (e.status === 401) setLogin(true); else setErro(e.message); }
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  const agir = async (body) => {
    try { setLista((await api('/api/admin/associacao', { method: 'POST', body })).lista); setErro(''); }
    catch (e) { setErro(e.message); }
  };
  const entrar = async (ev) => {
    ev.preventDefault();
    try { await api('/api/admin/login', { method: 'POST', body: { senha } }); setSenha(''); await carregar(); }
    catch (e) { setErro(e.message); }
  };
  const visiveis = (lista || []).filter((p) => (!etapa || p.etapa === etapa) && (!uf || p.estado === uf));

  return (
    <div className="ea">
      <Head><title>Associação · Painel</title><meta name="robots" content="noindex" /></Head>
      <style dangerouslySetInnerHTML={{ __html: ADMIN_CSS }} />
      <div className="ea-in">
        <AdminNav />
        <h1>🌳 Associação</h1>
        {erro && <p className="ea-msg er">{erro}</p>}
        {login && (
          <form onSubmit={entrar} className="ea-card ea-row">
            <input type="password" placeholder="Senha do painel" value={senha} onChange={(e) => setSenha(e.target.value)} />
            <button className="ea-btn">Entrar</button>
          </form>
        )}
        {lista && !login && (
          <>
            <div className="ea-card ea-grid">
              <select value={etapa} onChange={(e) => setEtapa(e.target.value)}>
                <option value="">Todas as etapas ({lista.length})</option>
                {ETAPAS.map(([v, n]) => <option key={v} value={v}>{n} ({lista.filter((p) => p.etapa === v).length})</option>)}
              </select>
              <select value={uf} onChange={(e) => setUf(e.target.value)}>
                <option value="">Todos os estados</option>
                {ESTADOS.map(([v, n]) => <option key={v} value={v}>{n}</option>)}
              </select>
            </div>
            {visiveis.map((p) => (
              <div key={p.id} className="ea-card">
                <h2>{p.nome}</h2>
                <p className="ea-mu">{p.municipio}/{p.estado} {p.localidade && `· ${p.localidade}`} · internet: {p.internet || 'não informou'} · {new Date(p.criado_em).toLocaleDateString('pt-BR')}</p>
                <p>{(p.areas || []).join(', ')}</p>
                {p.mensagem && <p>{p.mensagem}</p>}
                <div className="ea-row">
                  <a className="ea-btn" target="_blank" rel="noreferrer" href={`https://wa.me/${p.whatsapp}?text=${encodeURIComponent(`Olá, ${p.nome.split(' ')[0]}! Aqui é da Igreja Eco. Recebemos a sua inscrição na associação. Podemos conversar?`)}`}>WhatsApp</a>
                  <select style={{ width: 'auto' }} value={p.etapa} onChange={(e) => agir({ acao: 'etapa', id: p.id, etapa: e.target.value })}>
                    {ETAPAS.map(([v, n]) => <option key={v} value={v}>{n}</option>)}
                  </select>
                  <button type="button" className="ea-btn ea-btn2 ea-btn-er" onClick={() => window.confirm('Apagar esta inscrição para sempre?') && agir({ acao: 'apagar', id: p.id })}>Apagar</button>
                </div>
                <textarea placeholder="Anotações (salva ao sair do campo)" defaultValue={p.anotacoes || ''} onBlur={(e) => e.target.value !== (p.anotacoes || '') && agir({ acao: 'anotar', id: p.id, anotacoes: e.target.value })} />
              </div>
            ))}
            {!visiveis.length && <p className="ea-msg">Nenhuma inscrição aqui ainda.</p>}
          </>
        )}
      </div>
    </div>
  );
}

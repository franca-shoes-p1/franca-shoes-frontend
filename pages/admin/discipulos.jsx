// Painel do dono para a área de discípulos: aprovar pedidos, dar cargos, publicar avisos e moderar o mural.
import { useEffect, useState, useCallback } from 'react';
import Head from 'next/head';
import { api, ADMIN_CSS } from '../../lib/adminClient';
import AdminNav from '../../lib/AdminNav';

const PAPEL = { inscrito: 'Inscrito', discipulo: 'Discípulo', assistente: 'Assistente', admin: 'Fundador' };
const CSS = `
.dc-f{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}
.dc-f button{border:1px solid var(--bd);background:var(--cd);color:var(--tx);border-radius:999px;padding:7px 14px;font:inherit;font-weight:600;cursor:pointer}
.dc-f button.on{background:var(--ac);color:#fff;border-color:var(--ac)}
.dc-c{background:var(--cd);border:1px solid var(--bd);border-radius:14px;padding:14px;margin-bottom:10px}
.dc-c.pede{border-left:5px solid var(--am)}
.dc-t{font-weight:800}.dc-s{font-size:13px;color:var(--mu)}
.dc-a{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px}
.dc-a select{width:auto}
`;
const data = (s) => (s ? new Date(s).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : '');

export default function AdminDiscipulos() {
  const [fase, setFase] = useState('carregando');
  const [d, setD] = useState(null);
  const [filtro, setFiltro] = useState('pedidos');
  const [senha, setSenha] = useState('');
  const [msg, setMsg] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [aviso, setAviso] = useState({ titulo: '', texto: '', so_discipulos: false, fixado: false });
  const [provisoria, setProvisoria] = useState(null);

  const carregar = useCallback(async () => {
    try { setD(await api('/api/admin/discipulos')); setFase('pronto'); }
    catch (e) { if (e.status === 401) setFase('login'); else { setMsg({ tipo: 'er', texto: e.message }); setFase('pronto'); } }
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  async function agir(corpo, depois) {
    setOcupado(true); setMsg(null);
    try {
      const r = await api('/api/admin/discipulos', { method: 'POST', body: corpo });
      setProvisoria(r.senhaProvisoria || null);
      setD(r);
      if (depois) depois();
    } catch (e) { setMsg({ tipo: 'er', texto: e.message }); }
    finally { setOcupado(false); }
  }
  const entrar = async (ev) => { ev.preventDefault(); setOcupado(true); try { await api('/api/admin/login', { method: 'POST', body: { senha } }); setSenha(''); await carregar(); } catch (e) { setMsg({ tipo: 'er', texto: e.message }); } setOcupado(false); };

  const pronto = fase === 'pronto' && d && !d.semSql;
  const todos = pronto ? d.perfis : [];
  const filtros = [
    ['pedidos', `Pedidos (${todos.filter((p) => p.papel === 'inscrito' && p.quer_ser_discipulo).length})`, (p) => p.papel === 'inscrito' && p.quer_ser_discipulo],
    ['inscrito', `Inscritos (${todos.filter((p) => p.papel === 'inscrito').length})`, (p) => p.papel === 'inscrito'],
    ['discipulo', `Discípulos e assistentes (${todos.filter((p) => ['discipulo', 'assistente'].includes(p.papel)).length})`, (p) => ['discipulo', 'assistente'].includes(p.papel)],
    ['todos', `Todos (${todos.length})`, () => true],
  ];
  const lista = todos.filter((filtros.find((f) => f[0] === filtro) || filtros[3])[2]);

  return (
    <div className="ea">
      <Head><title>Discípulos · Painel</title><meta name="robots" content="noindex" /></Head>
      <style>{ADMIN_CSS}{CSS}</style>
      <div className="ea-in">
        <AdminNav />
        <h1>Discípulos da igreja</h1>
        <div className="ea-mu">Quem criou conta em igreja.eco.br. Aprove pedidos, dê cargos, publique avisos e cuide do mural.</div>
        {msg && <div className={`ea-msg ${msg.tipo}`}>{msg.texto}</div>}
        {fase === 'carregando' && <div className="ea-card">Carregando…</div>}
        {fase === 'login' && (
          <form className="ea-card" onSubmit={entrar}>
            <h2>Entrar</h2><label>Senha do painel</label>
            <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} autoComplete="current-password" />
            <div style={{ marginTop: 12 }}><button className="ea-btn" disabled={ocupado}>Entrar</button></div>
          </form>
        )}
        {fase === 'pronto' && d && d.semSql && (<div className="ea-card"><h2>Falta uma etapa</h2><p>Rode uma vez o SQL dos discípulos no Supabase (arquivo <b>supabase-discipulos.sql</b>) e recarregue esta página.</p></div>)}

        {pronto && (
          <>
            {provisoria && (
              <div className="ea-msg ok">Senha provisória gerada: <b>{provisoria.senha}</b>. Passe para a pessoa agora; ela some desta tela quando você atualizar. A pessoa troca a senha em "Meu perfil".</div>
            )}

            <div className="ea-card">
              <h2>Publicar aviso</h2>
              <label>Título</label>
              <input value={aviso.titulo} onChange={(e) => setAviso({ ...aviso, titulo: e.target.value })} maxLength={120} />
              <label>Texto</label>
              <textarea rows={3} value={aviso.texto} onChange={(e) => setAviso({ ...aviso, texto: e.target.value })} maxLength={2000} />
              <div className="dc-a">
                <label><input type="checkbox" checked={aviso.so_discipulos} onChange={(e) => setAviso({ ...aviso, so_discipulos: e.target.checked })} style={{ width: 'auto' }} /> Só para discípulos</label>
                <label><input type="checkbox" checked={aviso.fixado} onChange={(e) => setAviso({ ...aviso, fixado: e.target.checked })} style={{ width: 'auto' }} /> Fixar no topo</label>
                <button className="ea-btn" disabled={ocupado} onClick={() => agir({ acao: 'aviso', ...aviso }, () => setAviso({ titulo: '', texto: '', so_discipulos: false, fixado: false }))}>Publicar</button>
              </div>
              {d.avisos.map((a) => (
                <div key={a.id} className="dc-s" style={{ marginTop: 8 }}>
                  {a.fixado ? '📌 ' : ''}<b>{a.titulo}</b> · {data(a.criado_em)}{a.so_discipulos ? ' · só discípulos' : ''}{' '}
                  <button className="ea-btn" style={{ padding: '2px 10px' }} disabled={ocupado} onClick={() => agir({ acao: 'apagarAviso', id: a.id })}>Apagar</button>
                </div>
              ))}
            </div>

            <div className="dc-f">
              {filtros.map(([k, t]) => <button key={k} className={filtro === k ? 'on' : ''} onClick={() => setFiltro(k)}>{t}</button>)}
            </div>
            {!lista.length && <div className="ea-card">Ninguém por aqui ainda.</div>}
            {lista.map((p) => (
              <div key={p.id} className={`dc-c ${p.papel === 'inscrito' && p.quer_ser_discipulo ? 'pede' : ''}`}>
                <div className="dc-t">{p.nome} <span className="ea-mu">· {PAPEL[p.papel]}{p.status === 'suspenso' ? ' · SUSPENSO' : ''}{p.quer_ser_discipulo ? ' · pediu para ser discípulo' : ''}</span></div>
                <div className="dc-s">{p.email} · {p.cidade || 'cidade não informada'}{p.estado ? `-${p.estado}` : ''} · cadastro {data(p.criado_em)} · último acesso {data(p.ultimo_acesso) || '—'}</div>
                {p.whatsapp && <div className="dc-s">WhatsApp: {p.whatsapp}</div>}
                {p.papel !== 'admin' && (
                  <div className="dc-a">
                    {p.papel === 'inscrito' && <button className="ea-btn" disabled={ocupado} onClick={() => agir({ acao: 'papel', id: p.id, papel: 'discipulo' })}>Aprovar como discípulo</button>}
                    <select value={p.papel} disabled={ocupado} onChange={(e) => agir({ acao: 'papel', id: p.id, papel: e.target.value })}>
                      <option value="inscrito">Inscrito</option><option value="discipulo">Discípulo</option><option value="assistente">Assistente</option>
                    </select>
                    <button className="ea-btn" disabled={ocupado} onClick={() => agir({ acao: 'senha', id: p.id })}>Gerar senha provisória</button>
                    <button className="ea-btn" disabled={ocupado} onClick={() => agir({ acao: 'status', id: p.id, status: p.status === 'ativo' ? 'suspenso' : 'ativo' })}>{p.status === 'ativo' ? 'Suspender' : 'Reativar'}</button>
                  </div>
                )}
              </div>
            ))}

            <div className="ea-card" style={{ marginTop: 18 }}>
              <h2>Mural (últimas mensagens)</h2>
              {!d.mural.length && <div className="ea-mu">Nenhuma mensagem ainda.</div>}
              {d.mural.map((m) => (
                <div key={m.id} style={{ margin: '8px 0', opacity: m.oculto ? 0.5 : 1 }}>
                  <b>{m.autor ? m.autor.nome : 'Discípulo'}</b> <span className="dc-s">{data(m.criado_em)}{m.oculto ? ' · escondida' : ''}</span>
                  <div>{m.texto}</div>
                  <button className="ea-btn" style={{ padding: '2px 10px' }} disabled={ocupado} onClick={() => agir({ acao: 'ocultar', id: m.id, oculto: !m.oculto })}>{m.oculto ? 'Mostrar' : 'Esconder'}</button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

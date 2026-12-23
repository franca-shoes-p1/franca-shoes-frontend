import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import AdminNav from '../../lib/AdminNav';
import { api, ADMIN_CSS } from '../../lib/adminClient';
import { brl } from '../../lib/cursos';

export default function AdminCursos() {
  const [d, setD] = useState(null);
  const [senha, setSenha] = useState('');
  const [login, setLogin] = useState(false);
  const [msg, setMsg] = useState(null);
  const [ocupado, setOcupado] = useState(false);

  const carregar = () => api('/api/admin/cursos').then((x) => { setD(x); setLogin(false); })
    .catch((e) => (e.status === 401 ? setLogin(true) : setMsg({ er: true, t: e.message })));
  useEffect(() => { carregar(); }, []);

  async function agir(body) {
    setOcupado(true); setMsg(null);
    try { const r = await api('/api/admin/cursos', { method: 'POST', body }); setMsg({ t: r.aviso }); }
    catch (e) { setMsg({ er: true, t: e.message }); }
    await carregar(); setOcupado(false);
  }
  const entrar = async (e) => {
    e.preventDefault();
    try { await api('/api/admin/login', { method: 'POST', body: { senha } }); setMsg(null); carregar(); }
    catch (err) { setMsg({ er: true, t: err.message }); }
  };
  const escolher = (slug, f) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => agir({ acao: 'arquivo', slug, base64: String(r.result).split(',')[1] });
    r.readAsDataURL(f);
  };
  const item = (ok, texto) => <div className="ea-item"><span>{texto}</span><span className={'ea-tag ' + (ok ? 'ok' : 'er')}>{ok ? 'pronto' : 'falta'}</span></div>;
  const semPdf = d ? d.cursos.filter((c) => !d.arquivos.some((a) => a.slug === c.slug)) : [];

  return (
    <div className="ea">
      <Head><title>Cursos · Painel</title><meta name="robots" content="noindex" /></Head>
      <style>{ADMIN_CSS}</style>
      <div className="ea-in">
        <AdminNav />
        <h1>Cursos em e-book</h1>
        {msg && <div className={'ea-msg ' + (msg.er ? 'er' : 'ok')}>{msg.t}</div>}
        {login && (
          <form className="ea-card" onSubmit={entrar}>
            <label>Senha do painel</label><input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
            <p><button className="ea-btn">Entrar</button></p>
          </form>
        )}
        {d && !login && (<>
          <div className="ea-card">
            <h2>{d.tabelas && d.mercadopago && d.email && !semPdf.length ? '🟢 Venda automática LIGADA' : '🟡 Venda automática desligada (o site usa o WhatsApp)'}</h2>
            {item(d.tabelas, '1. Tabelas no Supabase (rodar o SQL)')}
            {item(d.tabelas && !semPdf.length, '2. PDF do e-book enviado (abaixo)')}
            {item(d.mercadopago, '3. MP_ACCESS_TOKEN (Mercado Pago)')}
            {item(d.email, '4. GMAIL_USER e GMAIL_APP_PASSWORD')}
            {item(d.bot && d.chat, '5. TELEGRAM_BOT_TOKEN e TELEGRAM_CHAT_ID')}
            <div className="ea-row">
              <button className="ea-btn ea-btn2" disabled={ocupado} onClick={() => agir({ acao: 'achar_chat' })}>Descobrir meu chat ID</button>
              <button className="ea-btn ea-btn2" disabled={ocupado} onClick={() => agir({ acao: 'testar_telegram' })}>Testar Telegram</button>
              <button className="ea-btn ea-btn2" disabled={ocupado} onClick={() => agir({ acao: 'testar_email' })}>Testar e-mail</button>
            </div>
          </div>
          <div className="ea-card">
            <h2>Arquivos</h2>
            {d.cursos.map((c) => (
              <div key={c.slug} className="ea-item">
                <span>{c.titulo}<br /><span className="ea-mu">{d.arquivos.some((a) => a.slug === c.slug) ? 'PDF guardado (escolha outro para trocar)' : 'sem PDF'}</span></span>
                <input type="file" accept="application/pdf" disabled={ocupado || !d.tabelas} onChange={(e) => escolher(c.slug, e.target.files[0])} />
              </div>
            ))}
          </div>
          <div className="ea-card">
            <h2>Últimos pedidos</h2>
            {!d.pedidos.length && <p className="ea-mu">Nenhum pedido ainda.</p>}
            {d.pedidos.map((p) => (
              <div key={p.id} className="ea-item">
                <span><b>{p.codigo}</b> · {brl(p.total)} · {p.status}<br /><span className="ea-mu">{p.nome} · {p.email} · {new Date(p.criado_em).toLocaleString('pt-BR')}</span>
                  {p.erro_envio && <><br /><span className="ea-tag er">{p.erro_envio}</span></>}</span>
                <button className="ea-btn ea-btn2" disabled={ocupado} onClick={() => agir({ acao: 'reenviar', id: p.id })}>{p.entregue_em ? 'Reenviar' : 'Conferir e enviar'}</button>
              </div>
            ))}
          </div>
        </>)}
      </div>
    </div>
  );
}

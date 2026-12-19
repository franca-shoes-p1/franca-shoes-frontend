import React, { useCallback, useEffect, useState } from 'react';
import Head from 'next/head';
import s from '../styles/discipulos.module.css';

/* Painel do discípulo: avisos, mural, quadro e perfil. Os dados vêm de /api/discipulos/*.
   Quem ainda é "inscrito" vê os avisos e o perfil; mural e quadro abrem quando o fundador aprova. */

const ROTULO = { inscrito: 'Inscrito', discipulo: 'Discípulo', assistente: 'Assistente', admin: 'Fundador' };
const quando = (d) => new Date(d).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

async function chamar(url, opts = {}) {
  const r = await fetch(url, { credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, ...opts });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(d.erro || 'Não foi possível concluir.'); e.status = r.status; throw e; }
  return d;
}

export default function Membros() {
  const [d, setD] = useState(null);
  const [aba, setAba] = useState('avisos');
  const [msg, setMsg] = useState(null);
  const [texto, setTexto] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [form, setForm] = useState(null);
  const [senhas, setSenhas] = useState({ atual: '', nova: '' });

  const carregar = useCallback(async () => {
    try {
      const r = await chamar('/api/discipulos/eu');
      setD(r);
      if (r.logado) setForm((f) => f || { nome: r.perfil.nome || '', cidade: r.perfil.cidade || '', estado: r.perfil.estado || '', whatsapp: r.perfil.whatsapp || '', bio: r.perfil.bio || '', visivel_no_quadro: !!r.perfil.visivel_no_quadro, quer_ser_discipulo: !!r.perfil.quer_ser_discipulo });
    } catch (e) { setD({ logado: false }); }
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  async function acao(fn, ok) {
    setOcupado(true); setMsg(null);
    try { await fn(); if (ok) setMsg({ tipo: 'ok', texto: ok }); await carregar(); }
    catch (e) { setMsg({ tipo: 'erro', texto: e.message }); }
    setOcupado(false);
  }

  const publicar = (e) => { e.preventDefault(); if (!texto.trim()) return; acao(async () => { await chamar('/api/discipulos/mural', { method: 'POST', body: JSON.stringify({ texto }) }); setTexto(''); }); };
  const apagar = (id) => acao(() => chamar('/api/discipulos/mural', { method: 'DELETE', body: JSON.stringify({ id }) }));
  const salvarPerfil = (e) => { e.preventDefault(); acao(() => chamar('/api/discipulos/perfil', { method: 'POST', body: JSON.stringify(form) }), 'Perfil salvo.'); };
  const trocarSenha = (e) => {
    e.preventDefault();
    acao(async () => { await chamar('/api/discipulos/perfil', { method: 'POST', body: JSON.stringify({ senha_atual: senhas.atual, senha_nova: senhas.nova }) }); setSenhas({ atual: '', nova: '' }); }, 'Senha trocada.');
  };
  async function sair() { await fetch('/api/discipulos/sair', { method: 'POST', credentials: 'same-origin' }).catch(() => {}); window.location.href = '/'; }
  const mudar = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const cabeca = (
    <Head>
      <title>Meu painel · Igreja Eco</title>
      <meta name="robots" content="noindex" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;500;600&display=swap" />
    </Head>
  );

  if (!d) return <div className={s.pagina}>{cabeca}<div className={`${s.caixa} ${s.mCorpo}`}>Carregando…</div></div>;

  if (!d.logado) {
    return (
      <div className={s.pagina}>{cabeca}
        <div className={`${s.caixa} ${s.mCorpo}`}>
          <h1 className={s.serifa}>Área de membros</h1>
          <p className={s.apoio}>Entre na sua conta para ver os avisos e a comunidade.</p>
          <a className={s.btnVerde} href="/#entrar-na-comunidade" style={{ textDecoration: 'none', display: 'inline-block' }}>Entrar ou criar conta</a>
        </div>
      </div>
    );
  }

  const p = d.perfil;
  const disc = ['discipulo', 'assistente', 'admin'].includes(p.papel);
  const ABAS = [['avisos', 'Avisos'], ['mural', 'Mural'], ['quadro', 'Quadro de discípulos'], ['perfil', 'Meu perfil']];
  const trava = (
    <div className={s.aviso}>
      <b>Esta área é para discípulos aprovados.</b>
      <p style={{ margin: '6px 0 0' }}>{p.quer_ser_discipulo ? 'Seu pedido já foi enviado. Assim que o fundador aprovar, ela abre aqui.' : 'Para pedir, abra "Meu perfil" e marque "Quero ser discípulo".'}</p>
    </div>
  );

  return (
    <div className={s.pagina}>
      {cabeca}
      <div className={s.mTopo}>
        <div className={`${s.caixa} ${s.mTopoIn}`}>
          <a href="/" className={s.marca}>Igreja Eco</a>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <span className={`${s.badge} ${disc ? s.badgeOk : ''}`}>{ROTULO[p.papel] || p.papel}</span>
            <button type="button" className={s.link} style={{ color: '#e3a93b' }} onClick={sair}>Sair</button>
          </div>
        </div>
      </div>

      <div className={`${s.caixa} ${s.mCorpo}`}>
        <h1>Paz, {String(p.nome).split(' ')[0]}</h1>
        <p className={s.apoio} style={{ marginBottom: 0 }}>{disc ? 'Você faz parte do quadro de discípulos.' : 'Você é inscrito. Leia os avisos e peça para ser discípulo.'}</p>

        <div className={s.mGrade}>
          <div className={s.mLateral} role="tablist" aria-label="Seções do painel">
            {ABAS.map(([id, nome]) => (
              <button key={id} type="button" className={`${s.item} ${aba === id ? s.itemOn : ''}`} onClick={() => { setAba(id); setMsg(null); }}>{nome}</button>
            ))}
          </div>

          <div className={s.mPrincipal}>
            {msg && <div className={msg.tipo === 'ok' ? s.ok : s.erro} role="status" style={{ marginBottom: 14 }}>{msg.texto}</div>}

            {aba === 'avisos' && (
              <>
                <h2 className={s.serifa}>Avisos do fundador</h2>
                {!d.avisos.length && <div className={s.vazio}>Ainda não há avisos. Quando o fundador publicar, eles aparecem aqui.</div>}
                <div className={s.pilha}>
                  {d.avisos.map((a) => (
                    <div key={a.id} className={s.cardi}>
                      <b>{a.fixado ? '📌 ' : ''}{a.titulo}{a.so_discipulos && <span className={s.badge} style={{ marginLeft: 8 }}>só discípulos</span>}</b>
                      <small style={{ whiteSpace: 'pre-line', fontSize: 16, color: 'inherit' }}>{a.texto}</small>
                      <small>{quando(a.criado_em)}</small>
                    </div>
                  ))}
                </div>
              </>
            )}

            {aba === 'mural' && (
              <>
                <h2 className={s.serifa}>Mural dos discípulos</h2>
                {!disc ? trava : (
                  <>
                    <form className={s.linhaForm} onSubmit={publicar} style={{ marginBottom: 16 }}>
                      <label htmlFor="m-post" className={s.armadilha}>Escreva no mural</label>
                      <input id="m-post" type="text" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escreva algo para a comunidade" maxLength={1000} style={{ padding: '13px 14px', border: '1.5px solid #8a9a8e', borderRadius: 10, fontSize: 16, minHeight: 44, boxSizing: 'border-box' }} />
                      <button className={s.btnVerde} disabled={ocupado}>Publicar</button>
                    </form>
                    {!d.mural.length && <div className={s.vazio}>Ninguém escreveu ainda. Seja o primeiro.</div>}
                    <div className={s.pilha}>
                      {d.mural.map((m) => (
                        <div key={m.id} className={s.cardi}>
                          <span className={s.quem}>{m.nome}{m.cidade ? ` · ${m.cidade}` : ''}</span>
                          <div style={{ whiteSpace: 'pre-line' }}>{m.texto}</div>
                          <small>{quando(m.criado_em)}{m.meu && <button type="button" className={s.apagar} onClick={() => apagar(m.id)}>Apagar</button>}</small>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}

            {aba === 'quadro' && (
              <>
                <h2 className={s.serifa}>Quadro de discípulos</h2>
                {!disc ? trava : (
                  <>
                    <p style={{ margin: '0 0 16px', color: '#3b4c41' }}>Só aparece quem escolheu aparecer. Para entrar no quadro, marque a opção em "Meu perfil".</p>
                    {!d.quadro.length && <div className={s.vazio}>O quadro ainda está vazio.</div>}
                    <div className={s.grade2}>
                      {d.quadro.map((q) => (
                        <div key={q.id} className={s.cardi}>
                          <b>{q.nome}</b>
                          <small>{[q.cidade, q.estado].filter(Boolean).join(' - ') || 'Cidade não informada'}{q.papel === 'assistente' ? ' · Assistente' : ''}</small>
                          {q.bio && <div style={{ marginTop: 6, fontSize: 15 }}>{q.bio}</div>}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}

            {aba === 'perfil' && form && (
              <>
                <h2 className={s.serifa}>Meu perfil</h2>
                <form className={s.form} style={{ marginTop: 0, maxWidth: 560 }} onSubmit={salvarPerfil}>
                  <div className={s.campo}><label htmlFor="p-nome">Nome</label><input id="p-nome" value={form.nome} onChange={mudar('nome')} maxLength={80} required /></div>
                  <div className={s.campo}><label htmlFor="p-cid">Cidade</label><input id="p-cid" value={form.cidade} onChange={mudar('cidade')} maxLength={80} /></div>
                  <div className={s.campo}><label htmlFor="p-uf">Estado (sigla)</label><input id="p-uf" value={form.estado} onChange={mudar('estado')} maxLength={2} /></div>
                  <div className={s.campo}><label htmlFor="p-zap">WhatsApp (só o fundador vê)</label><input id="p-zap" value={form.whatsapp} onChange={mudar('whatsapp')} maxLength={30} /></div>
                  <div className={s.campo}><label htmlFor="p-bio">Apresentação (aparece no quadro)</label><textarea id="p-bio" rows={3} value={form.bio} onChange={mudar('bio')} maxLength={300} /></div>
                  {disc && (
                    <label className={s.check} htmlFor="p-vis"><input id="p-vis" type="checkbox" checked={form.visivel_no_quadro} onChange={mudar('visivel_no_quadro')} /> Quero aparecer no quadro de discípulos (nome, cidade e apresentação)</label>
                  )}
                  {p.papel === 'inscrito' && (
                    <label className={s.check} htmlFor="p-quer"><input id="p-quer" type="checkbox" checked={form.quer_ser_discipulo} onChange={mudar('quer_ser_discipulo')} /> Quero ser discípulo (o fundador aprova o pedido)</label>
                  )}
                  <button className={s.btnVerde} disabled={ocupado}>Salvar perfil</button>
                </form>

                <h2 className={s.serifa} style={{ marginTop: 40, fontSize: 24 }}>Trocar a senha</h2>
                <form className={s.form} style={{ marginTop: 0, maxWidth: 560 }} onSubmit={trocarSenha}>
                  <div className={s.campo}><label htmlFor="s-atual">Senha atual</label><input id="s-atual" type="password" value={senhas.atual} onChange={(e) => setSenhas({ ...senhas, atual: e.target.value })} autoComplete="current-password" required /></div>
                  <div className={s.campo}><label htmlFor="s-nova">Senha nova (mínimo 8 caracteres)</label><input id="s-nova" type="password" value={senhas.nova} onChange={(e) => setSenhas({ ...senhas, nova: e.target.value })} autoComplete="new-password" minLength={8} required /></div>
                  <button className={s.btnLinha} disabled={ocupado}>Trocar senha</button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

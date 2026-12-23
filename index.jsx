import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import s from '../styles/discipulos.module.css';
import CenaIgreja from '../lib/CenaIgreja';
import IconeRede from '../lib/IconeRede';
import { REDES_ATIVAS } from '../lib/redesHome';
import TerrasSecao from '../lib/TerrasSecao';
import VitrineEscola from '../lib/VitrineEscola';

/* Página inicial: Igreja Eco, comunidade de discípulos (login e painel em /membros).
   A home dos e-books da fazenda está em /fazenda, a Igreja Eco Agro em /agro e a antiga da comunidade em /comunidade.
   Para mudar textos, perguntas ou respostas dos assistentes, edite só as listas abaixo. */

const TITULO = 'Igreja Eco · Comunidade de discípulos';
const DESCRICAO = 'Igreja virtual do canal Evangelho dos Pobres dos Alimentos Sagrados: avisos do fundador, mural e quadro de discípulos.';
const WHATSAPP = 'https://wa.me/5516991543663?text=' + encodeURIComponent('Olá! Vim pelo site da Igreja Eco e quero conversar.');

const DEGRAUS = [
  ['1', 'Inscrito', 'Cria a conta e já vê os avisos.', 'Qualquer pessoa pode se inscrever com nome, e-mail e senha. O inscrito entra no painel, lê os avisos do fundador e pode marcar que quer ser discípulo.'],
  ['2', 'Discípulo', 'Aprovado pelo fundador.', 'O fundador aprova o pedido. O discípulo escreve no mural, aparece no quadro de discípulos (se quiser) e conversa com todos os outros.'],
  ['3', 'Assistente', 'Cuida de um departamento.', 'O discípulo que serve numa área recebe o cargo de assistente, por convite do fundador ou por candidatura.'],
];

const FAQ = [
  ['Preciso pagar para entrar?', 'Criar a conta e ver os avisos não tem custo. A igreja não pede dízimo nem oferta.'],
  ['Quem vê os meus dados?', 'Só o fundador vê o cadastro completo. Os outros discípulos veem apenas nome, cidade e apresentação, e só se você escolher aparecer. WhatsApp e e-mail nunca são mostrados.'],
  ['Quanto tempo leva para virar discípulo?', 'Depende da aprovação do fundador. Quando você for aprovado, o mural e o quadro aparecem no seu painel.'],
  ['Esqueci minha senha. E agora?', 'Chame o fundador pelo WhatsApp (16) 99154-3663. Ele gera uma senha provisória para você, e você troca a senha dentro do painel.'],
];

const ASSISTENTES = {
  boasvindas: {
    nome: 'Atendente de Boas-vindas', desc: 'Explica a igreja e ajuda a criar a conta.',
    oi: 'Paz! Sou a atendente de boas-vindas. Escolha uma pergunta ou escreva a sua.',
    qs: [
      ['Como entro na comunidade?', 'Use o cartão "Criar conta" no alto desta página: nome, e-mail e senha. Você entra como inscrito e já vê os avisos.'],
      ['O que é ser discípulo?', 'É fazer parte do quadro de discípulos. Você marca o pedido no cadastro ou no perfil, e o fundador aprova.'],
      ['Tem dízimo ou oferta?', 'Não. A igreja não pede dízimo nem oferta; a obra é levantada com a venda dos produtos.'],
    ],
  },
  membros: {
    nome: 'Assistente de Membros', desc: 'Tira dúvidas do painel, mural e quadro.',
    oi: 'Paz! Posso explicar como usar o painel, o mural e o quadro.',
    qs: [
      ['Como funciona o mural?', 'Os discípulos escrevem no mural e todos os discípulos leem. O fundador pode esconder o que não servir.'],
      ['Meu WhatsApp aparece?', 'Não. O quadro mostra só nome, cidade e apresentação, e só se você escolher aparecer.'],
      ['Como recebo os avisos?', 'No painel, assim que o fundador publicar.'],
    ],
  },
  campo: {
    nome: 'Assistente do Campo', desc: 'Orienta sobre agroecologia e os e-books.',
    oi: 'Paz! Posso indicar por onde começar na sua terra.',
    qs: [
      ['Que e-books existem?', 'A coleção "Como montar uma fazenda agropecuária ecológica", em 6 volumes, do planejamento da terra até a cozinha. Veja em /fazenda.'],
      ['Por onde começo?', 'Conte o tamanho da sua terra e o que já tem. O primeiro passo costuma ser conhecer a terra e cuidar do solo.'],
      ['Quando são as lives?', 'Todos os dias da semana, no canal do YouTube.'],
    ],
  },
};
const IDS_ASS = ['boasvindas', 'membros', 'campo'];
const RESPOSTA_LIVRE = 'Anotei a sua pergunta. Os assistentes ainda respondem só às perguntas prontas; para este assunto, chame o fundador pelo WhatsApp.';
const chatsIniciais = () => Object.fromEntries(IDS_ASS.map((id) => [id, [{ w: 'bot', t: ASSISTENTES[id].oi }]]));

function externo(url) { return /^https?:/.test(url) ? { target: '_blank', rel: 'noopener noreferrer' } : {}; }

export default function Home() {
  const router = useRouter();
  const [modo, setModo] = useState('criar');
  const [campos, setCampos] = useState({ nome: '', email: '', senha: '', quer: false, aceite: false, site: '' });
  const [erro, setErro] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [eu, setEu] = useState(null);
  const [deg, setDeg] = useState(0);
  const [aba, setAba] = useState('avisos');
  const [bot, setBot] = useState('boasvindas');
  const [chats, setChats] = useState(chatsIniciais);
  const [rascunho, setRascunho] = useState('');
  const [faq, setFaq] = useState(-1);
  const fim = useRef(null);

  useEffect(() => {
    fetch('/api/discipulos/eu', { credentials: 'same-origin' }).then((r) => r.json()).then((d) => d.logado && setEu(d.perfil)).catch(() => {});
  }, []);
  useEffect(() => { if (fim.current) fim.current.scrollTop = fim.current.scrollHeight; }, [chats, bot]);

  const mudar = (k) => (e) => setCampos({ ...campos, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  async function enviar(e) {
    e.preventDefault();
    setErro('');
    setOcupado(true);
    try {
      const url = modo === 'criar' ? '/api/discipulos/cadastro' : '/api/discipulos/entrar';
      const corpo = modo === 'criar'
        ? { nome: campos.nome, email: campos.email, senha: campos.senha, quer_ser_discipulo: campos.quer, aceite: campos.aceite, site: campos.site }
        : { email: campos.email, senha: campos.senha };
      const r = await fetch(url, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.erro || 'Não foi possível concluir. Tente de novo.');
      router.push('/membros');
    } catch (err) {
      setErro(err.message);
      setOcupado(false);
    }
  }

  async function sair() {
    await fetch('/api/discipulos/sair', { method: 'POST', credentials: 'same-origin' }).catch(() => {});
    setEu(null);
  }

  const perguntar = (q, a) => setChats((c) => ({ ...c, [bot]: [...c[bot], { w: 'eu', t: q }, { w: 'bot', t: a }] }));
  function mandar(e) {
    e.preventDefault();
    const t = rascunho.trim();
    if (!t) return;
    setRascunho('');
    setChats((c) => ({ ...c, [bot]: [...c[bot], { w: 'eu', t }, { w: 'bot', t: RESPOSTA_LIVRE, zap: true }] }));
  }

  const ass = ASSISTENTES[bot];

  return (
    <div className={s.pagina}>
      <Head>
        <title>{TITULO}</title>
        <meta name="description" content={DESCRICAO} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={TITULO} />
        <meta property="og:description" content={DESCRICAO} />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;500;600&display=swap" />
      </Head>

      <header className={s.hero}>
        <CenaIgreja />
        <div className={s.caixa}>
          <div className={s.barra}>
            <a href="#topo" className={s.marca}>
              <svg aria-hidden="true" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="none" stroke="#E3A93B" strokeWidth="2" /><path d="M20 31V15M20 22c-5 0-8-3-8-8 5 0 8 3 8 8zm0 3c5 0 8-3 8-8-5 0-8 3-8 8z" fill="none" stroke="#E3A93B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Igreja Eco
            </a>
            <nav className={s.menu} aria-label="Principal">
              <a href="#cursos">Cursos</a>
              <a href="#caminho-discipulo">Como funciona</a>
              <a href="#area-membros">Área de membros</a>
              <a href="#assistentes-ia">Assistentes</a>
              <a href="#redes">Redes</a>
              <a href="#perguntas">Perguntas</a>
              <a href="/projetos">Outros projetos</a>
            </nav>
          </div>
        </div>

        <VitrineEscola />

        <div className={s.caixa}>

          <div id="topo" className={s.heroGrade}>
            <div className={s.heroTexto}>
              <div className={s.selo}><span className={s.ponto} />Lives todos os dias no canal do YouTube</div>
              <h1>Uma igreja virtual onde todo discípulo tem <span>nome, voz e lugar</span>.</h1>
              <p className={s.lead}>Entre para a comunidade do canal Evangelho dos Pobres dos Alimentos Sagrados: avisos do fundador, mural dos discípulos e um quadro para conhecer quem caminha com você.</p>
              <div className={s.botoes}>
                <a className={s.btnOuro} href="#entrar-na-comunidade">Criar minha conta</a>
                <a className={s.btnBorda} href="#caminho-discipulo">Como funciona</a>
              </div>
              <p className={s.nota}>Sem dízimo e sem oferta. A obra é levantada com a venda dos produtos da comunidade.</p>
              <div className={s.redesTopo} aria-label="Nossas redes">
                <span>Siga e fale com a gente</span>
                {REDES_ATIVAS.map((r) => (
                  <a key={r.id} href={r.url} {...externo(r.url)} className={`${s.bolinha} ${s['r_' + r.id]}`} aria-label={r.nome} title={r.nome}><IconeRede id={r.id} /></a>
                ))}
              </div>
            </div>

            <div id="entrar-na-comunidade" className={s.cartao}>
              {eu ? (
                <div className={s.form} style={{ marginTop: 0 }}>
                  <h2 className={s.serifa} style={{ margin: 0, fontSize: 26 }}>Paz, {String(eu.nome).split(' ')[0]}!</h2>
                  <p style={{ margin: 0, color: '#2d3e33' }}>Você já está dentro da comunidade.</p>
                  <a className={s.btnVerde} href="/membros" style={{ textDecoration: 'none', textAlign: 'center' }}>Abrir meu painel</a>
                  <button type="button" className={s.link} onClick={sair}>Sair desta conta</button>
                </div>
              ) : (
                <>
                  <div className={s.abas} role="tablist" aria-label="Entrar ou criar conta">
                    <button type="button" className={`${s.aba} ${modo === 'criar' ? s.abaOn : ''}`} onClick={() => { setModo('criar'); setErro(''); }}>Criar conta</button>
                    <button type="button" className={`${s.aba} ${modo === 'entrar' ? s.abaOn : ''}`} onClick={() => { setModo('entrar'); setErro(''); }}>Entrar</button>
                  </div>
                  <form className={s.form} onSubmit={enviar}>
                    {modo === 'criar' && (
                      <div className={s.campo}>
                        <label htmlFor="f-nome">Seu nome</label>
                        <input id="f-nome" type="text" value={campos.nome} onChange={mudar('nome')} placeholder="Como quer ser chamado" autoComplete="name" maxLength={80} required />
                      </div>
                    )}
                    <div className={s.campo}>
                      <label htmlFor="f-mail">E-mail</label>
                      <input id="f-mail" type="email" value={campos.email} onChange={mudar('email')} placeholder="voce@email.com" autoComplete="email" maxLength={120} required />
                    </div>
                    <div className={s.campo}>
                      <label htmlFor="f-senha">Senha</label>
                      <input id="f-senha" type="password" value={campos.senha} onChange={mudar('senha')} placeholder={modo === 'criar' ? 'Mínimo 8 caracteres' : 'Sua senha'} autoComplete={modo === 'criar' ? 'new-password' : 'current-password'} minLength={modo === 'criar' ? 8 : undefined} maxLength={100} required />
                    </div>
                    {modo === 'criar' && (
                      <>
                        <label className={s.check} htmlFor="f-disc">
                          <input id="f-disc" type="checkbox" checked={campos.quer} onChange={mudar('quer')} /> Quero ser discípulo (o fundador aprova o seu pedido)
                        </label>
                        <label className={s.check} htmlFor="f-aceite">
                          <input id="f-aceite" type="checkbox" checked={campos.aceite} onChange={mudar('aceite')} required /> Aceito que a comunidade guarde meus dados para me atender, e que só o fundador veja o cadastro completo.
                        </label>
                        <div className={s.armadilha} aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={campos.site} onChange={mudar('site')} placeholder="Não preencha" /></div>
                      </>
                    )}
                    {erro && <div className={s.erro} role="alert">{erro}</div>}
                    <button className={s.btnVerde} disabled={ocupado}>{ocupado ? 'Um instante…' : modo === 'criar' ? 'Criar conta e entrar' : 'Entrar na área de membros'}</button>
                    {modo === 'entrar' && <a href="#perguntas" style={{ fontSize: 15, textAlign: 'center', color: '#8a5a0b' }}>Esqueci minha senha</a>}
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className={s.faixa}>
        <div className={`${s.caixa} ${s.faixaIn}`}>
          <span>Canal: Igreja Evangelho dos Pobres dos Alimentos Sagrados</span>
          <span>Lives todos os dias da semana</span>
          <a href="https://www.youtube.com/@RicardoBello-o6v">Assistir no YouTube</a>
        </div>
      </div>

      <main>
        <section id="caminho-discipulo" className={`${s.caixa} ${s.secao}`}>
          <p className={s.sobre}>Como funciona</p>
          <h2>Três degraus, do primeiro clique ao quadro de discípulos</h2>
          <p className={s.apoio}>Toque em cada degrau para ver o que muda no seu acesso.</p>
          <div className={s.degraus}>
            {DEGRAUS.map(([n, titulo, resumo], i) => (
              <button key={n} type="button" className={`${s.degrau} ${i === deg ? s.degrauOn : ''}`} onClick={() => setDeg(i)} aria-pressed={i === deg}>
                <span className={s.num}>{n}</span>
                <strong>{titulo}</strong>
                <span className={s.res}>{resumo}</span>
              </button>
            ))}
          </div>
          <div className={s.detalhe}>
            <h3>{DEGRAUS[deg][1]}</h3>
            <p>{DEGRAUS[deg][3]}</p>
          </div>
        </section>

        <section id="area-membros" className={`${s.caixa} ${s.secao}`}>
          <p className={s.sobre}>Área de membros</p>
          <h2>O painel onde a comunidade conversa</h2>
          <p className={s.apoio}>Uma prévia do que o participante vê depois de entrar. O conteúdo abaixo é de exemplo.</p>
          <div className={s.janela}>
            <div className={s.janelaTopo}>
              <span className={s.bolinha} /><span className={s.bolinha} /><span className={s.bolinha} />
              <span style={{ marginLeft: 14 }}>igreja.eco.br/membros</span>
            </div>
            <div className={s.painel}>
              <div className={s.lateral}>
                <p>Paz, discípulo(a)</p>
                {[['avisos', 'Avisos'], ['mural', 'Mural'], ['quadro', 'Quadro de discípulos']].map(([id, nome]) => (
                  <button key={id} type="button" className={`${s.item} ${aba === id ? s.itemOn : ''}`} onClick={() => setAba(id)}>{nome}</button>
                ))}
              </div>
              <div className={s.conteudo}>
                {aba === 'avisos' && (
                  <>
                    <h3>Avisos do fundador</h3>
                    <div className={s.pilha}>
                      <div className={s.cardi}><b>Live de hoje: [TEMA DA LIVE]</b><small>Começa às [HORÁRIO]. Entre pelo canal e deixe sua pergunta no chat.</small></div>
                      <div className={s.cardi}><b>Novos discípulos aprovados esta semana</b><small>Dê as boas-vindas no mural e conheça cada um no quadro.</small></div>
                    </div>
                  </>
                )}
                {aba === 'mural' && (
                  <>
                    <h3>Mural dos discípulos</h3>
                    <div className={s.pilha}>
                      <div className={s.cardi}><span className={s.quem}>Discípulo exemplo A</span><small style={{ color: 'inherit', fontSize: 16 }}>Plantei a primeira cama de couve hoje. Alguém tem dica de composto?</small></div>
                      <div className={s.cardi}><span className={s.quem}>Discípulo exemplo B</span><small style={{ color: 'inherit', fontSize: 16 }}>Obrigado pela live de ontem. Já separei as sementes crioulas da minha região.</small></div>
                    </div>
                  </>
                )}
                {aba === 'quadro' && (
                  <>
                    <h3>Quadro de discípulos</h3>
                    <p style={{ margin: '0 0 16px', color: '#3b4c41', fontSize: 16 }}>Só aparece quem escolheu aparecer. WhatsApp e e-mail nunca são mostrados.</p>
                    <div className={s.grade2}>
                      {[1, 2, 3, 4].map((n) => <div key={n} className={s.cardi}><b>Nome do discípulo</b><small>Cidade - UF</small></div>)}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="assistentes-ia" className={`${s.caixa} ${s.secao}`}>
          <p className={s.sobre}>Assistentes</p>
          <h2>Três assistentes de plantão, a qualquer hora</h2>
          <p className={s.apoio}>Escolha com quem conversar. Eles respondem às perguntas mais comuns; o fundador atende o resto pelo WhatsApp.</p>
          <div className={s.assist}>
            <div className={s.assLista}>
              {IDS_ASS.map((id) => (
                <button key={id} type="button" className={`${s.assBtn} ${id === bot ? s.assBtnOn : ''}`} onClick={() => setBot(id)} aria-pressed={id === bot}>
                  <strong>{ASSISTENTES[id].nome}</strong>
                  <span>{ASSISTENTES[id].desc}</span>
                </button>
              ))}
            </div>
            <div className={s.chat}>
              <div className={s.chatTopo}>
                <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26"><path d="M4 6h18v11H11l-5 4v-4H4z" fill="none" stroke="#E3A93B" strokeWidth="2" strokeLinejoin="round" /></svg>
                {ass.nome}
              </div>
              <div className={s.msgs} ref={fim} style={{ maxHeight: 420, overflowY: 'auto' }} aria-live="polite">
                {chats[bot].map((m, i) => (
                  <div key={i} className={m.w === 'bot' ? s.balaoBot : s.balaoEu}>
                    {m.t}{m.zap && <> <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a></>}
                  </div>
                ))}
              </div>
              <div className={s.chips}>
                {ass.qs.map(([q, a]) => <button key={q} type="button" className={s.chip} onClick={() => perguntar(q, a)}>{q}</button>)}
              </div>
              <form className={s.chatForm} onSubmit={mandar}>
                <label htmlFor="c-msg" className={s.armadilha}>Escreva sua pergunta</label>
                <input id="c-msg" type="text" value={rascunho} onChange={(e) => setRascunho(e.target.value)} placeholder="Escreva sua pergunta" maxLength={200} />
                <button className={s.btnVerde}>Enviar</button>
              </form>
            </div>
          </div>
        </section>

        <section id="redes" className={`${s.caixa} ${s.secao}`}>
          <p className={s.sobre}>Redes e contato</p>
          <h2>Estamos onde você está</h2>
          <p className={s.apoio}>Acompanhe a igreja pelas redes, assista às lives e fale com o fundador. Toque no cartão para abrir.</p>
          <div className={s.redesGrade}>
            {REDES_ATIVAS.map((r, i) => (
              <a key={r.id} href={r.url} {...externo(r.url)} className={`${s.redeCard} ${s['r_' + r.id]}`} style={{ animationDelay: `${i * 70}ms` }}>
                <span className={s.redeIco}><IconeRede id={r.id} tamanho={28} /></span>
                <b className={s.serifa}>{r.nome}</b>
                <span className={s.redeTxt}>{r.texto}</span>
                <span className={s.redeAcao}>{r.rotulo} <i aria-hidden="true">→</i></span>
              </a>
            ))}
          </div>
        </section>

        <section id="perguntas" className={s.perguntas}>
          <p className={s.sobre}>Perguntas frequentes</p>
          <h2>Antes de entrar</h2>
          <div className={s.faq}>
            {FAQ.map(([q, a], i) => (
              <div key={q} className={s.faqItem}>
                <button type="button" className={s.faqBtn} onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i}>
                  <span>{q}</span><i aria-hidden="true">{faq === i ? '–' : '+'}</i>
                </button>
                {faq === i && <p>{a}</p>}
              </div>
            ))}
          </div>
        </section>
        <TerrasSecao embutido />
      </main>

      <footer className={s.rodape}>
        <div className={`${s.caixa} ${s.rodapeIn}`}>
          <div>
            <span className={`${s.tit} ${s.serifa}`}>Igreja Eco</span>
            <p style={{ fontSize: 15, maxWidth: 380 }}>Igreja virtual do canal Evangelho dos Pobres dos Alimentos Sagrados. Empresa em formação, ainda sem CNPJ.</p>
            <div className={s.redesRodape}>
              {REDES_ATIVAS.map((r) => (
                <a key={r.id} href={r.url} {...externo(r.url)} className={`${s.bolinha} ${s['r_' + r.id]}`} aria-label={r.nome} title={r.nome}><IconeRede id={r.id} /></a>
              ))}
            </div>
          </div>
          <div>
            <b>Contato</b>
            <p><a href={WHATSAPP}>WhatsApp (16) 99154-3663</a></p>
            <p><a href="mailto:ricardobelo1973@gmail.com">ricardobelo1973@gmail.com</a></p>
          </div>
          <div>
            <b>Outros projetos</b>
            <a href="/fazenda">E-books da fazenda ecológica</a>
            <a href="/projetos">Todos os projetos</a>
            <a href="/central">Negócios Rurais</a>
            <a href="/calcados/politicas">Políticas da loja de calçados</a>
            <a href="/admin/cursos">Painel admin</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

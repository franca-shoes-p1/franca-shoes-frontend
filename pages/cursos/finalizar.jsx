import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import QRCode from 'qrcode';
import s from '../../styles/curso.module.css';
import { Loja } from '../../lib/EscolaLoja';
import { useCarrinho, curso } from '../../lib/carrinhoCursos';
import { brl, zap } from '../../lib/cursos';

const CHECKS = [
  ['email', 'Conferi meu e-mail: é nele que vou receber o e-book.'],
  ['curso', 'Entendi que é material educativo, não é consultoria nem dá diploma do MEC.'],
  ['dados', 'Autorizo usar meu nome e e-mail para entregar o e-book e me atender.'],
];
const GUARDADO = 'pedido_escola';
const novoCodigo = () => 'EC' + Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, '0');

export default function Finalizar() {
  const carrinho = useCarrinho();
  const { itens, total, pronto } = carrinho;
  const [passo, setPasso] = useState(1);
  const [f, setF] = useState({ nome: '', email: '' });
  const [marcados, setMarcados] = useState({});
  const [pedido, setPedido] = useState(null);
  const [erro, setErro] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [auto, setAuto] = useState(null); // venda automática: { id, chave } + dados vindos do servidor

  // Volta ao pedido pelo link do e-mail ou depois de recarregar a página.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    let ref = q.get('p') && q.get('c') ? { id: q.get('p'), chave: q.get('c') } : null;
    try { ref = ref || JSON.parse(localStorage.getItem(GUARDADO) || 'null'); } catch (e) { /* sem armazenamento */ }
    if (ref) { setAuto(ref); setPasso(2); }
  }, []);

  // Pergunta ao servidor a cada 6 segundos até o pagamento ser confirmado e o e-book sair.
  useEffect(() => {
    if (!auto || (auto.pago && auto.entregue) || auto.status === 'cancelado' || auto.status === 'reembolsado') return undefined;
    let parar = false;
    let vezes = 0;
    let t;
    const ver = async () => {
      try {
        const r = await fetch(`/api/cursos/pedido?p=${encodeURIComponent(auto.id)}&c=${encodeURIComponent(auto.chave)}`);
        if (r.status === 404) { esquecer(); return; }
        if (r.ok) {
          const d = await r.json();
          const qr = d.copiaecola ? await QRCode.toDataURL(d.copiaecola, { width: 280, margin: 1 }) : '';
          if (parar) return;
          setAuto((a) => a && { ...a, ...d, qr });
          if (d.pago) {
            setPasso(3);
            try { localStorage.removeItem(GUARDADO); } catch (e) { /* ok */ }
          }
          if (d.pago && d.entregue) return;
        }
      } catch (e) { /* sem internet: tenta de novo */ }
      vezes += 1;
      if (!parar && vezes < 300) t = setTimeout(ver, 6000);
    };
    t = setTimeout(ver, auto.total ? 6000 : 0);
    return () => { parar = true; clearTimeout(t); };
  }, [auto?.id, auto?.pago, auto?.entregue, auto?.status]);

  function esquecer() {
    try { localStorage.removeItem(GUARDADO); } catch (e) { /* ok */ }
    window.history.replaceState(null, '', window.location.pathname);
    setAuto(null); setPedido(null); setCopiado(false); setPasso(1);
  }

  useEffect(() => { window.scrollTo(0, 0); }, [passo]);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim());
  const faltam = [f.nome.trim().length < 3 && 'o nome', !emailOk && 'um e-mail válido', CHECKS.some(([k]) => !marcados[k]) && 'marcar a lista'].filter(Boolean);

  async function gerar(e) {
    e.preventDefault();
    if (faltam.length) return;
    setOcupado(true);
    setErro('');
    try {
      const a = await fetch('/api/cursos/pedido', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ itens, nome: f.nome.trim(), email: f.email.trim() }) });
      const da = await a.json().catch(() => ({}));
      if (a.ok) {
        const ref = { id: da.id, chave: da.chave };
        try { localStorage.setItem(GUARDADO, JSON.stringify(ref)); } catch (e2) { /* ok */ }
        carrinho.limpar();
        setAuto(ref);
        setPasso(2);
        setOcupado(false);
        return;
      }
      if (!da.manual) throw new Error(da.erro || 'Não foi possível gerar o PIX. Tente de novo.');
      // Enquanto a venda automática não estiver configurada, segue pelo WhatsApp.
      const codigo = novoCodigo();
      const r = await fetch('/api/cursos/pix', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ itens, pedido: codigo }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.erro || 'Não foi possível gerar o PIX. Tente de novo.');
      const qr = d.pix ? await QRCode.toDataURL(d.pix.copiaecola, { width: 280, margin: 1 }) : '';
      setPedido({ codigo, total: d.total, pix: d.pix, qr, titulos: itens.map((i) => `${curso(i.slug).titulo} (${brl(i.valor)})`) });
      setPasso(2);
    } catch (err) {
      setErro(err.message);
    }
    setOcupado(false);
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(auto ? auto.copiaecola : pedido.pix.copiaecola);
      setCopiado(true);
    } catch (e) {
      setErro('Não consegui copiar. Selecione o código e copie.');
    }
  }

  const mensagem = pedido && zap(`Paz! Pedido ${pedido.codigo} na Escola da Igreja.\n${pedido.titulos.map((t) => '• ' + t).join('\n')}\nTotal: ${brl(pedido.total)}\nNome: ${f.nome.trim()}\nE-mail: ${f.email.trim()}\n${pedido.pix ? 'Já paguei o PIX e vou anexar o comprovante.' : 'Pode me enviar a chave PIX?'}`);

  const concluir = () => { carrinho.limpar(); setPasso(3); };

  return (
    <Loja titulo="Finalizar compra" passo={passo}>
      {auto && passo === 2 && (
        <div className={`${s.caixaBranca} ${s.centro}`}>
          {!auto.total ? <p>Carregando o seu pedido…</p> : auto.copiaecola && auto.status === 'aguardando' ? (
            <>
              <h1>Pague {brl(auto.total)} por PIX</h1>
              <p>Pedido <b>{auto.codigo}</b></p>
              <img src={auto.qr} width="280" height="280" alt="QR Code do PIX" />
              <textarea readOnly rows={3} value={auto.copiaecola} aria-label="PIX copia e cola" onFocus={(e) => e.target.select()} />
              <button type="button" className={s.borda} onClick={copiar}>{copiado ? '✓ Código copiado' : 'Copiar código PIX'}</button>
              <p role="status">⏳ Aguardando o pagamento. Esta tela muda sozinha.</p>
            </>
          ) : (
            <p>{auto.status === 'reembolsado' ? 'Este pagamento foi devolvido.' : auto.status === 'valor_divergente' ? 'O valor pago não confere. Fale conosco no WhatsApp.' : 'Este PIX venceu ou foi cancelado.'}</p>
          )}
          {erro && <p className={s.erro} role="alert">{erro}</p>}
          <button type="button" className={s.remover} onClick={esquecer}>Fazer um novo pedido</button>
        </div>
      )}

      {auto && passo === 3 && (
        <div className={`${s.caixaBranca} ${s.centro}`}>
          <span className={s.ok} aria-hidden="true">✓</span>
          <h1>Pagamento confirmado!</h1>
          <p>Pedido <b>{auto.codigo}</b></p>
          <p role="status">{auto.entregue ? `Enviamos o e-book para ${auto.email}. Olhe também a caixa de spam.` : `Estamos enviando o e-book para ${auto.email}. Você já pode baixar aqui.`}</p>
          {(auto.itens || []).map((i) => (
            <a key={i.slug} className={s.botao} href={`/api/cursos/baixar?p=${auto.id}&c=${auto.chave}&slug=${i.slug}`}>⬇ Baixar: {i.titulo}</a>
          ))}
          <Link href="/cursos">Voltar aos cursos</Link>
        </div>
      )}

      {!auto && passo === 1 && (!pronto ? <p>Carregando…</p> : itens.length === 0 ? (
        <div className={s.caixaBranca}><p>Seu carrinho está vazio.</p><Link className={s.botao} href="/cursos">Ver os cursos</Link></div>
      ) : (
        <div className={s.duas}>
          <form className={s.caixaBranca} onSubmit={gerar}>
            <h1>Seus dados</h1>
            <label className={s.campo}>Nome completo
              <input value={f.nome} onChange={(e) => setF({ ...f, nome: e.target.value })} autoComplete="name" maxLength={80} required />
            </label>
            <label className={s.campo}>E-mail
              <input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" maxLength={120} required />
            </label>
            <h2>Lista de conferência</h2>
            {CHECKS.map(([k, texto]) => (
              <label key={k} className={s.check}>
                <input type="checkbox" checked={!!marcados[k]} onChange={(e) => setMarcados({ ...marcados, [k]: e.target.checked })} />{texto}
              </label>
            ))}
            {erro && <p className={s.erro} role="alert">{erro}</p>}
            <button className={s.botao} disabled={ocupado || faltam.length > 0}>{ocupado ? 'Um instante…' : 'Ir para o pagamento →'}</button>
            {faltam.length > 0 && <p className={s.falta}>Falta: {faltam.join(', ')}.</p>}
            <Link href="/cursos/carrinho">← Voltar ao carrinho</Link>
          </form>
          <aside className={s.caixaBranca}>
            <h2>Resumo</h2>
            {itens.map((i) => <p key={i.slug} className={s.linha}><span>{curso(i.slug).titulo}</span><span>{brl(i.valor)}</span></p>)}
            <p className={`${s.linha} ${s.total}`}><span>Total</span><span>{brl(total)}</span></p>
          </aside>
        </div>
      ))}

      {!auto && passo === 2 && pedido && (
        <div className={`${s.caixaBranca} ${s.centro}`}>
          <h1>Pague {brl(pedido.total)} por PIX</h1>
          <p>Pedido <b>{pedido.codigo}</b></p>
          {pedido.pix ? (
            <>
              <img src={pedido.qr} width="280" height="280" alt="QR Code do PIX" />
              {pedido.pix.titular && <p>Confira no banco o nome: <b>{pedido.pix.titular}</b></p>}
              <textarea readOnly rows={3} value={pedido.pix.copiaecola} aria-label="PIX copia e cola" onFocus={(e) => e.target.select()} />
              <button type="button" className={s.borda} onClick={copiar}>{copiado ? '✓ Código copiado' : 'Copiar código PIX'}</button>
              <p>Depois de pagar, envie o pedido e o comprovante pelo WhatsApp.</p>
            </>
          ) : (
            <p>Envie o pedido pelo WhatsApp e eu respondo com a chave PIX.</p>
          )}
          {erro && <p className={s.erro} role="alert">{erro}</p>}
          <a className={s.botao} href={mensagem} target="_blank" rel="noopener noreferrer" onClick={concluir}>Enviar pelo WhatsApp</a>
          <button type="button" className={s.remover} onClick={() => setPasso(1)}>← Voltar aos dados</button>
        </div>
      )}

      {!auto && passo === 3 && pedido && (
        <div className={`${s.caixaBranca} ${s.centro}`}>
          <span className={s.ok} aria-hidden="true">✓</span>
          <h1>Falta só a confirmação</h1>
          <p>Pedido <b>{pedido.codigo}</b></p>
          <ul className={s.andamento}>
            <li>✓ Pedido montado</li>
            <li>○ Envie a mensagem no WhatsApp{pedido.pix ? ', com o comprovante' : ''}</li>
            <li>○ O pagamento é conferido</li>
            <li>○ O e-book chega em {f.email.trim()}</li>
          </ul>
          <a className={s.borda} href={mensagem} target="_blank" rel="noopener noreferrer">Abrir o WhatsApp de novo</a>
          <Link href="/cursos">Voltar aos cursos</Link>
        </div>
      )}
    </Loja>
  );
}

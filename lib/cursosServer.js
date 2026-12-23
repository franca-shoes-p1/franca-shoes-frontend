// SERVIDOR da Escola da Igreja: pagamento (Mercado Pago), entrega do e-book por e-mail e avisos no Telegram.
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import { sb, UUID } from './varejoServer';
import { CURSOS, brl, WHATS } from './cursos';

export const novaChave = () => crypto.randomBytes(16).toString('hex');
export const novoCodigo = () => 'EC' + crypto.randomBytes(4).toString('hex').toUpperCase().slice(0, 6);
const SITES = ['www.igreja.eco.br', 'igreja.eco.br'];
export const base = (req) => 'https://' + (SITES.includes(req.headers.host) ? req.headers.host : SITES[0]);
export const titulo = (slug) => (CURSOS.find((c) => c.slug === slug) || {}).titulo || slug;
export const emailPronto = () => !!(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);

export async function telegram(texto) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return false;
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 4000);
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: c.signal,
      body: JSON.stringify({ chat_id: chat, text: String(texto).slice(0, 3500) }),
    });
    return r.ok;
  } catch (e) { return false; }
  finally { clearTimeout(t); }
}

export async function mp(caminho, init = {}) {
  const r = await fetch('https://api.mercadopago.com' + caminho, {
    ...init,
    headers: { Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`, 'Content-Type': 'application/json', ...(init.headers || {}) },
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`mercado pago ${r.status}: ${d.message || ''}`);
  return d;
}

export const arquivosGuardados = () => sb('cursos_arquivos?select=slug,nome,atualizado_em');

export async function acharPedido(id) {
  if (!UUID.test(String(id || ''))) return null;
  const [p] = await sb(`cursos_pedidos?select=*&id=eq.${id}`);
  return p || null;
}

// Altera só se o filtro ainda valer: garante que cada aviso e cada envio aconteçam uma única vez.
export const mudar = (id, filtro, dados) =>
  sb(`cursos_pedidos?id=eq.${id}${filtro}`, { method: 'PATCH', body: JSON.stringify(dados) });

export function carteiro() {
  return nodemailer.createTransport({
    host: 'smtp.gmail.com', port: 465, secure: true,
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD.replace(/\s/g, '') },
    connectionTimeout: 8000, socketTimeout: 12000,
  });
}

export async function anexos(slugs) {
  const lista = await sb(`cursos_arquivos?select=slug,nome,base64&slug=in.(${slugs.join(',')})`);
  if (lista.length !== slugs.length) throw new Error('falta o PDF de um curso no painel');
  return lista.map((a) => ({ filename: a.nome, content: Buffer.from(a.base64, 'base64'), contentType: 'application/pdf' }));
}

export async function entregar(pedido, site, { forcar = false } = {}) {
  if (!pedido.pago_em || pedido.status === 'reembolsado') return false;
  if (pedido.entregue_em && !forcar) return true;
  const limite = new Date(Date.now() - 120000).toISOString();
  const trava = forcar ? '' : `&or=(enviando_em.is.null,enviando_em.lt.${limite})&entregue_em=is.null`;
  const [meu] = await mudar(pedido.id, trava, { enviando_em: new Date().toISOString() });
  if (!meu) return false;
  try {
    const slugs = meu.itens.map((i) => i.slug);
    const link = `${site}/cursos/finalizar?p=${meu.id}&c=${meu.chave}`;
    await carteiro().sendMail({
      from: `"Escola da Igreja" <${process.env.GMAIL_USER}>`,
      to: meu.email,
      replyTo: process.env.GMAIL_USER,
      subject: `Seu e-book: pedido ${meu.codigo}`,
      text: `Paz, ${meu.nome}!\n\nRecebemos o seu pagamento de ${brl(meu.total)}. O e-book vai em anexo:\n${slugs.map((s) => '- ' + titulo(s)).join('\n')}\n\nVocê também pode baixar por este link (é só seu):\n${link}\n\nDúvidas: WhatsApp +${WHATS}. Você pode desistir da compra em até 7 dias.\n\nEscola da Igreja`,
      attachments: await anexos(slugs),
    });
    await mudar(meu.id, '', { entregue_em: new Date().toISOString(), enviando_em: null, erro_envio: null, status: 'entregue' });
    await telegram(`📨 E-book enviado\nPedido ${meu.codigo}\nPara: ${meu.email}`);
    return true;
  } catch (e) {
    console.error('cursos/entregar', e.message);
    // A trava fica: a próxima tentativa automática é só daqui a 2 minutos.
    await mudar(meu.id, '', { erro_envio: e.message.slice(0, 200) });
    if (meu.erro_envio !== e.message.slice(0, 200)) await telegram(`⚠️ Pago, mas o e-mail NÃO saiu\nPedido ${meu.codigo} (${meu.email})\nMotivo: ${e.message.slice(0, 200)}\nAbra ${site}/admin/cursos e clique em Reenviar.`);
    return false;
  }
}

// Consulta o Mercado Pago (a única fonte em que confiamos) e faz o pedido andar.
export async function processar(mpId, site) {
  const pg = await mp(`/v1/payments/${mpId}`);
  let p = await acharPedido(pg.external_reference);
  if (!p || String(p.mp_id) !== String(pg.id)) return null;
  const resumo = `Pedido ${p.codigo}\n${brl(p.total)}\n${p.nome} <${p.email}>`;
  if (pg.status === 'approved') {
    if (Number(pg.transaction_amount) < Number(p.total) - 0.01) {
      const [m] = await mudar(p.id, '&status=neq.valor_divergente', { status: 'valor_divergente' });
      if (m) await telegram(`⚠️ Valor pago diferente do pedido. Nada foi enviado.\n${resumo}`);
      return m || p;
    }
    const [novo] = await mudar(p.id, '&pago_em=is.null', { status: 'pago', pago_em: new Date().toISOString() });
    if (novo) await telegram(`💰 Pagamento aprovado\n${resumo}`);
    p = await acharPedido(p.id);
    await entregar(p, site);
  } else if (['refunded', 'charged_back'].includes(pg.status)) {
    const [m] = await mudar(p.id, '&status=neq.reembolsado', { status: 'reembolsado' });
    if (m) await telegram(`↩️ Pagamento devolvido. O download foi bloqueado.\n${resumo}`);
  } else if (['cancelled', 'rejected'].includes(pg.status)) {
    const [m] = await mudar(p.id, '&status=eq.aguardando', { status: 'cancelado' });
    if (m) await telegram(`⌛ PIX vencido ou cancelado, sem pagamento\n${resumo}`);
  }
  return acharPedido(p.id);
}

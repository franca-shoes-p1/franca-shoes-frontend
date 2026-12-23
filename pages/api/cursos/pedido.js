// POST: cria o pedido e o PIX no Mercado Pago. GET: o site pergunta se já foi pago.
import { sb } from '../../../lib/varejoServer';
import { CURSOS, brl } from '../../../lib/cursos';
import { mp, processar, acharPedido, arquivosGuardados, telegram, novaChave, novoCodigo, base, titulo, emailPronto } from '../../../lib/cursosServer';

const manual = (res) => res.status(503).json({ manual: true, erro: 'Pagamento automático ainda não configurado.' });

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      let p = await acharPedido(req.query.p);
      if (!p || p.chave !== String(req.query.c || '')) return res.status(404).json({ erro: 'Pedido não encontrado.' });
      if (p.mp_id && (p.status === 'aguardando' || (p.pago_em && !p.entregue_em))) p = (await processar(p.mp_id, base(req))) || p;
      return res.json({
        codigo: p.codigo, total: Number(p.total), email: p.email, status: p.status,
        pago: !!p.pago_em && p.status !== 'reembolsado', entregue: !!p.entregue_em,
        itens: p.itens.map((i) => ({ slug: i.slug, titulo: titulo(i.slug) })),
        copiaecola: p.pago_em ? '' : p.pix_copiaecola || '',
      });
    }
    if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });

    const b = req.body || {};
    const nome = String(b.nome || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    const email = String(b.email || '').trim().toLowerCase().slice(0, 120);
    if (nome.length < 3 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(email)) return res.status(400).json({ erro: 'Confira o nome e o e-mail.' });
    if (!Array.isArray(b.itens) || !b.itens.length || b.itens.length > 20) return res.status(400).json({ erro: 'Carrinho vazio.' });
    const itens = [];
    for (const i of b.itens) {
      const c = CURSOS.find((x) => x.slug === (i && i.slug) && x.disponivel);
      const v = Number(i && i.valor);
      if (!c || itens.some((x) => x.slug === c.slug) || !(v >= c.preco && v <= 1000)) return res.status(400).json({ erro: 'Pedido inválido.' });
      itens.push({ slug: c.slug, valor: Math.round(v * 100) / 100 });
    }
    const total = Math.round(itens.reduce((t, i) => t + i.valor * 100, 0)) / 100;

    // Só cobra sozinho se tudo o que é preciso para entregar estiver pronto.
    if (!process.env.MP_ACCESS_TOKEN || !emailPronto()) return manual(res);
    let prontos;
    try { prontos = (await arquivosGuardados()).map((a) => a.slug); } catch (e) { return manual(res); }
    if (itens.some((i) => !prontos.includes(i.slug))) return manual(res);

    const hora = new Date(Date.now() - 3600000).toISOString();
    const abertos = await sb(`cursos_pedidos?select=email&status=eq.aguardando&criado_em=gt.${hora}&limit=60`);
    if (abertos.length >= 60 || abertos.filter((x) => x.email === email).length >= 5) return res.status(429).json({ erro: 'Muitos pedidos em aberto. Tente de novo mais tarde.' });

    const [p] = await sb('cursos_pedidos', { method: 'POST', body: JSON.stringify({ codigo: novoCodigo(), chave: novaChave(), nome, email, itens, total }) });
    const pg = await mp('/v1/payments', {
      method: 'POST',
      headers: { 'X-Idempotency-Key': p.id },
      body: JSON.stringify({
        transaction_amount: total,
        description: `Escola da Igreja - pedido ${p.codigo}`,
        payment_method_id: 'pix',
        payer: { email, first_name: nome.split(' ')[0] },
        external_reference: p.id,
        notification_url: `${base(req)}/api/cursos/webhook`,
      }),
    });
    const t = (pg.point_of_interaction || {}).transaction_data || {};
    if (!t.qr_code) throw new Error('mercado pago sem QR Code');
    await sb(`cursos_pedidos?id=eq.${p.id}`, { method: 'PATCH', body: JSON.stringify({ mp_id: String(pg.id), pix_copiaecola: t.qr_code }) });
    await telegram(`🛒 Novo pedido ${p.codigo} (aguardando PIX)\n${itens.map((i) => '• ' + titulo(i.slug)).join('\n')}\nTotal: ${brl(total)}\n${nome} <${email}>`);
    return res.json({ id: p.id, chave: p.chave });
  } catch (e) {
    console.error('cursos/pedido', e.message);
    if (req.method === 'POST') await telegram(`⚠️ Falha ao gerar um PIX no site\n${e.message.slice(0, 200)}`);
    return res.status(500).json({ erro: 'Não foi possível gerar o pagamento agora. Tente de novo.' });
  }
}

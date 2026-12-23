// Aviso do Mercado Pago. Usamos só o número do pagamento e conferimos tudo direto no Mercado Pago.
import { processar, base } from '../../../lib/cursosServer';

export default async function handler(req, res) {
  if (req.method !== 'POST' && req.method !== 'GET') return res.status(405).end();
  const tipo = req.query.type || req.query.topic || req.body?.type;
  const id = String(req.query['data.id'] || req.query.id || req.body?.data?.id || '').replace(/\D/g, '');
  if (tipo !== 'payment' || !id || !process.env.MP_ACCESS_TOKEN) return res.status(200).json({ ok: true });
  try {
    const p = await processar(id, base(req));
    // Pago e ainda sem entrega: responde erro para o Mercado Pago avisar de novo mais tarde.
    if (p && p.status === 'pago' && !p.entregue_em) return res.status(500).json({ ok: false });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('cursos/webhook', e.message);
    return res.status(500).json({ ok: false });
  }
}

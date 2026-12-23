// Download do e-book: só com o link secreto de um pedido pago.
import { acharPedido, anexos, mudar, telegram } from '../../../lib/cursosServer';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const p = await acharPedido(req.query.p);
    const slug = String(req.query.slug || '');
    if (!p || p.chave !== String(req.query.c || '') || !p.pago_em || p.status === 'reembolsado' || !p.itens.some((i) => i.slug === slug)) {
      return res.status(403).send('Link inválido ou pagamento não confirmado.');
    }
    const [arq] = await anexos([slug]);
    const [primeiro] = await mudar(p.id, '&baixado_em=is.null', { baixado_em: new Date().toISOString() });
    if (primeiro) await telegram(`⬇️ O comprador baixou o e-book\nPedido ${p.codigo}`);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${slug}.pdf"`);
    return res.send(arq.content);
  } catch (e) {
    console.error('cursos/baixar', e.message);
    return res.status(500).send('Não foi possível baixar agora. Tente de novo.');
  }
}

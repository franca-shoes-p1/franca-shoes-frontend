// Monta o PIX "copia e cola" do pedido de cursos, com a chave salva em /admin/revendedores (aba "Meu PIX").
// O valor é conferido aqui no servidor, a partir de lib/cursos.js. Nenhum dado do cliente chega a esta rota.
import { lerConfig } from '../../../lib/revendedoresServer';
import { pixCopiaECola } from '../../../lib/pixCopiaCola';
import { CURSOS } from '../../../lib/cursos';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });
  const { itens, pedido } = req.body || {};
  if (!Array.isArray(itens) || !itens.length || itens.length > 20 || !/^EC[A-Z0-9]{6}$/.test(String(pedido))) {
    return res.status(400).json({ erro: 'Pedido inválido.' });
  }
  let total = 0;
  const vistos = new Set();
  for (const i of itens) {
    const c = CURSOS.find((x) => x.slug === (i && i.slug) && x.disponivel);
    const v = Number(i && i.valor);
    if (!c || vistos.has(c.slug) || !(v >= c.preco && v <= 1000)) return res.status(400).json({ erro: 'Pedido inválido.' });
    vistos.add(c.slug);
    total += Math.round(v * 100);
  }
  total /= 100;
  try {
    const cfg = await lerConfig();
    if (!cfg.pix_chave) return res.json({ total, pix: null });
    const copiaecola = pixCopiaECola({ tipo: cfg.pix_tipo || 'cpf', chave: cfg.pix_chave, nome: cfg.pix_nome || 'ESCOLA DA IGREJA', cidade: 'FRANCA', valor: total, txid: pedido });
    return res.json({ total, pix: { copiaecola, titular: cfg.pix_nome || '' } });
  } catch (e) {
    console.error('cursos/pix', e.message);
    return res.json({ total, pix: null });
  }
}

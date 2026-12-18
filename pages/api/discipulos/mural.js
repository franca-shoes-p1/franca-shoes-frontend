// Mural dos discípulos: só discípulos escrevem. O dono pode esconder posts em /admin/discipulos.
import { sb } from '../../../lib/varejoServer';
import { discipuloLogado, ehDiscipulo, limitar, txt } from '../../../lib/discipulosServer';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const perfil = await discipuloLogado(req);
  if (!perfil) return res.status(401).json({ erro: 'Entre na sua conta.' });
  if (!ehDiscipulo(perfil)) return res.status(403).json({ erro: 'O mural é só para discípulos aprovados.' });
  const c = req.body && typeof req.body === 'object' ? req.body : {};
  try {
    if (req.method === 'POST') {
      if (limitar('mural:' + perfil.id, 8, 10)) return res.status(429).json({ erro: 'Muitas mensagens seguidas. Aguarde um pouco.' });
      const texto = txt(c.texto, 1000);
      if (!texto) return res.status(400).json({ erro: 'Escreva alguma coisa.' });
      await sb('igreja_mural', { method: 'POST', body: JSON.stringify({ autor_id: perfil.id, texto }) });
      return res.json({ ok: true });
    }
    if (req.method === 'DELETE') {
      const id = parseInt(c.id, 10);
      if (!Number.isInteger(id)) return res.status(400).json({ erro: 'Post inválido.' });
      await sb(`igreja_mural?id=eq.${id}&autor_id=eq.${perfil.id}`, { method: 'DELETE' });
      return res.json({ ok: true });
    }
    return res.status(405).json({ erro: 'Método não permitido.' });
  } catch (e) {
    console.error('discipulos/mural', e.message);
    return res.status(500).json({ erro: 'Não foi possível concluir agora.' });
  }
}

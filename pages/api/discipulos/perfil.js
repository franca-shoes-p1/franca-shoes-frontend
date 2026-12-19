// Atualiza o próprio perfil. Papel e status só o dono muda (em /admin/discipulos).
import { sb } from '../../../lib/varejoServer';
import { avisar } from '../../../lib/avisar';
import { discipuloLogado, hashSenha, senhaConfere, txt, CAMPOS_PERFIL } from '../../../lib/discipulosServer';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });
  const perfil = await discipuloLogado(req);
  if (!perfil) return res.status(401).json({ erro: 'Entre na sua conta.' });
  const c = req.body && typeof req.body === 'object' ? req.body : {};
  try {
    // Troca de senha: pede a senha atual.
    if (c.senha_nova !== undefined) {
      const nova = String(c.senha_nova || '');
      if (nova.length < 8 || nova.length > 100) return res.status(400).json({ erro: 'A senha nova precisa ter de 8 a 100 caracteres.' });
      const [p] = await sb(`igreja_perfis?id=eq.${perfil.id}&select=senha_hash&limit=1`);
      if (!p || !(await senhaConfere(String(c.senha_atual || ''), p.senha_hash))) return res.status(400).json({ erro: 'A senha atual não confere.' });
      await sb(`igreja_perfis?id=eq.${perfil.id}`, { method: 'PATCH', body: JSON.stringify({ senha_hash: await hashSenha(nova) }) });
      return res.json({ ok: true });
    }
    const campos = {};
    if (c.nome !== undefined) { const n = txt(c.nome, 80); if (n.length < 2) return res.status(400).json({ erro: 'Informe o seu nome.' }); campos.nome = n; }
    if (c.cidade !== undefined) campos.cidade = txt(c.cidade, 80) || null;
    if (c.estado !== undefined) campos.estado = txt(c.estado, 2).toUpperCase() || null;
    if (c.whatsapp !== undefined) campos.whatsapp = txt(c.whatsapp, 30).replace(/[^\d+()\- ]/g, '') || null;
    if (c.bio !== undefined) campos.bio = txt(c.bio, 300) || null;
    if (c.visivel_no_quadro !== undefined) campos.visivel_no_quadro = c.visivel_no_quadro === true;
    if (c.quer_ser_discipulo !== undefined) campos.quer_ser_discipulo = c.quer_ser_discipulo === true;
    if (!Object.keys(campos).length) return res.status(400).json({ erro: 'Nada para alterar.' });
    const [novo] = await sb(`igreja_perfis?id=eq.${perfil.id}&select=${CAMPOS_PERFIL}`, { method: 'PATCH', body: JSON.stringify(campos) });
    if (campos.quer_ser_discipulo === true && !perfil.quer_ser_discipulo && perfil.papel === 'inscrito') {
      try { await avisar(`✋ ${novo.nome} pediu para ser discípulo. Aprove em /admin/discipulos`); } catch (e) { /* opcional */ }
    }
    return res.json({ ok: true, perfil: novo });
  } catch (e) {
    console.error('discipulos/perfil', e.message);
    return res.status(500).json({ erro: 'Não foi possível salvar agora.' });
  }
}

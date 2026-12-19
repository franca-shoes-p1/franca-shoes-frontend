// Entrar na área de discípulos: e-mail + senha.
import { sb } from '../../../lib/varejoServer';
import { criarCookieDiscipulo, emailValido, ipDe, limitar, senhaConfere, txt } from '../../../lib/discipulosServer';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });
  if (limitar('ent:' + ipDe(req), 10, 10)) return res.status(429).json({ erro: 'Muitas tentativas. Aguarde alguns minutos.' });
  const c = req.body && typeof req.body === 'object' ? req.body : {};
  const email = txt(c.email, 120).toLowerCase();
  const senha = String(c.senha || '').slice(0, 100);
  const nao = { erro: 'E-mail ou senha incorretos.' };
  if (!emailValido(email) || !senha) return res.status(401).json(nao);
  try {
    const [p] = await sb(`igreja_perfis?email=eq.${encodeURIComponent(email)}&select=id,senha_hash,status&limit=1`);
    if (!p || !(await senhaConfere(senha, p.senha_hash))) return res.status(401).json(nao);
    if (p.status !== 'ativo') return res.status(403).json({ erro: 'Este acesso está suspenso. Fale com o fundador pelo WhatsApp.' });
    sb(`igreja_perfis?id=eq.${p.id}`, { method: 'PATCH', body: JSON.stringify({ ultimo_acesso: new Date().toISOString() }) }).catch(() => {});
    res.setHeader('Set-Cookie', criarCookieDiscipulo(p.id));
    return res.json({ ok: true });
  } catch (e) {
    console.error('discipulos/entrar', e.message);
    return res.status(500).json({ erro: 'Não foi possível entrar agora. Tente de novo.' });
  }
}

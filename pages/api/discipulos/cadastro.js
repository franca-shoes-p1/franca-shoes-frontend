// Cadastro de inscrito na área de discípulos. Cria a conta, já entra e avisa o dono (Telegram, via n8n).
import { sb } from '../../../lib/varejoServer';
import { avisar } from '../../../lib/avisar';
import { criarCookieDiscipulo, emailValido, hashSenha, ipDe, limitar, txt } from '../../../lib/discipulosServer';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });
  const c = req.body && typeof req.body === 'object' ? req.body : {};
  if (c.site) return res.json({ ok: true }); // campo-armadilha para robôs
  if (limitar('cad:' + ipDe(req), 6, 30)) return res.status(429).json({ erro: 'Muitas tentativas. Tente de novo em alguns minutos.' });

  const nome = txt(c.nome, 80);
  const email = txt(c.email, 120).toLowerCase();
  const senha = String(c.senha || '');
  if (nome.length < 2) return res.status(400).json({ erro: 'Informe o seu nome.' });
  if (!emailValido(email)) return res.status(400).json({ erro: 'Informe um e-mail válido.' });
  if (senha.length < 8 || senha.length > 100) return res.status(400).json({ erro: 'A senha precisa ter de 8 a 100 caracteres.' });
  if (c.aceite !== true) return res.status(400).json({ erro: 'Para criar a conta, aceite o uso dos seus dados pela comunidade.' });

  try {
    const [existe] = await sb(`igreja_perfis?email=eq.${encodeURIComponent(email)}&select=id&limit=1`);
    if (existe) return res.status(409).json({ erro: 'Este e-mail já tem cadastro. Entre com a sua senha.' });
    const [perfil] = await sb('igreja_perfis', {
      method: 'POST',
      body: JSON.stringify({ nome, email, senha_hash: await hashSenha(senha), quer_ser_discipulo: c.quer_ser_discipulo === true, origem: 'site' }),
    });
    try {
      await avisar(`🙏 Novo inscrito na área de discípulos\n\n${nome} · ${email}${c.quer_ser_discipulo === true ? '\n✋ Pediu para ser discípulo: aprove em /admin/discipulos' : ''}`);
    } catch (e) { /* o aviso é opcional */ }
    res.setHeader('Set-Cookie', criarCookieDiscipulo(perfil.id));
    return res.json({ ok: true });
  } catch (e) {
    console.error('discipulos/cadastro', e.message);
    return res.status(500).json({ erro: 'Não foi possível criar a conta agora. Tente de novo.' });
  }
}

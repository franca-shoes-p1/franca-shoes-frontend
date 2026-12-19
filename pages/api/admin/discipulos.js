// Painel do dono: aprova discípulos, define cargos, publica avisos, esconde posts do mural e gera senha provisória.
import { exigirAdmin } from '../../../lib/adminAuth';
import { sb } from '../../../lib/varejoServer';
import { hashSenha, senhaProvisoria, txt, CAMPOS_PERFIL } from '../../../lib/discipulosServer';

const PAPEIS = ['inscrito', 'discipulo', 'assistente'];

async function listar(extra = {}) {
  const [perfis, avisos, mural] = await Promise.all([
    sb(`igreja_perfis?select=${CAMPOS_PERFIL},ultimo_acesso&order=criado_em.desc&limit=500`).catch(() => null),
    sb('igreja_avisos?select=*&order=criado_em.desc&limit=50').catch(() => []),
    sb('igreja_mural?select=id,texto,oculto,criado_em,autor:igreja_perfis(nome)&order=criado_em.desc&limit=60').catch(() => []),
  ]);
  if (perfis === null) return { semSql: true };
  return { perfis, avisos, mural, ...extra };
}

export default async function handler(req, res) {
  if (!exigirAdmin(req, res)) return;
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') return res.json(await listar());
    if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });
    const b = req.body || {};
    const id = String(b.id || '');
    switch (b.acao) {
      case 'papel': {
        if (!PAPEIS.includes(b.papel)) return res.status(400).json({ erro: 'Papel inválido.' });
        const campos = { papel: b.papel };
        if (b.papel !== 'inscrito') { campos.aprovado_em = new Date().toISOString(); campos.quer_ser_discipulo = false; }
        await sb(`igreja_perfis?id=eq.${encodeURIComponent(id)}&papel=neq.admin`, { method: 'PATCH', body: JSON.stringify(campos) });
        return res.json(await listar());
      }
      case 'status': {
        if (!['ativo', 'suspenso'].includes(b.status)) return res.status(400).json({ erro: 'Status inválido.' });
        await sb(`igreja_perfis?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ status: b.status }) });
        return res.json(await listar());
      }
      case 'senha': {
        const nova = senhaProvisoria();
        await sb(`igreja_perfis?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ senha_hash: await hashSenha(nova) }) });
        return res.json(await listar({ senhaProvisoria: { id, senha: nova } }));
      }
      case 'aviso': {
        const titulo = txt(b.titulo, 120);
        const texto = txt(b.texto, 2000);
        if (!titulo || !texto) return res.status(400).json({ erro: 'Preencha o título e o texto do aviso.' });
        await sb('igreja_avisos', { method: 'POST', body: JSON.stringify({ titulo, texto, so_discipulos: b.so_discipulos === true, fixado: b.fixado === true }) });
        return res.json(await listar());
      }
      case 'apagarAviso': {
        await sb(`igreja_avisos?id=eq.${parseInt(b.id, 10)}`, { method: 'DELETE' });
        return res.json(await listar());
      }
      case 'ocultar': {
        await sb(`igreja_mural?id=eq.${parseInt(b.id, 10)}`, { method: 'PATCH', body: JSON.stringify({ oculto: b.oculto === true }) });
        return res.json(await listar());
      }
      default:
        return res.status(400).json({ erro: 'Ação inválida.' });
    }
  } catch (e) {
    console.error('admin/discipulos', e.message);
    return res.status(500).json({ erro: 'Não foi possível concluir: ' + String(e.message).replace(/^db:\s*/, '').slice(0, 160) });
  }
}

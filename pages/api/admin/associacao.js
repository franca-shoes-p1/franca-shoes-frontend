// Painel do dono: acompanha as inscrições da associação.
import { exigirAdmin } from '../../../lib/adminAuth';
import { sb, txt } from '../../../lib/varejoServer';
import { ETAPAS } from '../../../lib/associacao';

const UUID = /^[0-9a-f-]{36}$/i;
const listar = async () => ({ lista: await sb('associacao_candidatos?select=*&order=criado_em.desc&limit=1000') });

export default async function handler(req, res) {
  if (!exigirAdmin(req, res)) return;
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') return res.json(await listar());
    if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });
    const b = req.body || {};
    if (!UUID.test(String(b.id || ''))) return res.status(400).json({ erro: 'Inscrição inválida.' });
    const alvo = `associacao_candidatos?id=eq.${b.id}`;
    if (b.acao === 'etapa' && ETAPAS.some(([e]) => e === b.etapa)) await sb(alvo, { method: 'PATCH', body: JSON.stringify({ etapa: b.etapa }) });
    else if (b.acao === 'anotar') await sb(alvo, { method: 'PATCH', body: JSON.stringify({ anotacoes: txt(b.anotacoes, 1000) }) });
    else if (b.acao === 'apagar') await sb(alvo, { method: 'DELETE' });
    else return res.status(400).json({ erro: 'Ação inválida.' });
    return res.json(await listar());
  } catch (e) {
    console.error('admin/associacao', e.message);
    return res.status(500).json({ erro: 'Falha no banco. Confira se o SQL supabase-associacao.sql foi rodado.' });
  }
}

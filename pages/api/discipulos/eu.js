// Painel do discípulo: perfil, avisos e (para discípulos) mural e quadro.
import { sb } from '../../../lib/varejoServer';
import { discipuloLogado, ehDiscipulo } from '../../../lib/discipulosServer';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const perfil = await discipuloLogado(req);
  if (!perfil) return res.json({ logado: false });
  const disc = ehDiscipulo(perfil);
  const lista = async (caminho) => { try { return await sb(caminho); } catch (e) { return []; } };
  const avisos = await lista(`igreja_avisos?${disc ? '' : 'so_discipulos=eq.false&'}select=id,titulo,texto,so_discipulos,fixado,criado_em&order=fixado.desc,criado_em.desc&limit=30`);
  let mural = [];
  let quadro = [];
  if (disc) {
    const posts = await lista('igreja_mural?oculto=eq.false&select=id,texto,criado_em,autor_id,autor:igreja_perfis(nome,cidade)&order=criado_em.desc&limit=50');
    mural = posts.map((p) => ({ id: p.id, texto: p.texto, criado_em: p.criado_em, nome: p.autor ? p.autor.nome : 'Discípulo', cidade: p.autor ? p.autor.cidade : null, meu: p.autor_id === perfil.id }));
    quadro = await lista('igreja_perfis?status=eq.ativo&visivel_no_quadro=eq.true&papel=in.(discipulo,assistente,admin)&select=id,nome,cidade,estado,bio,papel&order=nome.asc&limit=300');
  }
  return res.json({ logado: true, perfil, avisos, mural, quadro });
}

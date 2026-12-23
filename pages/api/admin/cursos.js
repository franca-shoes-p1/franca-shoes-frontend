// Painel dos cursos: conferir a configuração, enviar o PDF, testar avisos e reenviar e-books.
import { exigirAdmin } from '../../../lib/adminAuth';
import { sb } from '../../../lib/varejoServer';
import { CURSOS } from '../../../lib/cursos';
import { telegram, carteiro, anexos, acharPedido, processar, entregar, arquivosGuardados, base, emailPronto } from '../../../lib/cursosServer';

export const config = { api: { bodyParser: { sizeLimit: '4mb' } } };

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!exigirAdmin(req, res)) return;
  const bad = (m) => res.status(400).json({ erro: m });
  try {
    if (req.method === 'GET') {
      let arquivos = [], pedidos = [], tabelas = true;
      try {
        arquivos = await arquivosGuardados();
        pedidos = await sb('cursos_pedidos?select=id,criado_em,codigo,nome,email,total,status,entregue_em,erro_envio&order=criado_em.desc&limit=50');
      } catch (e) { tabelas = false; }
      return res.json({
        tabelas, arquivos, pedidos,
        mercadopago: !!process.env.MP_ACCESS_TOKEN,
        email: emailPronto(),
        bot: !!process.env.TELEGRAM_BOT_TOKEN,
        chat: !!process.env.TELEGRAM_CHAT_ID,
        cursos: CURSOS.filter((c) => c.disponivel).map((c) => ({ slug: c.slug, titulo: c.titulo })),
      });
    }
    if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });
    const c = req.body || {};

    if (c.acao === 'arquivo') {
      const curso = CURSOS.find((x) => x.slug === c.slug && x.disponivel);
      const b64 = String(c.base64 || '');
      if (!curso || !b64.startsWith('JVBER')) return bad('Escolha um arquivo PDF.');
      if (b64.length > 3500000) return bad('PDF grande demais (máximo 2,5 MB).');
      await sb('cursos_arquivos?on_conflict=slug', {
        method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify({ slug: curso.slug, nome: curso.slug + '.pdf', base64: b64, atualizado_em: new Date().toISOString() }),
      });
      return res.json({ aviso: 'PDF guardado.' });
    }
    if (c.acao === 'achar_chat') {
      if (!process.env.TELEGRAM_BOT_TOKEN) return bad('Primeiro cadastre TELEGRAM_BOT_TOKEN na Vercel e refaça o deploy.');
      const r = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/getUpdates`).then((x) => x.json());
      if (!r.ok) return bad('O Telegram recusou o token do robô: ' + (r.description || ''));
      const chats = [...new Map(r.result.map((u) => u.message?.chat).filter((x) => x && x.type === 'private').map((x) => [x.id, x.first_name])).entries()];
      if (!chats.length) return bad('Nenhuma mensagem encontrada. Abra o seu robô no Telegram, envie "oi" e tente de novo.');
      return res.json({ aviso: 'TELEGRAM_CHAT_ID: ' + chats.map(([id, n]) => `${id} (${n})`).join(', ') });
    }
    if (c.acao === 'testar_telegram') {
      return (await telegram('✅ Teste: os avisos da Escola da Igreja estão funcionando.'))
        ? res.json({ aviso: 'Mensagem enviada. Olhe o Telegram.' }) : bad('Não enviou. Confira TELEGRAM_BOT_TOKEN e TELEGRAM_CHAT_ID.');
    }
    if (c.acao === 'testar_email') {
      if (!emailPronto()) return bad('Falta GMAIL_USER ou GMAIL_APP_PASSWORD na Vercel.');
      const arquivos = await arquivosGuardados();
      await carteiro().sendMail({
        from: `"Escola da Igreja" <${process.env.GMAIL_USER}>`, to: process.env.GMAIL_USER,
        subject: 'Teste de entrega do e-book', text: 'Se o PDF veio em anexo, a entrega está funcionando.',
        attachments: arquivos.length ? await anexos(arquivos.map((a) => a.slug)) : [],
      });
      return res.json({ aviso: 'E-mail de teste enviado para o seu Gmail.' });
    }
    if (c.acao === 'reenviar') {
      let p = await acharPedido(c.id);
      if (!p) return bad('Pedido não encontrado.');
      if (!p.pago_em && p.mp_id) p = (await processar(p.mp_id, base(req))) || p;
      if (!p.pago_em) return bad('O Mercado Pago ainda não confirmou o pagamento deste pedido.');
      return (await entregar(p, base(req), { forcar: true })) ? res.json({ aviso: 'E-book enviado.' }) : bad('Não enviou. Veja o motivo na lista.');
    }
    return bad('Ação desconhecida.');
  } catch (e) {
    console.error('admin/cursos', e.message);
    return res.status(500).json({ erro: e.message.slice(0, 200) });
  }
}

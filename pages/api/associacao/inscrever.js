// Recebe a inscrição da associação e avisa o dono (Telegram, via n8n).
import { sb, txt } from '../../../lib/varejoServer';
import { avisar } from '../../../lib/avisar';
import { ipDe, limitar } from '../../../lib/discipulosServer';
import { ESTADOS, AREAS, INTERNET } from '../../../lib/associacao';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });
  const c = req.body && typeof req.body === 'object' ? req.body : {};
  if (c.site) return res.json({ ok: true }); // campo-armadilha para robôs
  if (limitar('assoc:' + ipDe(req), 6, 30)) return res.status(429).json({ erro: 'Muitas tentativas. Tente de novo em alguns minutos.' });

  const nome = txt(c.nome, 80);
  let whatsapp = String(c.whatsapp || '').replace(/\D/g, '');
  if (whatsapp.length === 10 || whatsapp.length === 11) whatsapp = '55' + whatsapp;
  const estado = String(c.estado || '');
  const municipio = txt(c.municipio, 80);
  if (nome.length < 2) return res.status(400).json({ erro: 'Informe o seu nome.' });
  if (!/^55\d{10,11}$/.test(whatsapp)) return res.status(400).json({ erro: 'Informe o WhatsApp com DDD.' });
  if (!ESTADOS.some(([uf]) => uf === estado)) return res.status(400).json({ erro: 'Escolha um estado do Norte.' });
  if (municipio.length < 2) return res.status(400).json({ erro: 'Informe o município.' });
  if (c.maior !== true) return res.status(400).json({ erro: 'A inscrição é só para maiores de 18 anos.' });
  if (c.aceite !== true) return res.status(400).json({ erro: 'Para se inscrever, autorize o uso dos seus dados.' });

  try {
    await sb('associacao_candidatos', {
      method: 'POST',
      body: JSON.stringify({
        nome, whatsapp, estado, municipio,
        localidade: txt(c.localidade, 120),
        areas: (Array.isArray(c.areas) ? c.areas : []).filter((a) => AREAS.includes(a)),
        internet: INTERNET.includes(c.internet) ? c.internet : null,
        mensagem: txt(c.mensagem, 600),
        como_soube: txt(c.como_soube, 80),
        maior_de_idade: true,
      }),
    });
  } catch (e) {
    // Número repetido responde igual a um novo, para não revelar quem já se inscreveu.
    if (/duplicate key/i.test(e.message)) return res.json({ ok: true });
    console.error('associacao/inscrever', e.message);
    return res.status(500).json({ erro: 'Não foi possível enviar agora. Tente de novo.' });
  }
  await avisar(`🌳 Nova inscrição na associação\n\n${nome} · ${municipio}/${estado}\nVeja em /admin/associacao`);
  return res.json({ ok: true });
}

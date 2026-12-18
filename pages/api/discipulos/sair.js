import { limparCookieDiscipulo } from '../../../lib/discipulosServer';

export default function handler(req, res) {
  res.setHeader('Set-Cookie', limparCookieDiscipulo());
  res.json({ ok: true });
}

// Área de discípulos (SERVIDOR): senha em hash, sessão em cookie assinado e carregamento do perfil. Só roda na Vercel.
import crypto from 'crypto';
import { sb, UUID } from './varejoServer';

const DIAS = 30;
const segredo = () => (process.env.ADMIN_SESSION_SECRET || '') + ':discipulo';
const okSegredo = () => (process.env.ADMIN_SESSION_SECRET || '').length >= 16;
const mac = (v) => crypto.createHmac('sha256', segredo()).update(v).digest('hex');

export const emailValido = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e) && e.length <= 120;
export const PAPEIS_DISCIPULO = ['discipulo', 'assistente', 'admin'];
export const ehDiscipulo = (p) => !!p && PAPEIS_DISCIPULO.includes(p.papel);

// Campos que o navegador pode ver. A senha nunca sai do servidor.
export const CAMPOS_PERFIL = 'id,nome,email,cidade,estado,whatsapp,bio,papel,status,quer_ser_discipulo,visivel_no_quadro,criado_em,aprovado_em';

// ---- senha (scrypt) ----
const scrypt = (senha, sal) => new Promise((ok, erro) => crypto.scrypt(senha, sal, 64, (e, k) => (e ? erro(e) : ok(k))));

export async function hashSenha(senha) {
  const sal = crypto.randomBytes(16).toString('hex');
  const k = await scrypt(String(senha), sal);
  return `scrypt$${sal}$${k.toString('hex')}`;
}

export async function senhaConfere(senha, guardado) {
  const p = String(guardado || '').split('$');
  if (p.length !== 3 || p[0] !== 'scrypt') return false;
  const k = await scrypt(String(senha), p[1]);
  const esperado = Buffer.from(p[2], 'hex');
  return esperado.length === k.length && crypto.timingSafeEqual(esperado, k);
}

// Senha provisória que o dono entrega a quem esqueceu a dele.
export function senhaProvisoria() {
  const alfabeto = 'abcdefghjkmnpqrstuvwxyz23456789';
  let s = '';
  for (let i = 0; i < 10; i++) s += alfabeto[crypto.randomInt(alfabeto.length)];
  return s;
}

// ---- sessão ----
export function criarCookieDiscipulo(id) {
  const expira = String(Date.now() + DIAS * 86400000);
  const base = `${id}.${expira}`;
  return `discsess=${base}.${mac(base)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${DIAS * 86400}`;
}
export const limparCookieDiscipulo = () => 'discsess=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0';

// Devolve o perfil de quem está logado (e ativo) ou null.
export async function discipuloLogado(req) {
  if (!okSegredo()) return null;
  const m = (req.headers.cookie || '').match(/(?:^|;\s*)discsess=([^;]+)/);
  if (!m) return null;
  const p = m[1].split('.');
  if (p.length !== 3 || !UUID.test(p[0]) || !(Number(p[1]) > Date.now())) return null;
  const esperado = mac(`${p[0]}.${p[1]}`);
  if (p[2].length !== esperado.length || !crypto.timingSafeEqual(Buffer.from(p[2]), Buffer.from(esperado))) return null;
  try {
    const [perfil] = await sb(`igreja_perfis?id=eq.${p[0]}&status=eq.ativo&select=${CAMPOS_PERFIL}&limit=1`);
    if (!perfil) return null;
    delete perfil.senha_hash; // nunca sai do servidor
    return perfil;
  } catch (e) {
    return null;
  }
}

// ---- freio simples contra tentativas em excesso (por IP) ----
const tentativas = new Map();
export function limitar(chave, max, minutos) {
  const agora = Date.now();
  const lista = (tentativas.get(chave) || []).filter((t) => agora - t < minutos * 60000);
  lista.push(agora);
  tentativas.set(chave, lista);
  if (tentativas.size > 5000) tentativas.clear();
  return lista.length > max;
}
export const ipDe = (req) => String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();

export const txt = (v, n) => String(v ?? '').trim().slice(0, n);

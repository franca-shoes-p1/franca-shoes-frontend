import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

/* Barra única para navegar entre os painéis. Para incluir um painel novo, acrescente um item em ITENS. */
const ITENS = [
  { href: '/admin/live', t: '🎥 Painel da live' },
  { href: '/admin/radar', t: '🧭 Painel do dia' },
  { href: '/admin/pontos', t: '📍 Mapa e pontos' },
  { href: '/admin/captacao', t: '🚀 Captação' },
  { href: '/admin/material', t: '🖨️ Materiais' },
  { href: '/admin/anuncios', t: '📣 Anúncios' },
  { href: '/admin/calcados', t: '👟 Calçados' },
  { href: '/admin/pedidos', t: '📦 Pedidos' },
  { href: '/admin/encomendas', t: '🏠 Encomendas' },
  { href: '/admin/vitrine', t: '🛍️ Vitrine' },
  { href: '/admin/fornecedores', t: '🏭 Fornecedores' },
  { href: '/admin/fabricas', t: '🏪 Vitrine de fábricas' },
  { href: '/admin/guia', t: '🧭 Guia fornecedores' },
  { href: '/admin/revendedores', t: '🤝 Revendedores' },
  { href: '/admin/lote', t: '🧾 Lote do dia' },
  { href: '/admin/operadores', t: '👥 Operadores' },
  { href: '/admin/oficina', t: '🛠️ Oficina' },
  { href: '/admin/praia', t: '🏖️ Praia' },
  { href: '/admin/ebooks', t: '📚 E-books' },
  { href: '/admin/cursos', t: '🎓 Cursos (vendas)' },
  { href: '/admin/escola', t: '🌿 Escola' },
  { href: '/admin/central', t: '🗂️ Central de Projetos' },
  { href: '/admin/membros', t: '🙏 Membros' },
  { href: '/admin/discipulos', t: '✋ Discípulos' },
  { href: '/admin/associacao', t: '🌳 Associação' },
];
const CSS = `
.an{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 14px;padding:8px;background:var(--cd);border:1px solid var(--bd);border-radius:14px}
.an a{padding:7px 12px;border-radius:999px;font-size:14px;font-weight:600;text-decoration:none;color:var(--tx);background:transparent;border:1px solid transparent}
.an a:hover{border-color:var(--bd)}
.an a.on{background:var(--ac);color:#fff}
@media (prefers-color-scheme: dark){.an a.on{color:#0b1220}}
.an .fim{margin-left:auto}
`;

export default function AdminNav() {
  const { pathname } = useRouter();
  return (
    <nav className="an" aria-label="Painéis">
      <style>{CSS}</style>
      {ITENS.map((i) => (
        <Link key={i.href} href={i.href} className={pathname.startsWith(i.href) ? 'on' : ''}>{i.t}</Link>
      ))}
      <Link href="/radar" className="fim">🌐 Página pública</Link>
      <Link href="/" >🏠 Site</Link>
    </nav>
  );
}

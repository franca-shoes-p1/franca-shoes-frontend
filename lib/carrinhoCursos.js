// Carrinho da Escola da Igreja: fica guardado no navegador do cliente (separado do carrinho de calçados).
import { useCallback, useEffect, useState } from 'react';
import { CURSOS } from './cursos';

const CHAVE = 'carrinho_escola';
const EVENTO = 'carrinho-escola';
export const MAXIMO = 1000;

export const curso = (slug) => CURSOS.find((c) => c.slug === slug && c.disponivel);

function ler() {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE) || '[]');
    return lista.filter((i) => curso(i.slug)).map((i) => ({ slug: i.slug, valor: ajustar(i.slug, i.valor) }));
  } catch (e) {
    return [];
  }
}

export function ajustar(slug, valor) {
  const minimo = curso(slug).preco;
  const v = Math.round(Number(String(valor).replace(',', '.')) * 100) / 100;
  return v >= minimo ? Math.min(v, MAXIMO) : minimo;
}

export function useCarrinho() {
  const [itens, setItens] = useState([]);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const atualizar = () => setItens(ler());
    atualizar();
    setPronto(true);
    window.addEventListener(EVENTO, atualizar);
    window.addEventListener('storage', atualizar);
    return () => {
      window.removeEventListener(EVENTO, atualizar);
      window.removeEventListener('storage', atualizar);
    };
  }, []);

  const salvar = useCallback((novo) => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(novo));
      window.dispatchEvent(new Event(EVENTO));
    } catch (e) {
      setItens(novo);
    }
  }, []);

  return {
    itens,
    pronto,
    total: itens.reduce((t, i) => t + i.valor, 0),
    tem: (slug) => itens.some((i) => i.slug === slug),
    adicionar: (slug) => { if (!ler().some((i) => i.slug === slug)) salvar([...ler(), { slug, valor: curso(slug).preco }]); },
    mudarValor: (slug, valor) => salvar(ler().map((i) => (i.slug === slug ? { slug, valor: ajustar(slug, valor) } : i))),
    remover: (slug) => salvar(ler().filter((i) => i.slug !== slug)),
    limpar: () => salvar([]),
  };
}

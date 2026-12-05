// Coloca produtos novos na fila da Loja Igreja Eco: 5 por dia, sem repetir vendedor no mesmo dia.
// Uso: node scripts/fila-comercio.js novos.json [AAAA-MM-DD do primeiro dia]
// novos.json = lista de { nome, categoria, preco, precoObs, imagem, link, vendedor, consultadoEm }
const fs = require('fs');
const path = require('path');

const ARQUIVO = path.join(__dirname, '..', 'public', 'comercio', 'products.json');
const POR_DIA = 5;
const dados = JSON.parse(fs.readFileSync(ARQUIVO, 'utf8'));
const novos = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));

const hoje = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
const somar = (iso, n) => new Date(Date.parse(iso + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
const ultimo = dados.produtos.map((p) => p.liberaEm).filter(Boolean).sort().pop();
const inicio = process.argv[3] || (ultimo && ultimo >= hoje ? somar(ultimo, 1) : somar(hoje, 1));

const links = new Set(dados.produtos.map((p) => p.link));
const ids = new Set(dados.produtos.map((p) => p.id));
const categorias = new Set(dados.categorias.map((c) => c.id));
const fila = [];

novos.forEach((p, i) => {
  const falta = ['nome', 'categoria', 'preco', 'imagem', 'link', 'vendedor', 'consultadoEm'].filter((k) => !p[k]);
  let erro = falta.length ? 'falta ' + falta.join(', ') : '';
  if (!erro && !categorias.has(p.categoria)) erro = 'categoria desconhecida';
  if (!erro && !/^https:\/\/meli\.la\//.test(p.link)) erro = 'o link precisa ser de afiliado (https://meli.la/...)';
  if (!erro && !/^https:\/\/[^/]*mlstatic\.com\//.test(p.imagem)) erro = 'imagem fora do Mercado Livre';
  if (!erro && !(typeof p.preco === 'number' && p.preco > 0)) erro = 'preço inválido';
  if (!erro && links.has(p.link)) erro = 'link repetido';
  if (erro) return console.log(`Ignorado ${i + 1} (${p.nome || 'sem nome'}): ${erro}`);
  links.add(p.link);
  let id = p.nome.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
  while (ids.has(id)) id += '-n';
  ids.add(id);
  fila.push({ ...p, id });
});

let dia = 0;
while (fila.length) {
  const grupo = [];
  for (let i = 0; i < fila.length && grupo.length < POR_DIA; ) {
    if (grupo.some((g) => g.vendedor === fila[i].vendedor)) i++;
    else grupo.push(fila.splice(i, 1)[0]);
  }
  const data = somar(inicio, dia++);
  grupo.forEach((p) => dados.produtos.push({ ...p, liberaEm: data }));
  console.log(`${data}: ${grupo.length} produto(s)${grupo.length < POR_DIA ? ' (menos de 5 vendedores diferentes)' : ''}`);
}

fs.writeFileSync(ARQUIVO, JSON.stringify(dados, null, 2) + '\n');

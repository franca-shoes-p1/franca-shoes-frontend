/* Curso de Negócio Rural: textos num só lugar.
   Para publicar uma atualização, acrescente uma linha no TOPO de NOVIDADES. */
export const PAGINA = '/curso-negocio-rural';
export const TITULO = 'Curso: como montar um negócio rural de alimentos e criação de animais';

export const NOVIDADES = [
  ['Dezembro de 2026', 'Programa do curso publicado e lista de interesse aberta.'],
];

export const NIVEIS = [
  ['Básico', 'Escolher as atividades e avaliar o terreno antes de gastar.'],
  ['Intermediário', 'Planejar a propriedade, a produção e a venda.'],
  ['Avançado', 'Calcular custos, organizar a operação e planejar o crescimento.'],
];

export const MODULOS = [
  ['🧭', '1. Apresentação', 'Como o curso funciona e a propriedade-modelo.'],
  ['🌱', '2. Fundamentos', 'Pesquisar compradores e escolher o que produzir.'],
  ['🗺️', '3. Terra', 'Comodato, arrendamento, parceria, compra e documentos.'],
  ['🏠', '4. Casa e construções', 'Água, energia, cercas, abrigos e depósito.'],
  ['🐔', '5. Produção e criação', 'Horta, aves, tilápia, suínos e ovinos.'],
  ['📋', '6. Abate legal e venda', 'Inspeção oficial, documentos e canais de venda.'],
  ['🚚', '7. Logística', 'Insumos, transporte, frio e rotas de entrega.'],
  ['💰', '8. Investimento', 'Custos, crédito rural e conta de viabilidade.'],
  ['⚙️', '9. Operação', 'Tarefas, responsáveis e fases de crescimento.'],
  ['🎓', '10. Projeto final', 'Montar e apresentar o seu próprio plano.'],
];

export const PERGUNTAS = [
  { id: 'preco', q: 'Quanto custa?', chaves: ['custa', 'preço', 'preco', 'valor', 'pagar', 'pago', 'grátis', 'gratis', 'mensal'],
    r: 'O valor ainda não foi definido. Entrar na lista de interesse não gera cobrança.' },
  { id: 'quando', q: 'Quando começa?', chaves: ['quando', 'começa', 'comeca', 'data', 'turma', 'início', 'inicio'],
    r: 'A data da primeira turma ainda será combinada. Quem está na lista de interesse é avisado.' },
  { id: 'formato', q: 'Como são as aulas?', chaves: ['aula', 'online', 'on-line', 'vídeo', 'video', 'celular', 'hora', 'duração', 'duracao', 'certificado'],
    r: 'A proposta é de 80 horas em 16 semanas, com aulas on-line e tarefas práticas. É um curso livre e não substitui habilitação técnica. As aulas em vídeo ainda estão em preparação.' },
  { id: 'terra', q: 'Preciso ter terra?', chaves: ['terra', 'terreno', 'sítio', 'sitio', 'comprar'],
    r: 'Não. O curso começa pelo planejamento e mostra comodato, arrendamento e parceria antes da compra.' },
  { id: 'abate', q: 'Ensina a vender carne?', chaves: ['carne', 'abate', 'vender', 'inspeção', 'inspecao'],
    r: 'Ensina o caminho legal: carne para venda precisa sair de estabelecimento com inspeção oficial.' },
  { id: 'lucro', q: 'Dá lucro?', chaves: ['lucro', 'renda', 'ganhar', 'retorno', 'investimento'],
    r: 'Não há promessa de lucro. O curso ensina a fazer a conta com preços da sua região, porque o retorno pode ser lento ou não acontecer.' },
];

export function responder(texto) {
  const t = texto.toLowerCase();
  return PERGUNTAS.find((p) => p.chaves.some((c) => t.includes(c)));
}

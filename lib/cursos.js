// CATÁLOGO DA ESCOLA DA IGREJA
// Esta lista alimenta o banner e o carrossel da home e cria a página de cada curso em /cursos/<slug>.
// Para pôr um curso novo à venda: copie o primeiro bloco, troque os textos e deixe disponivel: true.
// Curso ainda sendo escrito: deixe disponivel: false (aparece como "em breve", sem página).
export const WHATS = '5516991543663';

export const CURSOS = [
  {
    slug: 'holding-e-sucessao',
    disponivel: true,
    titulo: 'Holding e sucessão: primeiros passos',
    subtitulo: 'Como organizar a herança da família e quando a holding não compensa.',
    preco: 2,
    atualizado: '22/12/2026',
    aprende: [
      'Por que pensar na sucessão em vida',
      'O que é uma holding familiar',
      'Como funcionam quotas e usufruto',
      'Quais impostos entram na conta',
      'Quando a holding pode não valer a pena',
      'Lista de conferência para a família',
    ],
    amostra: [
      ['Por que pensar nisso em vida', [
        'Quando alguém morre, os bens passam aos herdeiros por inventário. Sem conversa prévia, a família decide tudo no luto, com imposto, custos e prazos correndo.',
        'Planejar é decidir antes quem recebe o quê, quem administra e como os pais continuam protegidos.',
      ]],
      ['O que é uma holding familiar', [
        'É uma empresa criada para ser dona dos bens da família. Os pais transferem os bens para ela e recebem quotas, que são as partes da empresa.',
        'A holding não faz o imposto sobre herança desaparecer e não serve para esconder bens de credores.',
      ]],
    ],
    aviso: 'Não é consultoria jurídica ou contábil e não garante economia de imposto.',
  },
  { slug: 'heranca-sem-holding', disponivel: false, titulo: 'Herança sem holding', subtitulo: 'Testamento, doação e inventário, lado a lado.' },
  { slug: 'impostos-da-sucessao', disponivel: false, titulo: 'Impostos da sucessão', subtitulo: 'Como levantar os custos no seu estado.' },
  { slug: 'acordo-de-familia', disponivel: false, titulo: 'Acordo de família', subtitulo: 'Regras combinadas entre os herdeiros.' },
];

export const brl = (n) => Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const zap = (texto) => `https://wa.me/${WHATS}?text=${encodeURIComponent(texto)}`;
export const zapComprar = (c) => zap(`Paz! Quero comprar o e-book "${c.titulo}". Meu nome e e-mail:`);
export const zapAvisar = (c) => zap(`Paz! Quero ser avisado do curso "${c.titulo}".`);

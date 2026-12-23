// CATÁLOGO DA ESCOLA DA IGREJA
// Esta lista alimenta o banner e o carrossel da home e cria a página de cada curso em /cursos/<slug>.
// Para pôr um curso novo à venda: copie o primeiro bloco, troque os textos e deixe disponivel: true.
// Curso ainda sendo escrito: deixe disponivel: false (aparece como "em breve", sem página).
export const WHATS = '5516991543663';

export const CURSOS = [
  {
    slug: 'racas-e-cruzamentos-ovinos',
    disponivel: true,
    imagem: '/cursos/capa-ovinos.svg',
    titulo: 'Raças e cruzamentos de ovinos',
    subtitulo: 'Guia ilustrado para escolher a raça, planejar o cruzamento e medir o resultado.',
    preco: 2,
    atualizado: '22/12/2026',
    aprende: [
      'As raças de corte, lã, leite e pele criadas no Brasil',
      'Como escolher a raça para o seu clima e a sua comida',
      'O que é mestiço, grau de sangue e heterose',
      'Os tipos de cruzamento, com esquemas ilustrados',
      'Estação de monta, gestação e calendário',
      'Fichas de anotação e plano de 90 dias',
    ],
    amostra: [
      ['Por que a raça importa', [
        'A raça define até onde o animal pode chegar em tamanho, crescimento, leite, lã e resistência. Mas o potencial só aparece quando há comida, água, saúde e manejo.',
        'Antes de comprar, responda: qual é o meu produto, como é o meu clima, que comida tenho o ano todo e quem vai comprar?',
      ]],
      ['O que é heterose', [
        'É quanto o mestiço supera a média das raças dos pais. Ela pode melhorar sobrevivência e crescimento, mas não passa inteira para as gerações seguintes.',
        'Cordeiro mais pesado não é o mesmo que mais lucro: é preciso anotar os pesos e os custos.',
      ]],
    ],
    aviso: 'Não substitui a orientação de veterinário ou zootecnista e não garante resultado de produção ou de lucro.',
  },
  {
    slug: 'instalacoes-ovinos',
    disponivel: true,
    imagem: '/cursos/capa-instalacoes.svg',
    titulo: 'Instalações e ambiência',
    subtitulo: 'Guia ilustrado para construir aprisco, cercas, cochos e água com conforto para o rebanho.',
    preco: 2,
    atualizado: '23/12/2026',
    aprende: [
      'Onde construir e como orientar o telhado',
      'Aprisco de piso sólido e de piso ripado',
      'Quanto espaço, cocho e água cada animal precisa',
      'Cercas, curral de manejo, quarentena e maternidade',
      'Esterqueira, limpeza e segurança',
      'Exemplo calculado, lista de materiais e plano de 90 dias',
    ],
    amostra: [
      ['Para que serve a instalação', [
        'Instalação boa não é a mais cara. É a que protege o animal, facilita o serviço de quem cuida e pode ser limpa sem sofrimento.',
        'Comece pelo necessário: água limpa, sombra e cerca segura. Depois vêm o abrigo seco, os cochos e o espaço para isolar animais.',
      ]],
      ['Orientação do telhado', [
        'Coberturas e apriscos no sentido leste-oeste reduzem o sol que entra nas laterais nas horas mais quentes.',
        'O piso dos abrigos precisa de caimento para a água sair e o animal ficar seco.',
      ]],
    ],
    aviso: 'As medidas são referências e não substituem projeto de engenharia nem a orientação de veterinário ou zootecnista.',
  },
  { slug: 'reproducao-ovinos', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Manejo reprodutivo', subtitulo: 'Da estação de monta ao parto.' },
  { slug: 'cordeiro-desmame', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Manejo do cordeiro', subtitulo: 'Do nascimento ao desmame.' },
  { slug: 'nutricao-ovinos', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Nutrição e alimentação', subtitulo: 'O que dar de comer em cada fase.' },
  { slug: 'pastagens-ovinos', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Pastagens e forrageiras', subtitulo: 'Comida para as águas e para a seca.' },
  { slug: 'verminose-ovinos', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Sanidade e verminose', subtitulo: 'Prevenção e controle com orientação técnica.' },
  { slug: 'casco-pele-ovinos', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Casco, pele e parasitas', subtitulo: 'Cuidados externos do rebanho.' },
  { slug: 'cordeiros-de-corte', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Cordeiros para corte', subtitulo: 'Da desmama ao peso de venda.' },
  { slug: 'confinamento-ovinos', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Confinamento', subtitulo: 'Estrutura, dieta e custos.' },
  { slug: 'ovinocultura-leiteira', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Leite e queijos de ovelha', subtitulo: 'Ordenha, higiene e derivados.' },
  { slug: 'la-tosquia', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Lã: tosquia e classificação', subtitulo: 'Como colher e separar a lã.' },
  { slug: 'melhoramento-ovinos', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Melhoramento e controle', subtitulo: 'Seleção com anotações do rebanho.' },
  { slug: 'gestao-custos-ovinos', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Gestão e custos', subtitulo: 'Quanto custa produzir e quanto sobra.' },
  { slug: 'comercializacao-ovinos', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Abate e mercado', subtitulo: 'Para quem vender e dentro das regras.' },
  { slug: 'plano-negocio-ovinos', disponivel: false, imagem: '/cursos/capa-ovinos.svg', titulo: 'Plano de negócio', subtitulo: 'Junte tudo em um plano da propriedade.' },
];

export const brl = (n) => Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const zap = (texto) => `https://wa.me/${WHATS}?text=${encodeURIComponent(texto)}`;
export const zapAvisar = (c) => zap(`Paz! Quero ser avisado do curso "${c.titulo}".`);

import { createElement, Fragment } from 'react';
import Head from 'next/head';

/* ============================================================
   PÁGINA: Terra parada vira produção  ->  www.igreja.eco.br/terras
   Para mudar telefone, e-mail, projetos do portfólio ou itens do
   currículo, edite só o bloco "DADOS" logo abaixo e salve.
   ============================================================ */

const TITULO = 'Terra parada vira produção | Igreja Eco Agroecologia';
const DESCRICAO = 'Projeto, implantação e inauguração de áreas de produção de vegetais e animais em terras sem uso. Franca, Alta Mogiana e Sul de Minas.';

/* ---------------- DADOS (edite aqui) ---------------- */
const WHATSAPP = '5516991543663'; // só números, com 55 + DDD
const WHATSAPP_TEXTO = '(16) 99154-3663';
const EMAIL = 'ricardobelo1973@gmail.com'; // deixe '' para não mostrar e-mail
const FOTO_PERFIL = ''; // ex.: '/terras/ricardo.jpg' (arquivo dentro de public/terras)

// Portfólio: enquanto a lista estiver vazia, a seção NÃO aparece na página.
// Cada projeto: { titulo, local, descricao, foto }  (foto ex.: '/terras/projeto1.jpg')
const PROJETOS = [];

// Itens extras do currículo (formação, cursos, experiência de campo).
// Cada item: { ano, texto }. Vazio = não aparece.
const TRAJETORIA_EXTRA = [];
/* ---------------------------------------------------- */

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const wa =
  'https://wa.me/' +
  WHATSAPP +
  '?text=' +
  encodeURIComponent('Olá! Tenho uma terra parada e quero conversar sobre um projeto de produção.');

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap');
.terras{width:100%;background:#F5F8EF;color:#16241C;font-family:'Inter',system-ui,sans-serif;font-size:17px;line-height:1.6}
.terras *{box-sizing:border-box}
.terras a{color:#1F7A4D;text-decoration:none}
.terras a:hover{color:#0E3B2C}
.terras ul{list-style:disc;margin:0}
.terras h1,.terras h2,.terras h3{font-family:'Space Grotesk',sans-serif}
.terras .btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 26px;border-radius:999px;font-weight:600;font-size:16px}
.terras .btn-sun{background:#F2C14E;color:#16241C}
.terras .btn-sun:hover{background:#E7B03A;color:#16241C}
.terras .btn-ghost{border:2px solid #B7DB5B;color:#FFFFFF}
.terras .btn-ghost:hover{background:#1F7A4D;color:#FFFFFF}
.terras .navlink{color:#16241C;font-weight:500;font-size:15px;padding:12px 4px}
@media(max-width:640px){.terras h1{font-size:38px !important}.terras h2{font-size:30px !important}.terras .pad{padding-left:16px !important;padding-right:16px !important}}
`;

const portfolio = PROJETOS.length
  ? `
<div id="portfolio" class="pad" style="max-width:1200px;margin:0 auto;padding:72px 24px 40px">
<div style="color:#8A5A35;font-weight:600;font-size:14px;letter-spacing:0.06em;margin-bottom:8px">PORTFÓLIO</div>
<h2 style="font-weight:700;font-size:40px;line-height:1.1;margin:0 0 40px;color:#0E3B2C;letter-spacing:-0.01em">Projetos que saíram do papel</h2>
<div style="display:flex;flex-wrap:wrap;gap:20px">
${PROJETOS.map(
  (p) => `<div style="flex:1 1 320px;background:#FFFFFF;border:1px solid #D9E3CF;border-radius:20px;overflow:hidden">
${p.foto ? `<img src="${esc(p.foto)}" alt="${esc(p.titulo)}" style="width:100%;aspect-ratio:4 / 3;object-fit:cover;display:block">` : ''}
<div style="padding:24px">
<h3 style="font-size:22px;margin:0 0 4px;color:#0E3B2C">${esc(p.titulo)}</h3>
<div style="color:#8A5A35;font-weight:600;font-size:15px;margin-bottom:10px">${esc(p.local || '')}</div>
<p style="margin:0;color:#4B5B51;font-size:16px">${esc(p.descricao || '')}</p>
</div>
</div>`
).join('')}
</div>
</div>`
  : '';

const navPortfolio = PROJETOS.length ? '<a class="navlink" href="#portfolio">Portfólio</a>' : '';

const trajetoriaExtra = TRAJETORIA_EXTRA.map(
  (t) => `<div style="display:flex;flex-wrap:wrap;gap:4px 20px"><div style="flex:0 0 110px;font-weight:600;color:#8A5A35">${esc(t.ano)}</div><div style="flex:1 1 300px;color:#4B5B51">${esc(t.texto)}</div></div>`
).join('');

const avatar = FOTO_PERFIL
  ? `<img src="${esc(FOTO_PERFIL)}" alt="Ricardo Bello" style="width:100%;aspect-ratio:1 / 1;object-fit:cover;border-radius:24px;display:block">`
  : `<div style="width:100%;aspect-ratio:1 / 1;background:#0E3B2C;border-radius:24px;display:flex;align-items:center;justify-content:center;color:#B7DB5B;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:72px" aria-hidden="true">RB</div>`;

const emailLinha = EMAIL
  ? `<div style="font-size:16px;color:#4B5B51">E-mail: <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a></div>`
  : '';

const html = `
<style>${css}</style>
<div class="terras">

<div style="background:#F5F8EF;border-bottom:1px solid #D9E3CF">
<div class="pad" style="max-width:1200px;margin:0 auto;padding:12px 24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px">
<a href="/" style="display:flex;align-items:center;gap:12px">
<svg width="40" height="40" viewBox="0 0 40 40" role="img" aria-label="Logotipo: broto de planta"><circle cx="20" cy="20" r="20" fill="#0E3B2C"/><path d="M20 30V19" stroke="#B7DB5B" stroke-width="3" stroke-linecap="round"/><path d="M20 21C20 15 15 12 10 12c0 6 4 9 10 9z" fill="#B7DB5B"/><path d="M20 19c0-5 4-8 10-8 0 5-4 8-10 8z" fill="#F2C14E"/></svg>
<div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:19px;line-height:1.15;color:#0E3B2C">Igreja Eco<br><span style="font-weight:500;font-size:14px;color:#4B5B51">Agroecologia</span></div>
</a>
<div style="display:flex;flex-wrap:wrap;align-items:center;gap:4px 22px">
<a class="navlink" href="#como">Como funciona</a>
<a class="navlink" href="#planos">Planos</a>
${navPortfolio}
<a class="navlink" href="#curriculo">Currículo</a>
<a class="btn btn-sun" href="#contato" style="min-height:44px;padding:0 20px;font-size:15px">Quero avaliar minha terra</a>
</div>
</div>
</div>

<div style="background:#0E3B2C;color:#FFFFFF">
<div class="pad" style="max-width:1200px;margin:0 auto;padding:72px 24px 80px;display:flex;flex-wrap:wrap;align-items:center;gap:48px">
<div style="flex:1 1 480px;min-width:0">
<div style="display:inline-block;border:1px solid #B7DB5B;color:#B7DB5B;border-radius:999px;padding:4px 16px;font-size:14px;font-weight:600;letter-spacing:0.04em">TERRA PARADA VIRA PRODUÇÃO</div>
<h1 style="font-weight:700;font-size:58px;line-height:1.05;margin:24px 0 20px;letter-spacing:-0.02em">Sua terra parada pode produzir alimento e renda.</h1>
<p style="font-size:20px;line-height:1.55;color:#D5E6D0;margin:0 0 32px;max-width:560px">Projeto técnico, implantação da estrutura e inauguração das atividades comerciais de vegetais e animais, do papel ao primeiro dia de venda.</p>
<div style="display:flex;flex-wrap:wrap;gap:14px">
<a class="btn btn-sun" href="#contato">Quero avaliar minha terra</a>
<a class="btn btn-ghost" href="#planos">Ver os planos</a>
</div>
<div style="display:flex;flex-wrap:wrap;gap:12px 28px;margin-top:36px;color:#D5E6D0;font-size:15px">
<span><strong style="color:#FFFFFF">1.</strong> Projeto</span>
<span><strong style="color:#FFFFFF">2.</strong> Implantação</span>
<span><strong style="color:#FFFFFF">3.</strong> Inauguração</span>
</div>
</div>
<div style="flex:1 1 380px;min-width:0">
<svg viewBox="0 0 560 440" width="100%" style="display:block;max-width:560px;margin:0 auto;border-radius:24px" role="img" aria-label="Ilustração: sol sobre colinas e uma lavoura em fileiras">
<rect width="560" height="440" fill="#E6F0DA"/>
<circle cx="430" cy="100" r="52" fill="#F2C14E"/>
<path d="M0 250C90 190 170 200 260 230S440 240 560 200V440H0Z" fill="#8CC084"/>
<path d="M0 300C110 250 220 270 320 290S480 290 560 260V440H0Z" fill="#3E9A62"/>
<path d="M0 340C140 310 260 330 360 345S500 350 560 335V440H0Z" fill="#1F7A4D"/>
<g stroke="#B7DB5B" stroke-width="5" stroke-linecap="round" fill="none">
<path d="M40 440L120 352"/><path d="M110 440L180 356"/><path d="M180 440L240 360"/><path d="M250 440L300 363"/><path d="M320 440L360 366"/><path d="M390 440L420 368"/><path d="M460 440L480 370"/>
</g>
<g fill="#0E3B2C"><rect x="64" y="262" width="6" height="40" rx="3"/><path d="M67 270c-14-2-22-12-22-22 14 0 22 10 22 22z"/><path d="M67 276c12-2 20-10 20-20-12 0-20 8-20 20z"/></g>
</svg>
</div>
</div>
</div>

<div class="pad" style="max-width:1200px;margin:0 auto;padding:88px 24px 40px">
<h2 style="font-weight:700;font-size:40px;line-height:1.1;margin:0 0 16px;color:#0E3B2C;letter-spacing:-0.01em">Terra sem uso também custa. Produzindo, ela se paga.</h2>
<p style="margin:0 0 40px;max-width:720px;color:#4B5B51;font-size:19px">Muita propriedade fica parada por falta de estrutura, de tempo ou de um projeto. É aí que entro: eu cuido do planejamento e da montagem para o seu terreno virar um lugar de produção.</p>
<div style="display:flex;flex-wrap:wrap;gap:20px">
<div style="flex:1 1 300px;background:#FFFFFF;border:1px solid #D9E3CF;border-radius:20px;padding:28px">
<div style="width:44px;height:44px;border-radius:12px;background:#E6F0DA;display:flex;align-items:center;justify-content:center;margin-bottom:16px"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1F7A4D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V10l7-6 7 6v11"/><path d="M10 21v-6h4v6"/></svg></div>
<h3 style="font-size:22px;margin:0 0 8px;color:#0E3B2C">Sem infraestrutura? Sem problema</h3>
<p style="margin:0;color:#4B5B51">Cerca, água, preparo do solo, canteiros e instalações entram no projeto. Você não precisa ter nada pronto.</p>
</div>
<div style="flex:1 1 300px;background:#FFFFFF;border:1px solid #D9E3CF;border-radius:20px;padding:28px">
<div style="width:44px;height:44px;border-radius:12px;background:#E6F0DA;display:flex;align-items:center;justify-content:center;margin-bottom:16px"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1F7A4D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22V12"/><path d="M12 14C12 9 8 6 3 6c0 5 3 8 9 8z"/><path d="M12 12c0-4 3-7 9-7 0 4-3 7-9 7z"/></svg></div>
<h3 style="font-size:22px;margin:0 0 8px;color:#0E3B2C">Vegetais e animais para vender</h3>
<p style="margin:0;color:#4B5B51">O projeto nasce pensando em comércio: o que produzir, quanto, para quem vender e como organizar a rotina.</p>
</div>
<div style="flex:1 1 300px;background:#FFFFFF;border:1px solid #D9E3CF;border-radius:20px;padding:28px">
<div style="width:44px;height:44px;border-radius:12px;background:#E6F0DA;display:flex;align-items:center;justify-content:center;margin-bottom:16px"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1F7A4D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/></svg></div>
<h3 style="font-size:22px;margin:0 0 8px;color:#0E3B2C">Acompanho até a inauguração</h3>
<p style="margin:0;color:#4B5B51">Você não recebe só um papel. Eu sigo com a obra e a montagem até o dia em que as atividades comerciais começam.</p>
</div>
</div>
</div>

<div id="como" class="pad" style="max-width:1200px;margin:0 auto;padding:72px 24px 40px">
<div style="color:#8A5A35;font-weight:600;font-size:14px;letter-spacing:0.06em;margin-bottom:8px">COMO FUNCIONA</div>
<h2 style="font-weight:700;font-size:40px;line-height:1.1;margin:0 0 40px;color:#0E3B2C;letter-spacing:-0.01em">Do projeto à inauguração, em cinco etapas</h2>
<div style="display:flex;flex-wrap:wrap;gap:20px">
<div style="flex:1 1 200px;border-top:4px solid #1F7A4D;padding-top:16px">
<div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:34px;color:#1F7A4D">01</div>
<h3 style="font-size:20px;margin:4px 0 8px;color:#0E3B2C">Visita e diagnóstico</h3>
<p style="margin:0;color:#4B5B51;font-size:16px">Olho o solo, a água, o acesso, o relevo e o que já existe na área.</p>
</div>
<div style="flex:1 1 200px;border-top:4px solid #1F7A4D;padding-top:16px">
<div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:34px;color:#1F7A4D">02</div>
<h3 style="font-size:20px;margin:4px 0 8px;color:#0E3B2C">Projeto técnico</h3>
<p style="margin:0;color:#4B5B51;font-size:16px">Croqui da área, o que plantar e criar, cronograma e orçamento por escrito.</p>
</div>
<div style="flex:1 1 200px;border-top:4px solid #1F7A4D;padding-top:16px">
<div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:34px;color:#1F7A4D">03</div>
<h3 style="font-size:20px;margin:4px 0 8px;color:#0E3B2C">Implantação</h3>
<p style="margin:0;color:#4B5B51;font-size:16px">Cercas, água, preparo do solo, canteiros e instalações para os animais.</p>
</div>
<div style="flex:1 1 200px;border-top:4px solid #1F7A4D;padding-top:16px">
<div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:34px;color:#1F7A4D">04</div>
<h3 style="font-size:20px;margin:4px 0 8px;color:#0E3B2C">Início da produção</h3>
<p style="margin:0;color:#4B5B51;font-size:16px">Primeiro plantio, chegada dos animais e treino da rotina de manejo.</p>
</div>
<div style="flex:1 1 200px;border-top:4px solid #F2C14E;padding-top:16px">
<div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:34px;color:#8A5A35">05</div>
<h3 style="font-size:20px;margin:4px 0 8px;color:#0E3B2C">Inauguração</h3>
<p style="margin:0;color:#4B5B51;font-size:16px">A área abre para as atividades comerciais e as primeiras vendas.</p>
</div>
</div>
</div>

<div class="pad" style="max-width:1200px;margin:0 auto;padding:72px 24px 40px">
<div style="display:flex;flex-wrap:wrap;gap:20px">
<div style="flex:1 1 440px;background:#1F7A4D;color:#FFFFFF;border-radius:24px;padding:40px">
<h2 style="font-weight:700;font-size:32px;margin:0 0 12px">Vegetais</h2>
<p style="margin:0 0 20px;color:#E6F5DF">Produção agroecológica, sem veneno, pensada para a venda local.</p>
<ul style="padding-left:20px;display:flex;flex-direction:column;gap:6px">
<li>Hortaliças e horta comercial</li>
<li>Milho agroecológico</li>
<li>Pomar e frutas da região</li>
<li>Manejo do solo e da água</li>
</ul>
</div>
<div style="flex:1 1 440px;background:#8A5A35;color:#FFFFFF;border-radius:24px;padding:40px">
<h2 style="font-weight:700;font-size:32px;margin:0 0 12px">Animais</h2>
<p style="margin:0 0 20px;color:#FBEBDD">Criações que cabem em áreas pequenas e médias, com manejo ecológico.</p>
<ul style="padding-left:20px;display:flex;flex-direction:column;gap:6px">
<li>Ovinos</li>
<li>Pequenos animais de corte e de postura</li>
<li>Pastagem, aguada e instalações</li>
<li>Rotina de manejo e sanidade</li>
</ul>
</div>
</div>
</div>

<div id="planos" class="pad" style="max-width:1200px;margin:0 auto;padding:72px 24px 40px">
<div style="color:#8A5A35;font-weight:600;font-size:14px;letter-spacing:0.06em;margin-bottom:8px">PLANOS</div>
<h2 style="font-weight:700;font-size:40px;line-height:1.1;margin:0 0 16px;color:#0E3B2C;letter-spacing:-0.01em">Três jeitos de transformar a sua terra</h2>
<p style="margin:0 0 40px;max-width:680px;color:#4B5B51;font-size:19px">Todos os valores são sob consulta, porque dependem do tamanho da área, da água e do que você quer produzir.</p>
<div style="display:flex;flex-wrap:wrap;gap:20px;align-items:stretch">

<div style="flex:1 1 320px;background:#FFFFFF;border:1px solid #D9E3CF;border-radius:24px;padding:32px;display:flex;flex-direction:column">
<h3 style="font-size:26px;margin:0 0 4px;color:#0E3B2C">Projeto</h3>
<div style="color:#4B5B51;margin-bottom:20px">Para quem quer o plano e vai executar</div>
<ul style="padding-left:20px;margin-bottom:24px;display:flex;flex-direction:column;gap:8px;flex:1">
<li>Visita e diagnóstico da área</li>
<li>Projeto técnico com croqui</li>
<li>Escolha de culturas e criações</li>
<li>Cronograma e orçamento</li>
</ul>
<div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:20px;color:#0E3B2C;margin-bottom:16px">Valor sob consulta</div>
<a class="btn" href="#contato" style="border:2px solid #1F7A4D;color:#1F7A4D">Pedir orçamento</a>
</div>

<div style="flex:1 1 320px;background:#0E3B2C;color:#FFFFFF;border-radius:24px;padding:32px;display:flex;flex-direction:column">
<div style="align-self:flex-start;background:#F2C14E;color:#16241C;font-weight:600;font-size:13px;padding:4px 12px;border-radius:999px;margin-bottom:12px">DO PROJETO À INAUGURAÇÃO</div>
<h3 style="font-size:26px;margin:0 0 4px">Implantação completa</h3>
<div style="color:#D5E6D0;margin-bottom:20px">Para quem quer a área pronta para produzir</div>
<ul style="padding-left:20px;margin-bottom:24px;display:flex;flex-direction:column;gap:8px;flex:1">
<li>Tudo do plano Projeto</li>
<li>Montagem da infraestrutura</li>
<li>Primeiro plantio e chegada dos animais</li>
<li>Acompanhamento até a inauguração</li>
</ul>
<div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:20px;margin-bottom:16px">Valor sob consulta</div>
<a class="btn btn-sun" href="#contato">Pedir orçamento</a>
</div>

<div style="flex:1 1 320px;background:#FFFFFF;border:1px solid #D9E3CF;border-radius:24px;padding:32px;display:flex;flex-direction:column">
<h3 style="font-size:26px;margin:0 0 4px;color:#0E3B2C">Parceria na produção</h3>
<div style="color:#4B5B51;margin-bottom:20px">Para quem quer ceder a terra e dividir o resultado</div>
<ul style="padding-left:20px;margin-bottom:24px;display:flex;flex-direction:column;gap:8px;flex:1">
<li>Eu projeto, implanto e opero</li>
<li>Equipe de ajudantes na produção</li>
<li>Divisão da produção em contrato</li>
<li>Você sem investimento inicial</li>
</ul>
<div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:20px;color:#0E3B2C;margin-bottom:16px">Condições sob consulta</div>
<a class="btn" href="#contato" style="border:2px solid #1F7A4D;color:#1F7A4D">Propor parceria</a>
</div>
</div>
<p style="margin:24px 0 0;color:#4B5B51;font-size:15px">Todo serviço e toda parceria são feitos com contrato por escrito.</p>
</div>

${portfolio}

<div id="curriculo" style="background:#E6F0DA;margin-top:48px">
<div class="pad" style="max-width:1200px;margin:0 auto;padding:80px 24px">
<div style="color:#8A5A35;font-weight:600;font-size:14px;letter-spacing:0.06em;margin-bottom:8px">CREDENCIAIS E CURRÍCULO</div>
<h2 style="font-weight:700;font-size:40px;line-height:1.1;margin:0 0 40px;color:#0E3B2C;letter-spacing:-0.01em">Quem vai cuidar da sua terra</h2>
<div style="display:flex;flex-wrap:wrap;gap:32px;align-items:flex-start">
<div style="flex:0 1 300px;min-width:240px">
${avatar}
<h3 style="font-size:26px;margin:20px 0 4px;color:#0E3B2C">Ricardo Bello</h3>
<div style="color:#4B5B51">Técnico produtor de projetos agropecuários</div>
</div>
<div style="flex:1 1 520px;min-width:0;display:flex;flex-direction:column;gap:20px">
<div style="background:#FFFFFF;border-radius:20px;padding:28px">
<h3 style="font-size:22px;margin:0 0 10px;color:#0E3B2C">Perfil profissional</h3>
<p style="margin:0;color:#4B5B51;font-size:16px">Monto projetos de produção agroecológica para terras sem uso, do diagnóstico à abertura das atividades comerciais. Uso planejamento, tecnologia e automação para organizar a produção e a venda, e trabalho com equipes de ajudantes e agricultores parceiros.</p>
</div>
<div style="background:#FFFFFF;border-radius:20px;padding:28px">
<h3 style="font-size:22px;margin:0 0 10px;color:#0E3B2C">Áreas de atuação</h3>
<ul style="padding-left:20px;color:#4B5B51;font-size:16px;display:flex;flex-direction:column;gap:6px">
<li>Horticultura e milho agroecológico</li>
<li>Ovinocultura e criação de animais</li>
<li>Consultoria e projetos de propriedade rural</li>
<li>Cursos e formação de equipes de campo</li>
<li>Plataforma digital para divulgar e vender a produção</li>
</ul>
</div>
<div style="background:#FFFFFF;border-radius:20px;padding:28px">
<h3 style="font-size:22px;margin:0 0 14px;color:#0E3B2C">Trajetória</h3>
<div style="display:flex;flex-direction:column;gap:16px;font-size:16px">
<div style="display:flex;flex-wrap:wrap;gap:4px 20px"><div style="flex:0 0 110px;font-weight:600;color:#8A5A35">2026</div><div style="flex:1 1 300px;color:#4B5B51">Criação da Franca Shoes, plataforma de comércio eletrônico no ar, e do portal igreja.eco.br com atendimento e divulgação automatizados.</div></div>
${trajetoriaExtra}
</div>
</div>
</div>
</div>
</div>
</div>

<div id="contato" style="background:#0E3B2C;color:#FFFFFF">
<div class="pad" style="max-width:1200px;margin:0 auto;padding:80px 24px;display:flex;flex-wrap:wrap;gap:40px;align-items:center">
<div style="flex:1 1 440px;min-width:0">
<h2 style="font-weight:700;font-size:44px;line-height:1.08;margin:0 0 16px;letter-spacing:-0.01em">Tem terra parada? Vamos conversar.</h2>
<p style="margin:0;font-size:19px;color:#D5E6D0;max-width:560px">Conte onde fica a sua terra e o tamanho dela. A primeira conversa é sem compromisso, e eu atendo Franca, a Alta Mogiana e o Sul de Minas.</p>
</div>
<div style="flex:1 1 360px;min-width:0;background:#FFFFFF;color:#16241C;border-radius:24px;padding:32px;display:flex;flex-direction:column;gap:14px">
<a class="btn btn-sun" href="${wa}" target="_blank" rel="noopener">WhatsApp: ${esc(WHATSAPP_TEXTO)}</a>
${emailLinha}
<div style="font-size:16px;color:#4B5B51">Site: <a href="/">igreja.eco.br</a></div>
<div style="font-size:15px;color:#4B5B51">Região atendida: Franca (SP), Alta Mogiana, Lago de Furnas e Sul de Minas.</div>
</div>
</div>
</div>

<div style="background:#0A2C21;color:#D5E6D0">
<div class="pad" style="max-width:1200px;margin:0 auto;padding:28px 24px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;font-size:14px">
<div><strong style="color:#FFFFFF">Igreja Eco Agroecologia</strong> · Terra parada vira produção</div>
<a href="/" style="color:#D5E6D0">igreja.eco.br</a>
</div>
</div>

</div>
`;

export default function Terras() {
  return createElement(
    Fragment,
    null,
    createElement(Head, null, createElement('title', null, TITULO), createElement('meta', { name: 'description', content: DESCRICAO })),
    createElement('div', { dangerouslySetInnerHTML: { __html: html } })
  );
}

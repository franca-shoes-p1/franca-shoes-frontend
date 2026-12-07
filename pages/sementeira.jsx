import React from 'react';
import Link from 'next/link';
import SiteLayout from '../lib/SiteLayout';
import CursoRuralBanner from '../lib/CursoRuralBanner';
import s from '../styles/site.module.css';

/* Lançamento gratuito e on-line: fé e agroecologia. Sem venda e sem cadastro no site. */
const zap = (t) => `https://wa.me/5516991543663?text=${encodeURIComponent(t)}`;
const PARTICIPAR = zap('Olá! Quero participar da Sementeira. Minha cidade é: ');
const REVISAR = zap('Olá! Quero ajudar a revisar a Sementeira. Minha experiência é: ');

const ENCONTROS = [
  ['1. Começar', 'Conversa sobre fé e cuidado. Prática: escolher um vaso ou canteiro.'],
  ['2. Preparar', 'Conversa sobre paciência. Prática: preparar a terra.'],
  ['3. Plantar', 'Conversa sobre esperança. Prática: plantar um tempero ou hortaliça.'],
  ['4. Partilhar', 'Conversa sobre partilha. Prática: mostrar o resultado e trocar experiências.'],
];

export default function Sementeira() {
  return (
    <SiteLayout titulo="Sementeira: fé e plantio" descricao="Quatro encontros on-line gratuitos que unem fé cristã e agroecologia.">
      <section className={s.hero}>
        <div className={s.contido}>
          <span className={s.selinho}>Gratuito e on-line</span>
          <h1>Sementeira: fé e plantio</h1>
          <p>Quatro encontros para começar a cuidar de uma planta em casa e conversar sobre fé, em comunidade.</p>
          <div className={s.acoes}>
            <a href={PARTICIPAR} className={s.botao} target="_blank" rel="noopener noreferrer">Quero participar</a>
          </div>
        </div>
      </section>
      <section className={s.secao}>
        <div className={s.contido}>
          <h2>Os quatro encontros</h2>
          <div className={s.grade}>
            {ENCONTROS.map(([t, p]) => (<article key={t} className={s.cartao}><h3>{t}</h3><p>{p}</p></article>))}
          </div>
          <p>As datas serão combinadas com os inscritos. Você só precisa de um celular e de um vaso ou pedaço de terra.</p>
        </div>
      </section>
      <section className={`${s.secao} ${s.clara}`}>
        <div className={s.contido}>
          <h2>Primeira turma, em construção</h2>
          <p>A igreja está em formação, sem registro e sem local físico. A comunidade está sendo planejada para o Amazonas, e os encontros on-line são abertos a quem mora em qualquer lugar. O material ainda não passou por revisão de um líder religioso nem de um técnico agrícola. Não há cobrança.</p>
          <p>Você é pastor, líder, professor, produtor ou técnico? Ajude a revisar.</p>
          <p><a href={REVISAR} target="_blank" rel="noopener noreferrer">Quero ajudar a revisar →</a></p>
          <p><Link href="/">← Voltar à página inicial</Link></p>
        </div>
      </section>
      <CursoRuralBanner />
    </SiteLayout>
  );
}

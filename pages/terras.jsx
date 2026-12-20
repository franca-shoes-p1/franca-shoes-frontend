import { createElement, Fragment } from 'react';
import Head from 'next/head';
import TerrasSecao from '../lib/TerrasSecao';

/* Página própria: www.igreja.eco.br/terras (a mesma seção também está no fim da home).
   Textos, telefone, portfólio e currículo: edite lib/TerrasSecao.jsx. */

const TITULO = 'Terra parada vira produção | Igreja Eco Agroecologia';
const DESCRICAO = 'Projeto, implantação e inauguração de áreas de produção de vegetais e animais em terras sem uso. Franca, Alta Mogiana e Sul de Minas.';

export default function Terras() {
  return createElement(
    Fragment,
    null,
    createElement(Head, null, createElement('title', null, TITULO), createElement('meta', { name: 'description', content: DESCRICAO })),
    createElement(TerrasSecao, null)
  );
}

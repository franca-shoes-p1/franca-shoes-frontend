import React from 'react';

/* Ícones simples (traço) para cada rede. Herdam a cor do texto. */
const FORMAS = {
  youtube: <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.2v5.6l5-2.8z" fill="currentColor" stroke="none" /></>,
  whatsapp: <><path d="M4 20l1.2-4.1A8.5 8.5 0 1 1 8.3 19z" /><path d="M9 8.6c.2 2.7 3.6 6.1 6.4 6.4l1.2-1.4-2-1-1 .6c-.9-.4-1.8-1.3-2.2-2.2l.6-1-1-2z" fill="currentColor" stroke="none" /></>,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" /></>,
  facebook: <><circle cx="12" cy="12" r="9" /><path d="M13.5 20v-6.5h2.2l.4-2.6h-2.6V9.4c0-.8.3-1.3 1.4-1.3h1.3V5.8a15 15 0 0 0-1.9-.1c-2 0-3.3 1.2-3.3 3.4v1.8H8.800v2.600H11V20" /></>,
  tiktok: <><path d="M14 3v11.2a3.7 3.7 0 1 1-3.7-3.7" /><path d="M14 3c.3 2.4 1.9 4 4.5 4.200" /></>,
  telegram: <><path d="M21 4L3 11.200l5.400 1.900L10 19l3.200-3.700L17.500 19z" /><path d="M8.400 13.100L21 4l-8.800 10.200" /></>,
  email: <><rect x="3" y="5.500" width="18" height="13" rx="3" /><path d="M4 8l8 5.500L20 8" /></>,
};

export default function IconeRede({ id, tamanho = 24 }) {
  return (
    <svg aria-hidden="true" width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {FORMAS[id]}
    </svg>
  );
}

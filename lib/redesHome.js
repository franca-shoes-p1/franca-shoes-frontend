/* Redes e contato mostrados na home (ícones do topo, cartões e rodapé).
   Os links vêm de lib/redes.js (a mesma lista da página /entrar), então basta mudar lá.
   TikTok e e-mail não estão lá: para ligar o TikTok, cole o link em "url" abaixo. Rede com "url" vazio não aparece. */
import { REDES as BASE } from './redes';

const link = (id) => (BASE.find((r) => r.id === id) || {}).url || '';

export const REDES_HOME = [
  { id: 'youtube', nome: 'YouTube', texto: 'Lives todos os dias, ao vivo, no canal da igreja.', rotulo: 'Assistir ao vivo', url: link('youtube') },
  { id: 'whatsapp', nome: 'WhatsApp', texto: 'Fale direto com o fundador, tire dúvidas e peça ajuda.', rotulo: 'Chamar no WhatsApp', url: link('whatsapp') },
  { id: 'instagram', nome: 'Instagram', texto: 'Fotos, bastidores e recados do dia a dia da comunidade.', rotulo: 'Seguir no Instagram', url: link('instagram') },
  { id: 'facebook', nome: 'Facebook', texto: 'Acompanhe as novidades e compartilhe com a família.', rotulo: 'Abrir no Facebook', url: link('facebook') },
  { id: 'telegram', nome: 'Telegram', texto: 'Avisos e conversas direto com o Ricardo.', rotulo: 'Falar no Telegram', url: link('telegram') },
  { id: 'tiktok', nome: 'TikTok', texto: 'Vídeos curtos com a palavra e a vida na roça.', rotulo: 'Ver no TikTok', url: '' },
  { id: 'email', nome: 'E-mail', texto: 'Para assuntos mais longos, parcerias e documentos.', rotulo: 'Escrever um e-mail', url: 'mailto:ricardobelo1973@gmail.com' },
];

export const REDES_ATIVAS = REDES_HOME.filter((r) => r.url);

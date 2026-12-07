import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/site';

export function WhatsAppFloat() {
  const url = buildWhatsAppUrl(
    'Hola HABIT IA, necesito información sobre sus productos y servicios.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-500/30 transition hover:scale-105 hover:bg-emerald-400"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

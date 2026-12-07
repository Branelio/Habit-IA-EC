import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  PlayCircle,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site';

export function IslandSection() {
  const visitUrl = buildWhatsAppUrl(
    'Hola HABIT IA, quiero coordinar una visita a la isla en Vista Valle Shopping para probar los equipos en vivo.'
  );

  return (
    <section
      id="isla"
      className="border-t border-slate-200/80 py-20 dark:border-white/5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3.5 py-1 text-xs font-semibold text-purple-700 dark:border-purple-400/30 dark:text-purple-200">
              <PlayCircle className="h-3.5 w-3.5" />
              EXPERIENCIA EN VIVO
            </span>

            <h2 className="font-display mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
              Visita nuestra Isla Comercial en Vista Valle Shopping
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              No compres tecnología a ciegas. En nuestra isla interactiva puedes
              probar cerraduras inteligentes, cámaras EZVIZ y Hikvision,
              interruptores domóticos y wearables HAVIT en funcionamiento real,
              con asesoría comercial personalizada.
            </p>

            <div className="mt-6 space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                <span>
                  {SITE_CONFIG.location.mall} · {SITE_CONFIG.location.city}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                <span>{SITE_CONFIG.location.hours}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={visitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-90 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                Agendar demostración
              </a>
              <a
                href={SITE_CONFIG.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-cyan-500/50 hover:bg-slate-50 sm:w-auto dark:border-white/15 dark:bg-white/5 dark:text-white dark:shadow-none dark:hover:border-cyan-400/40 dark:hover:bg-white/10"
              >
                <ExternalLink className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
                Abrir en Google Maps
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="glass-panel overflow-hidden rounded-3xl p-2">
              <img
                src="/images/isla-vista-valle.jpeg"
                alt="Isla comercial HABIT IA en Vista Valle Shopping"
                className="h-64 w-full rounded-2xl object-cover sm:h-72 lg:h-80"
                loading="lazy"
              />
            </div>

            <div className="glass-panel overflow-hidden rounded-3xl p-2">
              <iframe
                title="Ubicación Vista Valle Shopping - HABIT IA"
                src={SITE_CONFIG.location.mapsEmbedUrl}
                className="h-64 w-full rounded-2xl border-0 sm:h-72 lg:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

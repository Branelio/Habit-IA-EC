import { ArrowRight, Calendar, ShieldCheck, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/site';

export function Hero() {
  const demoUrl = buildWhatsAppUrl(
    'Hola HABIT IA, quiero agendar una demostración en la isla de Vista Valle Shopping.'
  );

  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-purple-500/15 via-indigo-500/10 to-cyan-400/15 blur-3xl dark:from-purple-600/20 dark:via-indigo-500/15 dark:to-cyan-400/20"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-600/20 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-cyan-700 dark:border-cyan-400/25 dark:text-cyan-200">
            <Sparkles className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-300" />
            DOMÓTICA · SEGURIDAD ELECTRÓNICA · TECNOLOGÍA INTELIGENTE
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Tu espacio más{' '}
            <span className="text-gradient-brand">seguro, cómodo y conectado</span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Acercamos soluciones reales de automatización, cerraduras inteligentes,
            videovigilancia con IA y tecnología personal para hogares, comercios y
            oficinas en Ecuador. Prueba los equipos en vivo y recibe asesoría
            personalizada.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#catalogo"
              className="bg-gradient-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-90 sm:w-auto"
            >
              Explorar Catálogo
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-cyan-500/50 hover:bg-slate-50 sm:w-auto dark:border-white/15 dark:bg-white/5 dark:text-white dark:shadow-none dark:hover:border-cyan-400/40 dark:hover:bg-white/10"
            >
              <Calendar className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
              Agendar demo en Vista Valle
            </a>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              value: '+12 años',
              label: 'Trayectoria con TechResources',
            },
            {
              value: '13 sucursales',
              label: 'Cobertura y respaldo nacional',
            },
            {
              value: 'EPIQ · The Hills · Aquarella',
              label: 'Experiencia en proyectos de alto nivel',
            },
          ].map((stat) => (
            <div
              key={stat.value}
              className="glass-panel flex flex-col items-center rounded-2xl px-5 py-5 text-center"
            >
              <div className="flex items-center gap-1.5 text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                <ShieldCheck className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>{stat.value}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

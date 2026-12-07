import { Building2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function AboutSection() {
  return (
    <section
      id="nosotros"
      className="border-t border-slate-200/80 bg-slate-100/80 py-20 transition-colors dark:border-white/5 dark:bg-[#0A0D16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            Respaldo empresarial ecuatoriano
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            HABIT IA nace de la unión de empresas especializadas en tecnología,
            integración electrónica y desarrollo inmobiliario.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SITE_CONFIG.groupCompanies.map((company) => (
            <div
              key={company.name}
              className="glass-panel rounded-2xl p-6 transition hover:border-purple-500/40 dark:hover:border-purple-400/35"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="rounded-xl bg-slate-100 p-2.5 text-cyan-600 dark:bg-white/5 dark:text-cyan-300">
                  <Building2 className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-300">
                  {company.badge}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                {company.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {company.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

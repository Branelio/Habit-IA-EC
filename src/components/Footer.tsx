import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12 transition-colors dark:border-white/10 dark:bg-[#05070C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <img
              src="/images/logo-habitia.jpg"
              alt="HABIT IA EC"
              className="h-11 w-auto rounded-lg object-contain ring-1 ring-slate-900/10 dark:ring-0"
            />
            <p className="mt-4 max-w-xs text-sm text-slate-600 dark:text-slate-400">
              {SITE_CONFIG.tagline}. Soluciones prácticas para hogares,
              comercios y espacios corporativos.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold tracking-wider text-slate-900 uppercase dark:text-white">
              Navegación
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="#soluciones"
                  className="hover:text-cyan-600 dark:hover:text-cyan-300"
                >
                  Soluciones
                </a>
              </li>
              <li>
                <a
                  href="#catalogo"
                  className="hover:text-cyan-600 dark:hover:text-cyan-300"
                >
                  Catálogo de productos
                </a>
              </li>
              <li>
                <a
                  href="#isla"
                  className="hover:text-cyan-600 dark:hover:text-cyan-300"
                >
                  Isla Vista Valle
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  className="hover:text-cyan-600 dark:hover:text-cyan-300"
                >
                  Respaldo empresarial
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold tracking-wider text-slate-900 uppercase dark:text-white">
              Contacto
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>{SITE_CONFIG.whatsappDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>{SITE_CONFIG.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                <a
                  href={SITE_CONFIG.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-600 dark:hover:text-cyan-300"
                >
                  {SITE_CONFIG.location.mall}, {SITE_CONFIG.location.city}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 dark:border-white/10">
          © {new Date().getFullYear()} {SITE_CONFIG.legalName}. Todos los
          derechos reservados.
        </div>
      </div>
    </footer>
  );
}

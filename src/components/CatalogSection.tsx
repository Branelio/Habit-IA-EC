import { useMemo, useState } from 'react';
import { Check, MessageCircle, Search, Wrench, Zap } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type CategoryId } from '../data/catalog';
import { buildWhatsAppUrl } from '../config/site';

export function CatalogSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.brand.toLowerCase().includes(normalizedQuery) ||
        product.summary.toLowerCase().includes(normalizedQuery) ||
        product.specs.some((s) => s.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [selectedCategory, query]);

  return (
    <section
      id="catalogo"
      className="border-t border-slate-200/80 bg-slate-100/80 py-20 transition-colors dark:border-white/5 dark:bg-[#0A0D16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
              Portafolio de Productos
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
              Explora nuestras líneas de domótica, seguridad, conectividad y
              tecnología personal. Cotiza cualquier equipo directamente por
              WhatsApp.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar marca, modelo o función..."
              className="w-full rounded-full border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:outline-none dark:border-white/10 dark:bg-[#0F1524] dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400/50"
            />
          </div>
        </div>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-gradient-brand text-white shadow-md shadow-cyan-500/20'
                    : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="glass-panel mt-12 rounded-2xl p-10 text-center">
            <p className="text-slate-600 dark:text-slate-300">
              No encontramos equipos que coincidan con "{query}".
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 text-sm font-semibold text-cyan-600 hover:underline dark:text-cyan-300"
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const isProject = product.serviceMode === 'proyecto-instalacion';
              const waUrl = buildWhatsAppUrl(
                `Hola HABIT IA, me interesa cotizar: ${product.name} (${product.brand}).`
              );

              return (
                <article
                  key={product.id}
                  className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:border-cyan-500/40 dark:hover:border-cyan-400/35"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-slate-200/80 px-2.5 py-1 text-xs font-semibold text-slate-800 dark:bg-white/10 dark:text-slate-200">
                        {product.brand}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                          isProject
                            ? 'bg-purple-500/10 text-purple-700 dark:bg-purple-500/15 dark:text-purple-200'
                            : 'bg-cyan-500/10 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-200'
                        }`}
                      >
                        {isProject ? (
                          <>
                            <Wrench className="h-3 w-3" />
                            Asesoría / Instalación
                          </>
                        ) : (
                          <>
                            <Zap className="h-3 w-3" />
                            Demo / Entrega en Isla
                          </>
                        )}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {product.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 dark:border-white/10">
                      {product.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-600/30 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-700 transition hover:bg-cyan-600 hover:text-white dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-200 dark:hover:bg-cyan-400/20 dark:hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Cotizar por WhatsApp
                  </a>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

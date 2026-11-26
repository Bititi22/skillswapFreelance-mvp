import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { Category, Mode } from '../types';
import { useApp } from '../lib/store';
import ServiceCard from '../components/ServiceCard';

const CATEGORIES: Array<Category | 'Toutes'> = ['Toutes', 'Dev', 'Design', 'Marketing', 'Rédaction'];
const MODES: Array<Mode | 'Tous'> = ['Tous', 'Troc', 'Payant'];

export default function Catalogue() {
  const { offers } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState<Category | 'Toutes'>(
    (searchParams.get('categorie') as Category) ?? 'Toutes',
  );
  const [mode, setMode] = useState<Mode | 'Tous'>((searchParams.get('mode') as Mode) ?? 'Tous');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return offers.filter((o) => {
      if (category !== 'Toutes' && o.category !== category) return false;
      if (mode !== 'Tous' && o.mode !== mode) return false;
      if (!q) return true;
      const haystack = [
        o.title,
        o.description,
        o.category,
        o.provider.name,
        o.provider.role,
        ...o.tags,
        o.wantedSkill ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [offers, query, category, mode]);

  const hasActiveFilters = query.trim() !== '' || category !== 'Toutes' || mode !== 'Tous';

  function resetFilters() {
    setQuery('');
    setCategory('Toutes');
    setMode('Tous');
    setSearchParams({}, { replace: true });
  }

  const filterPill = (active: boolean) => [
    'rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200',
    active
      ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/25'
      : 'bg-slate-800/70 text-slate-300 hover:bg-slate-700/70 hover:text-white',
  ].join(' ');

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-10">
        <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Catalogue des services
        </h1>
        <p className="text-slate-400">
          {offers.length} offres disponibles, en troc ou au paiement classique.
        </p>
      </div>

      {/* Recherche */}
      <div className="mb-6">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un service, une compétence, un freelance..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900/70 py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {/* Filtres */}
      <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/50 p-4 sm:p-5">
        <button
          type="button"
          onClick={() => setFiltersOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-2 md:cursor-default"
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-white">
            <SlidersHorizontal className="h-4 w-4 text-indigo-400" />
            Filtres
            {hasActiveFilters && (
              <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-xs font-semibold text-indigo-300">
                actifs
              </span>
            )}
          </span>
          <span className="flex items-center gap-3">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  resetFilters();
                }}
                className="flex items-center gap-1 text-xs font-medium text-slate-400 transition-colors hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
                Réinitialiser
              </button>
            )}
            <span className="text-slate-400 md:hidden">{filtersOpen ? '−' : '+'}</span>
          </span>
        </button>

        <div className={`${filtersOpen ? 'block' : 'hidden'} mt-4 space-y-4 md:block`}>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Catégorie
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={filterPill(category === c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Mode
            </p>
            <div className="flex flex-wrap gap-2">
              {MODES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={filterPill(mode === m)}
                >
                  {m === 'Tous' ? 'Tous les modes' : m}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Résultats */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 px-6 py-16 text-center">
          <Search className="mx-auto mb-4 h-8 w-8 text-slate-600" />
          <p className="mb-1 font-semibold text-white">Aucune offre trouvée</p>
          <p className="mb-6 text-sm text-slate-400">
            Essayez d'élargir votre recherche ou de retirer certains filtres.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-slate-500">
            {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((offer) => (
              <ServiceCard key={offer.id} offer={offer} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

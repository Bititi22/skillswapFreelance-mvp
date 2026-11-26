import { BadgeCheck, ArrowLeftRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ServiceOffer } from '../types';

const MODE_STYLES: Record<ServiceOffer['mode'], string> = {
  Troc: 'bg-violet-500/10 text-violet-300 ring-1 ring-inset ring-violet-500/30',
  Payant: 'bg-emerald-500/10 text-emerald-300 ring-1 ring-inset ring-emerald-500/30',
};

interface Props {
  offer: ServiceOffer;
}

export default function ServiceCard({ offer }: Props) {
  return (
    <Link
      to={`/services/${offer.id}`}
      className="group flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/40 hover:bg-slate-900 hover:shadow-xl hover:shadow-indigo-500/10"
    >
      <div className="mb-3 flex items-center gap-2">
        <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300">
          {offer.category}
        </span>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${MODE_STYLES[offer.mode]}`}>
          {offer.mode === 'Troc' ? 'Troc' : `${offer.price} €`}
        </span>
      </div>

      <h3 className="mb-2 text-base font-semibold leading-snug text-white transition-colors group-hover:text-indigo-300">
        {offer.title}
      </h3>
      <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-slate-400">
        {offer.description}
      </p>

      <div className="mt-auto flex items-center gap-3 border-t border-slate-800/80 pt-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/30 to-violet-600/30 text-xs font-bold text-indigo-300 ring-1 ring-indigo-500/30">
          {offer.provider.initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1 truncate text-sm font-medium text-slate-200">
            {offer.provider.name}
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
          </p>
          <p className="truncate text-xs text-slate-500">{offer.provider.role}</p>
        </div>
      </div>

      {offer.mode === 'Troc' && offer.wantedSkill && (
        <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-violet-500/5 px-3 py-2 text-xs text-violet-300 ring-1 ring-inset ring-violet-500/20">
          <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Contre : {offer.wantedSkill}</span>
        </div>
      )}
    </Link>
  );
}

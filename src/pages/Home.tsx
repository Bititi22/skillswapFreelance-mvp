import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowRight,
  CreditCard,
  Handshake,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { useApp } from '../lib/store';
import ServiceCard from '../components/ServiceCard';

export default function Home() {
  const { offers } = useApp();
  const featured = offers.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute -top-20 right-0 h-[300px] w-[400px] rounded-full bg-violet-600/15 blur-[100px]" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 text-center sm:px-6 sm:pt-28">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
            <Sparkles className="h-4 w-4" />
            La marketplace du troc entre freelances
          </span>
          <h1 className="mx-auto mb-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl sm:leading-[1.15]">
            Échangez vos compétences,
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              {' '}sans forcément payer
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-400">
            SkillSwap met en relation les freelances : troquez vos services contre ceux
            d'autres indépendants, ou vendez-les au prix classique. Vous choisissez le mode.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/services"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:from-indigo-400 hover:to-violet-500 hover:shadow-indigo-500/40 sm:w-auto"
            >
              Explorer le catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services?mode=Troc"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-7 py-3.5 text-base font-semibold text-slate-200 transition-all duration-200 hover:border-slate-600 hover:bg-slate-800 sm:w-auto"
            >
              <ArrowLeftRight className="h-4 w-4" />
              Voir les trocs
            </Link>
          </div>

          <div className="mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-4">
            {[
              { icon: Users, value: '2 400+', label: 'freelances actifs' },
              { icon: Handshake, value: '8 300', label: 'tros réalisés' },
              { icon: Star, value: '4,9/5', label: 'satisfaction moyenne' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-slate-800 bg-slate-900/50 px-4 py-5">
                <s.icon className="mx-auto mb-2 h-5 w-5 text-indigo-400" />
                <p className="text-xl font-bold text-white sm:text-2xl">{s.value}</p>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deux modes */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="mb-3 text-center text-2xl font-bold text-white sm:text-3xl">
          Deux façons de collaborer
        </h2>
        <p className="mx-auto mb-12 max-w-xl text-center text-slate-400">
          Chaque annonce précise son mode : échange de compétences ou paiement classique.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-violet-500/25 bg-gradient-to-b from-violet-500/10 to-slate-900/40 p-8">
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 ring-1 ring-violet-500/30">
              <ArrowLeftRight className="h-6 w-6 text-violet-300" />
            </span>
            <h3 className="mb-2 text-xl font-bold text-white">Le troc de compétences</h3>
            <p className="mb-5 leading-relaxed text-slate-400">
              Votre site contre sa photo, votre copywriting contre son audit UX. Chaque
              annonce en mode troc indique la compétence recherchée en échange.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {['Zéro argent qui change de main', 'Valeur échangée estimée équitablement', 'Parfait pour faire grandir son réseau'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Handshake className="h-4 w-4 shrink-0 text-violet-400" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-b from-emerald-500/10 to-slate-900/40 p-8">
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 ring-1 ring-emerald-500/30">
              <CreditCard className="h-6 w-6 text-emerald-300" />
            </span>
            <h3 className="mb-2 text-xl font-bold text-white">Le paiement classique</h3>
            <p className="mb-5 leading-relaxed text-slate-400">
              Certaines prestations se vendent au prix affiché. Vous payez en toute
              sécurité via la plateforme, le freelance est payé à la livraison.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {['Prix transparent, affiché sur l\u2019annonce', 'Paiement sécurisé et séquestre', 'Facturation automatique pour les indépendants'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="mb-12 text-center text-2xl font-bold text-white sm:text-3xl">
          Comment ça marche ?
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { step: '1', title: 'Publiez ou cherchez', text: 'Listez vos services et indiquez la compétence que vous recherchez en échange, ou fixez votre prix.' },
            { step: '2', title: 'Mettez-vous en accord', text: 'Discutez via la messagerie intégrée, cadrez la mission et validez l\u2019échange ou le paiement.' },
            { step: '3', title: 'Échangez et notez', text: 'Réalisez les missions, libérez les fonds et laissez une évaluation pour renforcer la communauté.' },
          ].map((s) => (
            <div key={s.step} className="relative rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">
                {s.step}
              </span>
              <h3 className="mb-2 text-lg font-semibold text-white">{s.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Annonces en vedette */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Annonces en vedette</h2>
            <p className="mt-2 text-slate-400">Un aperçu des dernières offres de la communauté.</p>
          </div>
          <Link
            to="/services"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-indigo-400 transition-colors hover:text-indigo-300 sm:inline-flex"
          >
            Tout voir
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((offer) => (
            <ServiceCard key={offer.id} offer={offer} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-indigo-600/20 via-slate-900 to-violet-600/20 p-10 text-center sm:p-14">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[90px]" />
          <div className="relative">
            <Search className="mx-auto mb-5 h-8 w-8 text-indigo-300" />
            <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
              Prêt à échanger votre première compétence ?
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-slate-300">
              Rejoignez la communauté SkillSwap et trouvez le freelance qui a exactement
              ce qu'il vous faut.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all duration-200 hover:from-indigo-400 hover:to-violet-500"
            >
              Parcourir les annonces
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

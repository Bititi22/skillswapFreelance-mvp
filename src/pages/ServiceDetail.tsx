import { useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  BadgeCheck,
  Calendar,
  CreditCard,
  Mail,
  MessageSquare,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../lib/store';

export default function ServiceDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getOfferById, user, startConversation } = useApp();
  const offer = getOfferById(id);
  const [contactOpen, setContactOpen] = useState(false);
  const [message, setMessage] = useState('');

  if (!offer) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <h1 className="mb-3 text-2xl font-bold text-white">Offre introuvable</h1>
        <p className="mb-8 text-slate-400">
          Cette annonce n'existe plus ou a été retirée par son auteur.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:from-indigo-400 hover:to-violet-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour au catalogue
        </Link>
      </div>
    );
  }

  const isTroc = offer.mode === 'Troc';

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        to="/services"
        className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour au catalogue
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Contenu principal */}
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
              {offer.category}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                isTroc
                  ? 'bg-violet-500/10 text-violet-300 ring-1 ring-inset ring-violet-500/30'
                  : 'bg-emerald-500/10 text-emerald-300 ring-1 ring-inset ring-emerald-500/30'
              }`}
            >
              {isTroc ? <ArrowLeftRight className="h-3.5 w-3.5" /> : <CreditCard className="h-3.5 w-3.5" />}
              {isTroc ? 'Troc de compétences' : 'Paiement classique'}
            </span>
          </div>

          <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {offer.title}
          </h1>

          <p className="mb-8 whitespace-pre-line leading-relaxed text-slate-400">
            {offer.description}
          </p>

          {isTroc && offer.wantedSkill && (
            <div className="mb-8 rounded-2xl border border-violet-500/25 bg-gradient-to-r from-violet-500/10 to-transparent p-5">
              <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-violet-300">
                <ArrowLeftRight className="h-4 w-4" />
                Compétence recherchée en échange
              </p>
              <p className="text-slate-300">{offer.wantedSkill}</p>
            </div>
          )}

          <div className="mb-8">
            <h2 className="mb-3 text-lg font-semibold text-white">Savoir-faire mobilisés</h2>
            <div className="flex flex-wrap gap-2">
              {offer.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1 text-xs text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Prestataire */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">Votre interlocuteur</h2>
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/30 to-violet-600/30 text-lg font-bold text-indigo-300 ring-1 ring-indigo-500/30">
                {offer.provider.initials}
              </span>
              <div>
                <p className="flex items-center gap-1.5 font-semibold text-white">
                  {offer.provider.name}
                  <BadgeCheck className="h-4 w-4 text-indigo-400" />
                </p>
                <p className="text-sm text-slate-400">{offer.provider.role}</p>
                <p className="mt-1 flex items-center gap-1 text-sm">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-white">{offer.provider.rating.toFixed(1)}</span>
                  <span className="text-slate-500">({offer.provider.reviews} avis)</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Panneau latéral */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-black/20">
            {isTroc ? (
              <div className="mb-5">
                <p className="text-sm text-slate-400">Mode d'échange</p>
                <p className="text-2xl font-extrabold text-white">Troc</p>
                <p className="mt-2 text-sm text-slate-400">
                  Contre : <span className="text-violet-300">{offer.wantedSkill}</span>
                </p>
              </div>
            ) : (
              <div className="mb-5">
                <p className="text-sm text-slate-400">Prix de la prestation</p>
                <p className="text-3xl font-extrabold text-white">
                  {offer.price}
                  <span className="ml-1 text-base font-medium text-slate-400">€</span>
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:from-indigo-400 hover:to-violet-500 hover:shadow-indigo-500/40"
            >
              <MessageSquare className="h-4 w-4" />
              Contacter
            </button>

            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                {isTroc ? 'Échange encadré par SkillSwap' : 'Paiement sécurisé sous séquestre'}
              </li>
              <li className="flex items-center gap-2">
                <Calendar className="h-4 w-4 shrink-0 text-indigo-400" />
                Réponse moyenne en moins de 24 h
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-slate-500" />
                Suivi via la messagerie intégrée
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Modale de contact */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setContactOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">Contacter {offer.provider.name}</h2>
                <p className="mt-1 text-sm text-slate-400">
                  À propos de « {offer.title} »
                </p>
              </div>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                aria-label="Fermer"
              >
                ✕
              </button>
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              placeholder={
                isTroc
                  ? `Bonjour, je vous propose ${offer.wantedSkill?.toLowerCase()} en échange de votre service...`
                  : 'Bonjour, votre offre m\'intéresse. Pouvez-vous me donner plus de détails ?'
              }
              className="mb-4 w-full resize-none rounded-xl border border-slate-700 bg-slate-950/70 p-4 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
            />
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              >
                Annuler
              </button>
              <button
                type="button"
                disabled={message.trim() === ''}
                onClick={() => {
                  const conversationId = startConversation(
                    offer.provider.name,
                    offer.title,
                    message.trim(),
                  );
                  setContactOpen(false);
                  navigate('/messages', { state: { conversationId } });
                }}
                className="rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-400 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              >
                Envoyer le message
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

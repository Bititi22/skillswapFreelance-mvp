import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  CreditCard,
  Eye,
  Pencil,
  Plus,
  Save,
  Trash2,
  User,
  X,
} from 'lucide-react';
import type { Category, Mode, ServiceOffer } from '../types';
import { useApp } from '../lib/store';

const CATEGORIES: Category[] = ['Dev', 'Design', 'Marketing', 'Rédaction'];

interface OfferFormState {
  title: string;
  category: Category;
  description: string;
  mode: Mode;
  price: string;
  wantedSkill: string;
  tags: string;
}

const EMPTY_FORM: OfferFormState = {
  title: '',
  category: 'Dev',
  description: '',
  mode: 'Troc',
  price: '',
  wantedSkill: '',
  tags: '',
};

const inputClass =
  'w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20';

function OfferForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: OfferFormState;
  onSubmit: (data: OfferFormState) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<OfferFormState>(
    initial ?? EMPTY_FORM,
  );
  const [error, setError] = useState('');

  function set<K extends keyof OfferFormState>(key: K, value: OfferFormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      setError('Le titre et la description sont obligatoires.');
      return;
    }
    if (form.mode === 'Payant' && (!form.price.trim() || Number(form.price) <= 0)) {
      setError('Indiquez un prix valide pour une offre en paiement classique.');
      return;
    }
    if (form.mode === 'Troc' && !form.wantedSkill.trim()) {
      setError('Indiquez la compétence recherchée en échange pour un troc.');
      return;
    }
    setError('');
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 rounded-2xl border border-indigo-500/25 bg-slate-900/70 p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-white">
          {initial ? 'Modifier l\u2019offre' : 'Nouvelle offre'}
        </h3>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          aria-label="Fermer le formulaire"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-slate-300">Titre</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="Ex. : Site vitrine React sur-mesure"
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-300">Catégorie</label>
          <select
            value={form.category}
            onChange={(e) => set('category', e.target.value as Category)}
            className={inputClass}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-300">Mode d'échange</label>
          <div className="flex gap-2">
            {(['Troc', 'Payant'] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => set('mode', m)}
                className={[
                  'flex-1 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200',
                  form.mode === m
                    ? m === 'Troc'
                      ? 'bg-violet-500/20 text-violet-300 ring-1 ring-violet-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                    : 'bg-slate-800/70 text-slate-400 hover:text-white',
                ].join(' ')}
              >
                {m === 'Troc' ? 'Troc' : 'Payant'}
              </button>
            ))}
          </div>
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-slate-300">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            rows={4}
            placeholder="Décrivez précisément la prestation, les livrables et les délais..."
            className={`${inputClass} resize-none`}
          />
        </div>
        {form.mode === 'Payant' ? (
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">Prix (€)</label>
            <input
              type="number"
              min="1"
              value={form.price}
              onChange={(e) => set('price', e.target.value)}
              placeholder="Ex. : 450"
              className={inputClass}
            />
          </div>
        ) : (
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              Compétences recherchées en échange
            </label>
            <input
              type="text"
              value={form.wantedSkill}
              onChange={(e) => set('wantedSkill', e.target.value)}
              placeholder="Ex. : Montage vidéo"
              className={inputClass}
            />
          </div>
        )}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-300">
            Tags <span className="text-slate-500">(séparés par des virgules)</span>
          </label>
          <input
            type="text"
            value={form.tags}
            onChange={(e) => set('tags', e.target.value)}
            placeholder="Ex. : React, Responsive, SEO"
            className={inputClass}
          />
        </div>
      </div>

      {error && (
        <p className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300">
          {error}
        </p>
      )}

      <div className="mt-5 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
        >
          Annuler
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-400 hover:to-violet-500"
        >
          <Save className="h-4 w-4" />
          {initial ? 'Enregistrer' : 'Publier l\u2019offre'}
        </button>
      </div>
    </form>
  );
}

function toFormState(offer: ServiceOffer): OfferFormState {
  return {
    title: offer.title,
    category: offer.category,
    description: offer.description,
    mode: offer.mode,
    price: offer.price?.toString() ?? '',
    wantedSkill: offer.wantedSkill ?? '',
    tags: offer.tags.join(', '),
  };
}

export default function Dashboard() {
  const { user, offers, addOffer, updateOffer, deleteOffer, updateProfile } = useApp();
  const [tab, setTab] = useState<'offers' | 'profile'>('offers');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [profileName, setProfileName] = useState(user?.name ?? '');
  const [profileBio, setProfileBio] = useState(user?.bio ?? '');
  const [profileRole, setProfileRole] = useState(user?.role ?? '');
  const [profileSkills, setProfileSkills] = useState(user?.skills.join(', ') ?? '');
  const [profileSaved, setProfileSaved] = useState(false);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const myOffers = offers.filter(
    (o) => o.ownerId === user.id || o.provider.name === user.name,
  );

  function handleCreate(form: OfferFormState) {
    addOffer({
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      mode: form.mode,
      price: form.mode === 'Payant' ? Number(form.price) : undefined,
      wantedSkill: form.mode === 'Troc' ? form.wantedSkill.trim() : undefined,
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      ownerId: user!.id,
    });
    setShowForm(false);
  }

  function handleEdit(form: OfferFormState) {
    if (!editingId) return;
    updateOffer(editingId, {
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      mode: form.mode,
      price: form.mode === 'Payant' ? Number(form.price) : undefined,
      wantedSkill: form.mode === 'Troc' ? form.wantedSkill.trim() : undefined,
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    });
    setEditingId(null);
  }

  function handleProfileSave(e: React.FormEvent) {
    e.preventDefault();
    updateProfile({
      name: profileName.trim() || user!.name,
      bio: profileBio.trim(),
      role: profileRole.trim() || user!.role,
      skills: profileSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setProfileSaved(true);
    window.setTimeout(() => setProfileSaved(false), 2500);
  }

  const tabClass = (active: boolean) => [
    'rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200',
    active
      ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/25'
      : 'text-slate-400 hover:text-white',
  ].join(' ');

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Bonjour, {user.name.split(' ')[0]}
          </h1>
          <p className="mt-2 text-slate-400">{user.role}</p>
        </div>
        <div className="flex gap-1 rounded-xl border border-slate-800 bg-slate-900/60 p-1">
          <button type="button" onClick={() => setTab('offers')} className={tabClass(tab === 'offers')}>
            Mes offres
          </button>
          <button type="button" onClick={() => setTab('profile')} className={tabClass(tab === 'profile')}>
            Mon profil
          </button>
        </div>
      </div>

      {tab === 'offers' ? (
        <div>
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-sm text-slate-400">
              {myOffers.length} offre{myOffers.length > 1 ? 's' : ''} publiée
              {myOffers.length > 1 ? 's' : ''} — visible dans le catalogue.
            </p>
            {!showForm && editingId === null && (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-400 hover:to-violet-500"
              >
                <Plus className="h-4 w-4" />
                Créer une offre
              </button>
            )}
          </div>

          {showForm && (
            <OfferForm
              onSubmit={handleCreate}
              onCancel={() => {
                setShowForm(false);
              }}
            />
          )}

          {editingId !== null && (
            <OfferForm
              initial={toFormState(offers.find((o) => o.id === editingId)!)}
              onSubmit={handleEdit}
              onCancel={() => setEditingId(null)}
            />
          )}

          {myOffers.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 px-6 py-16 text-center">
              <User className="mx-auto mb-4 h-8 w-8 text-slate-600" />
              <p className="mb-1 font-semibold text-white">Aucune offre pour le moment</p>
              <p className="text-sm text-slate-400">
                Publiez votre première annonce pour apparaître dans le catalogue.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {myOffers.map((offer) => (
                <div
                  key={offer.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition-colors hover:border-slate-700"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300">
                          {offer.category}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                            offer.mode === 'Troc'
                              ? 'bg-violet-500/10 text-violet-300 ring-1 ring-inset ring-violet-500/30'
                              : 'bg-emerald-500/10 text-emerald-300 ring-1 ring-inset ring-emerald-500/30'
                          }`}
                        >
                          {offer.mode === 'Troc' ? (
                            <ArrowLeftRight className="h-3 w-3" />
                          ) : (
                            <CreditCard className="h-3 w-3" />
                          )}
                          {offer.mode === 'Troc' ? 'Troc' : `${offer.price} €`}
                        </span>
                      </div>
                      <h3 className="mb-1 font-semibold text-white">{offer.title}</h3>
                      <p className="line-clamp-2 text-sm text-slate-400">{offer.description}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <Link
                        to={`/services/${offer.id}`}
                        title="Voir l'annonce"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Voir
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(offer.id);
                          setShowForm(false);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-300"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Modifier
                      </button>
                      {confirmDeleteId === offer.id ? (
                        <span className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              deleteOffer(offer.id);
                              setConfirmDeleteId(null);
                            }}
                            className="rounded-lg bg-rose-500/20 px-3 py-2 text-xs font-semibold text-rose-300 ring-1 ring-rose-500/40 transition-colors hover:bg-rose-500/30"
                          >
                            Confirmer
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-lg px-2 py-2 text-xs font-medium text-slate-400 hover:text-white"
                          >
                            Annuler
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(offer.id)}
                          title="Supprimer l'offre"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Supprimer
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <form
          onSubmit={handleProfileSave}
          className="max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8"
        >
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/30 to-violet-600/30 text-xl font-bold text-indigo-300 ring-1 ring-indigo-500/30">
              {user.name
                .split(/\s+/)
                .slice(0, 2)
                .map((p) => p[0]?.toUpperCase() ?? '')
                .join('')}
            </span>
            <div>
              <p className="font-semibold text-white">{user.name}</p>
              <p className="text-sm text-slate-400">{user.email}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="profile-name" className="mb-1.5 block text-sm font-medium text-slate-300">
                Nom complet
              </label>
              <input
                id="profile-name"
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="profile-role" className="mb-1.5 block text-sm font-medium text-slate-300">
                Titre / métier
              </label>
              <input
                id="profile-role"
                type="text"
                value={profileRole}
                onChange={(e) => setProfileRole(e.target.value)}
                placeholder="Ex. : Développeuse front-end freelance"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="profile-bio" className="mb-1.5 block text-sm font-medium text-slate-300">
                Bio
              </label>
              <textarea
                id="profile-bio"
                value={profileBio}
                onChange={(e) => setProfileBio(e.target.value)}
                rows={4}
                placeholder="Présentez-vous en quelques lignes..."
                className={`${inputClass} resize-none`}
              />
            </div>
            <div>
              <label htmlFor="profile-skills" className="mb-1.5 block text-sm font-medium text-slate-300">
                Compétences <span className="text-slate-500">(séparées par des virgules)</span>
              </label>
              <input
                id="profile-skills"
                type="text"
                value={profileSkills}
                onChange={(e) => setProfileSkills(e.target.value)}
                placeholder="Ex. : React, TypeScript, UI Design"
                className={inputClass}
              />
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-400 hover:to-violet-500"
            >
              <Save className="h-4 w-4" />
              Enregistrer
            </button>
            {profileSaved && (
              <span className="text-sm font-medium text-emerald-400">Profil mis à jour !</span>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

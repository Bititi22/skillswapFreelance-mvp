import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeftRight, Rocket, UserPlus, LogIn } from 'lucide-react';
import { useApp } from '../lib/store';

type Tab = 'login' | 'signup';

const inputClass =
  'w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20';

export default function Login() {
  const navigate = useNavigate();
  const { login, loginDemo } = useApp();
  const [tab, setTab] = useState<Tab>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [skills, setSkills] = useState('');
  const [error, setError] = useState('');

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Veuillez renseigner votre email et votre mot de passe.');
      return;
    }
    setError('');
    login(email.split('@')[0].replace(/[.-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()), email);
    navigate('/dashboard');
  }

  function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Nom complet, email et mot de passe sont obligatoires.');
      return;
    }
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    setError('');
    login(
      name.trim(),
      email.trim(),
      skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    );
    navigate('/dashboard');
  }

  function handleDemo() {
    loginDemo();
    navigate('/dashboard');
  }

  const tabClass = (active: boolean) => [
    'flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200',
    active
      ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/25'
      : 'text-slate-400 hover:text-white',
  ].join(' ');

  return (
    <div className="relative mx-auto flex max-w-md flex-col px-4 py-16 sm:px-6">
      <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-[500px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[100px]" />
      <div className="relative">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/30">
            <ArrowLeftRight className="h-6 w-6 text-white" />
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Bienvenue sur SkillSwap
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Connectez-vous pour gérer vos offres, vos trocs et vos conversations.
          </p>
        </div>

        <div className="mb-6 flex gap-1 rounded-xl border border-slate-800 bg-slate-900/60 p-1">
          <button type="button" onClick={() => { setTab('login'); setError(''); }} className={tabClass(tab === 'login')}>
            Se connecter
          </button>
          <button type="button" onClick={() => { setTab('signup'); setError(''); }} className={tabClass(tab === 'signup')}>
            Créer un compte
          </button>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-black/20 sm:p-8">
          {tab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@exemple.fr"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Mot de passe
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={inputClass}
                />
              </div>
              {error && (
                <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-400 hover:to-violet-500"
              >
                <LogIn className="h-4 w-4" />
                Se connecter
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Nom complet
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Marie Durand"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="signup-email" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Email
                </label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@exemple.fr"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="signup-password" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Mot de passe
                </label>
                <input
                  id="signup-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="6 caractères minimum"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="skills" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Vos compétences <span className="text-slate-500">(séparées par des virgules)</span>
                </label>
                <input
                  id="skills"
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="Ex. : Montage vidéo, SEO, Illustration"
                  className={inputClass}
                />
              </div>
              {error && (
                <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-400 hover:to-violet-500"
              >
                <UserPlus className="h-4 w-4" />
                Créer mon compte
              </button>
            </form>
          )}

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-slate-800" />
            <span className="text-xs uppercase tracking-wider text-slate-500">ou</span>
            <span className="h-px flex-1 bg-slate-800" />
          </div>

          <button
            type="button"
            onClick={handleDemo}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-6 py-3 text-sm font-semibold text-indigo-300 transition-all hover:bg-indigo-500/20"
          >
            <Rocket className="h-4 w-4" />
            Connexion rapide (Compte Démo)
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">
            Le compte démo vous connecte avec un profil freelance pré-rempli.
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Pas encore convaincu ?{' '}
          <Link to="/services" className="font-semibold text-indigo-400 hover:text-indigo-300">
            Parcourez le catalogue
          </Link>
        </p>
      </div>
    </div>
  );
}

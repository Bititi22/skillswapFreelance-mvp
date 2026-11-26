import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeftRight, LogIn, LogOut, Menu, User, X } from 'lucide-react';
import { useApp } from '../lib/store';

const NAV_ITEMS = [
  { to: '/', label: 'Accueil' },
  { to: '/services', label: 'Catalogue' },
  { to: '/messages', label: 'Messagerie' },
  { to: '/dashboard', label: 'Dashboard' },
];

function linkClass(isActive: boolean) {
  return [
    'text-sm font-medium transition-colors duration-200',
    isActive ? 'text-white' : 'text-slate-400 hover:text-white',
  ].join(' ');
}

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useApp();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate('/');
  }

  const loginButton = (block = false) => (
    <Link
      to="/login"
      onClick={() => setOpen(false)}
      className={[
        'inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:from-indigo-400 hover:to-violet-500 hover:shadow-indigo-500/40',
        block ? 'justify-center py-2.5' : '',
      ].join(' ')}
    >
      <LogIn className="h-4 w-4" />
      Connexion
    </Link>
  );

  const userArea = (block = false) =>
    user && (
      <div className={block ? 'mt-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3' : 'flex items-center gap-3'}>
        <div className={block ? 'flex items-center gap-3' : 'flex items-center gap-3'}>
          <Link
            to="/dashboard"
            onClick={() => setOpen(false)}
            title="Voir mon profil"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/30 to-violet-600/30 text-xs font-bold text-indigo-300 ring-1 ring-indigo-500/30"
          >
            {initialsOf(user.name) || <User className="h-4 w-4" />}
          </Link>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{user.name}</p>
            <p className="truncate text-xs text-slate-500">Connecté</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          title="Déconnexion"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
        >
          <LogOut className="h-3.5 w-3.5" />
          Déconnexion
        </button>
      </div>
    );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600">
            <ArrowLeftRight className="h-4 w-4 text-white" />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            Skill<span className="text-indigo-400">Swap</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={() => linkClass(location.pathname === item.to)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          {user ? userArea() : loginButton()}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white md:hidden"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800/80 bg-slate-950/95 px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={[
                  'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  location.pathname === item.to
                    ? 'bg-slate-800/80 text-white'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-white',
                ].join(' ')}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-2">
            {user ? userArea(true) : loginButton(true)}
          </div>
        </div>
      )}
    </header>
  );
}

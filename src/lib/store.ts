import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Conversation, ServiceOffer, UserProfile } from '../types';
import { SEED_OFFERS } from './seed';

const OFFERS_KEY = 'skillswap:offers';
const USER_KEY = 'skillswap:user';
const CONVERSATIONS_KEY = 'skillswap:conversations';

function readJSON<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // stockage indisponible : on ignore
  }
}

function loadOffers(): ServiceOffer[] {
  const stored = readJSON<ServiceOffer[]>(OFFERS_KEY);
  if (!stored || !Array.isArray(stored) || stored.length === 0) {
    writeJSON(OFFERS_KEY, SEED_OFFERS);
    return SEED_OFFERS;
  }
  return stored;
}

/** Compte de démonstration, utilisé par la connexion rapide */
export const DEMO_USER: UserProfile = {
  id: 'demo-user',
  name: 'Claire Fontaine',
  email: 'claire@skillswap.fr',
  bio: "Développeuse front-end freelance depuis 6 ans. Je conçois des interfaces rapides et accessibles, et j'adore troquer des heures de code contre des compétences créatives.",
  role: 'Développeuse front-end freelance',
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Accessibilité'],
};

function loadUser(): UserProfile | null {
  return readJSON<UserProfile>(USER_KEY);
}

export function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

const now = () =>
  new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

const DEMO_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    withName: 'Sarah Lemoine',
    initials: 'SL',
    offerTitle: 'Identité visuelle complète',
    messages: [
      {
        id: 'm1',
        author: 'them',
        text: "Bonjour Claire ! Merci pour votre message. Je peux commencer votre identité visuelle la semaine prochaine, cela vous convient ?",
        time: '09:14',
      },
      {
        id: 'm2',
        author: 'me',
        text: "Bonjour Sarah, parfait ! J'aimerais un logo avec une version monochrome en plus des déclinaisons classiques.",
        time: '09:20',
      },
      {
        id: 'm3',
        author: 'them',
        text: 'Très bonne idée, je prévois cela dans la charte. Je vous envoie 3 propositions sous 5 jours.',
        time: '09:24',
      },
    ],
  },
  {
    id: 'conv-2',
    withName: 'Camille Dubreuil',
    initials: 'CD',
    offerTitle: 'Landing page de conversion',
    messages: [
      {
        id: 'm4',
        author: 'me',
        text: 'Bonjour Camille, je vous propose mes services de développement front-end en échange de votre landing page.',
        time: '17:41',
      },
      {
        id: 'm5',
        author: 'them',
        text: "Super, c'est exactement le troc que je cherchais ! On cadre ça en visio cette semaine ?",
        time: '18:02',
      },
    ],
  },
];

function loadConversations(): Conversation[] {
  const stored = readJSON<Conversation[]>(CONVERSATIONS_KEY);
  if (!stored || !Array.isArray(stored)) {
    writeJSON(CONVERSATIONS_KEY, DEMO_CONVERSATIONS);
    return DEMO_CONVERSATIONS;
  }
  return stored;
}

export function useAppState() {
  const [offers, setOffers] = useState<ServiceOffer[]>(() => loadOffers());
  const [user, setUser] = useState<UserProfile | null>(() => loadUser());
  const [conversations, setConversations] = useState<Conversation[]>(() => loadConversations());

  useEffect(() => writeJSON(OFFERS_KEY, offers), [offers]);
  useEffect(() => writeJSON(USER_KEY, user), [user]);
  useEffect(() => writeJSON(CONVERSATIONS_KEY, conversations), [conversations]);

  const getOfferById = useCallback(
    (id: string | undefined) => offers.find((o) => o.id === id),
    [offers],
  );

  const addOffer = useCallback(
    (data: Omit<ServiceOffer, 'id' | 'provider'>) => {
      const id = `own-${Date.now()}`;
      const offer: ServiceOffer = {
        ...data,
        id,
        provider: {
          name: user?.name ?? 'Anonyme',
          initials: initialsOf(user?.name ?? 'A'),
          role: user?.role ?? 'Freelance',
          rating: 5,
          reviews: 0,
        },
      };
      setOffers((prev) => [offer, ...prev]);
      return id;
    },
    [user],
  );

  const updateOffer = useCallback((id: string, data: Partial<ServiceOffer>) => {
    setOffers((prev) => prev.map((o) => (o.id === id ? { ...o, ...data } : o)));
  }, []);

  const deleteOffer = useCallback((id: string) => {
    setOffers((prev) => prev.filter((o) => o.id !== id));
  }, []);

  const login = useCallback((name: string, email: string, skills?: string[]) => {
    setUser((prev) => ({
      id: prev?.id ?? 'user-' + Date.now(),
      name,
      email,
      bio: prev?.bio ?? '',
      role: prev?.role ?? 'Freelance',
      skills: skills ?? prev?.skills ?? [],
    }));
  }, []);

  const loginDemo = useCallback(() => setUser(DEMO_USER), []);

  const updateProfile = useCallback((data: Partial<Omit<UserProfile, 'id'>>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : prev));
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const startConversation = useCallback(
    (withName: string, offerTitle: string, firstMessage: string): string => {
      const existing = conversations.find(
        (c) => c.withName === withName && c.offerTitle === offerTitle,
      );
      if (existing) {
        setConversations((prev) =>
          prev.map((c) =>
            c.id === existing.id
              ? {
                  ...c,
                  messages: [
                    ...c.messages,
                    { id: 'm-' + Date.now(), author: 'me', text: firstMessage, time: now() },
                  ],
                }
              : c,
          ),
        );
        return existing.id;
      }
      const id = 'conv-' + Date.now();
      setConversations((prev) => [
        {
          id,
          withName,
          initials: initialsOf(withName),
          offerTitle,
          messages: [{ id: 'm-' + Date.now(), author: 'me', text: firstMessage, time: now() }],
        },
        ...prev,
      ]);
      return id;
    },
    [conversations],
  );

  const sendMessage = useCallback((conversationId: string, text: string) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              messages: [
                ...c.messages,
                { id: 'm-' + Date.now(), author: 'me', text, time: now() },
              ],
            }
          : c,
      ),
    );
  }, []);

  return {
    offers,
    getOfferById,
    addOffer,
    updateOffer,
    deleteOffer,
    user,
    login,
    loginDemo,
    logout,
    updateProfile,
    conversations,
    startConversation,
    sendMessage,
  };
}

export type AppState = ReturnType<typeof useAppState>;

export const AppStateContext = createContext<AppState | null>(null);

export function useApp(): AppState {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('AppStateContext doit être utilisé dans App');
  }
  return ctx;
}

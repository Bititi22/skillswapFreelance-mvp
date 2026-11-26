export type Category = 'Dev' | 'Design' | 'Marketing' | 'Rédaction';
export type Mode = 'Troc' | 'Payant';

export interface ProviderInfo {
  name: string;
  initials: string;
  role: string;
  rating: number;
  reviews: number;
}

export interface ServiceOffer {
  id: string;
  title: string;
  description: string;
  category: Category;
  mode: Mode;
  /** Compétence souhaitée en échange (pour le mode Troc) */
  wantedSkill?: string;
  /** Prix indicatif en euros (pour le mode Payant) */
  price?: number;
  provider: ProviderInfo;
  tags: string[];
  /** Identifiant du compte propriétaire de l'offre */
  ownerId?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  bio: string;
  role: string;
  /** Compétences proposées, séparées par des virgules */
  skills: string[];
}

export interface Message {
  id: string;
  author: 'me' | 'them';
  text: string;
  /** Horodatage lisible, ex. "14:32" */
  time: string;
}

export interface Conversation {
  id: string;
  /** Nom du correspondant */
  withName: string;
  initials: string;
  /** Annonce à l'origine de la conversation */
  offerTitle: string;
  messages: Message[];
}

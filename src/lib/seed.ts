import type { ServiceOffer } from '../types';

export const SEED_OFFERS: ServiceOffer[] = [
  {
    id: '1',
    title: 'Site vitrine React sur-mesure',
    description:
      "Je développe un site vitrine moderne et responsive (3 à 5 pages) avec React et Tailwind CSS : design soigné, animations discrètes, optimisation des performances et mise en ligne incluse. Idéal pour lancer votre activité ou rafraîchir votre image.",
    category: 'Dev',
    mode: 'Troc',
    wantedSkill: 'Photographie professionnelle',
    provider: {
      name: 'Julien Mercier',
      initials: 'JM',
      role: 'Développeur front-end freelance',
      rating: 4.9,
      reviews: 47,
    },
    tags: ['React', 'Tailwind', 'Responsive', 'SEO technique'],
  },
  {
    id: '2',
    title: 'Identité visuelle complète',
    description:
      "Création d'une identité visuelle clé en main : logo (3 propositions), palette de couleurs, typographies, charte graphique PDF et déclinaisons pour les réseaux sociaux. Livraison en 10 jours avec deux séries de retours incluses.",
    category: 'Design',
    mode: 'Payant',
    price: 850,
    provider: {
      name: 'Sarah Lemoine',
      initials: 'SL',
      role: 'Directrice artistique',
      rating: 4.8,
      reviews: 92,
    },
    tags: ['Logo', 'Branding', 'Charte graphique'],
  },
  {
    id: '3',
    title: 'Landing page de conversion',
    description:
      "Conception et rédaction d'une landing page pensée pour convertir : étude de votre cible, structure de l'offre, copywriting orienté bénéfices et intégration prête à l'emploi. Je vous livre un prototype Figma commenté puis la page intégrée.",
    category: 'Marketing',
    mode: 'Troc',
    wantedSkill: 'Développement front-end',
    provider: {
      name: 'Camille Dubreuil',
      initials: 'CD',
      role: 'Growth marketer',
      rating: 5,
      reviews: 31,
    },
    tags: ['Copywriting', 'Figma', 'Conversion', 'CRO'],
  },
  {
    id: '4',
    title: "Rédaction d'articles SEO (lot de 4)",
    description:
      "Quatre articles de blog optimisés SEO (1 200 à 1 500 mots chacun) sur vos thématiques : recherche de mots-clés, plan détaillé validé ensemble, rédaction humaine sans IA et méta-descriptions fournies. Délai : 2 semaines.",
    category: 'Rédaction',
    mode: 'Payant',
    price: 480,
    provider: {
      name: 'Thomas Ferrand',
      initials: 'TF',
      role: 'Rédacteur web senior',
      rating: 4.7,
      reviews: 128,
    },
    tags: ['SEO', 'Blog', 'Copywriting', 'Recherche de mots-clés'],
  },
  {
    id: '5',
    title: 'Audit UX de votre application',
    description:
      "Un audit complet du parcours utilisateur de votre application web ou mobile : analyse heuristique, tests d'utilisabilité avec 5 participants, rapport priorisé avec recommandations concrètes et restitution en visioconférence.",
    category: 'Design',
    mode: 'Troc',
    wantedSkill: 'Montage vidéo',
    provider: {
      name: 'Amina Bensalem',
      initials: 'AB',
      role: 'UX designer',
      rating: 4.9,
      reviews: 56,
    },
    tags: ['UX', 'Audit', 'Tests utilisateurs', 'Figma'],
  },
  {
    id: '6',
    title: 'Fix de bugs front-end à la carte',
    description:
      "Vous avez des bugs d'affichage, des erreurs JavaScript ou un site lent ? Je corrige à la journée : investigation du code, corrections, tests sur navigateurs et résumé clair de ce qui a été fait. Aucun commit sans votre accord.",
    category: 'Dev',
    mode: 'Payant',
    price: 420,
    provider: {
      name: 'Julien Mercier',
      initials: 'JM',
      role: 'Développeur front-end freelance',
      rating: 4.9,
      reviews: 47,
    },
    tags: ['React', 'Debug', 'Performance', 'CSS'],
  },
];

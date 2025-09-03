// Données mockées pour le serveur FiveM
export interface ServerStat {
  id: number;
  title: string;
  value: number;
  icon: string;
  description: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface GameMode {
  id: number;
  title: string;
  image: string;
  description: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  avatar: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface ServerUpdate {
  id: number;
  title: string;
  date: string;
  description: string;
  category: string;
}

// Statistiques du serveur
export const serverStats: ServerStat[] = [
  {
    id: 1,
    title: "Joueurs Actifs",
    value: 1250,
    icon: "users",
    description: "Joueurs actifs ce mois-ci"
  },
  {
    id: 2,
    title: "Heures Jouées",
    value: 45000,
    icon: "clock",
    description: "Heures cumulées en jeu"
  },
  {
    id: 3,
    title: "Scripts Personnalisés",
    value: 86,
    icon: "code",
    description: "Fonctionnalités exclusives"
  },
  {
    id: 4,
    title: "Événements",
    value: 24,
    icon: "calendar",
    description: "Événements organisés par mois"
  }
];

// Fonctionnalités du serveur
export const serverFeatures: Feature[] = [
  {
    id: 1,
    title: "Scripts Optimisés",
    description: "Performances maximales avec nos scripts Lua et JavaScript optimisés pour une expérience de jeu fluide.",
    icon: "rocket"
  },
  {
    id: 2,
    title: "Inventaire Personnalisé",
    description: "Système d'inventaire avancé avec intégration CodeM et QS pour une gestion simplifiée de vos objets.",
    icon: "box"
  },
  {
    id: 3,
    title: "Menu Admin Complet",
    description: "Interface NUI moderne pour la gestion des joueurs, rapports, sanctions et logs Discord intégrés.",
    icon: "shield"
  },
  {
    id: 4,
    title: "Système de Gangs",
    description: "Créez votre propre gang avec territoires personnalisés et guerres dynamiques entre factions.",
    icon: "users"
  },
  {
    id: 5,
    title: "Économie Équilibrée",
    description: "Système économique réaliste avec emplois variés, marchés noirs et fluctuations des prix.",
    icon: "money"
  },
  {
    id: 6,
    title: "Logs Discord",
    description: "Suivi complet des activités du serveur avec notifications automatiques sur Discord.",
    icon: "bell"
  }
];

// Modes de jeu
export const gameModes: GameMode[] = [
  {
    id: 1,
    title: "Mode Roleplay",
    image: "https://images.unsplash.com/photo-1605152276897-4f618f831968?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "Immergez-vous dans un univers roleplay réaliste avec des règles strictes et une communauté impliquée."
  },
  {
    id: 2,
    title: "Jobs & Économie",
    image: "https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "Des dizaines d'emplois légaux et illégaux pour développer votre empire et prospérer dans la ville."
  },
  {
    id: 3,
    title: "Courses & Défis",
    image: "https://images.unsplash.com/photo-1547149600-a6eee6a9f8db?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "Participez à des courses urbaines, des défis de drift et des événements spéciaux organisés régulièrement."
  }
];

// Équipe du serveur
export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Thomas Durand",
    role: "Fondateur & Développeur",
    avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Julie Martin",
    role: "Admin & Community Manager",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Nicolas Bernard",
    role: "Développeur Lua & JS",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Sophie Klein",
    role: "Modératrice & Support",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  }
];

// Témoignages
export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Alexandre",
    role: "Joueur depuis 1 an",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    content: "J'ai joué sur de nombreux serveurs RP, mais celui-ci se démarque par sa qualité. Les scripts sont fluides et l'équipe d'administration est très réactive !",
    rating: 5
  },
  {
    id: 2,
    name: "Marie",
    role: "Streameuse FiveM",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    content: "Ce serveur m'a permis de développer mon contenu sur Twitch. L'ambiance est parfaite pour créer des histoires captivantes pour mes viewers.",
    rating: 5
  },
  {
    id: 3,
    name: "Lucas",
    role: "Chef de faction",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    content: "Le système de gangs est exceptionnel, avec une vraie profondeur. Notre faction a pu se développer et créer de vraies alliances stratégiques.",
    rating: 4
  }
];

// Mises à jour du serveur
export const serverUpdates: ServerUpdate[] = [
  {
    id: 1,
    title: "Nouveau système d'inventaire",
    date: "15 août 2025",
    description: "Implémentation complète de l'inventaire personnalisé avec interface drag & drop et intégration QS.",
    category: "Fonctionnalité"
  },
  {
    id: 2,
    title: "Optimisation des performances",
    date: "2 août 2025",
    description: "Réduction de 30% de l'utilisation CPU grâce à l'optimisation des scripts principaux.",
    category: "Optimisation"
  },
  {
    id: 3,
    title: "Nouveau quartier nord",
    date: "28 juillet 2025",
    description: "Ajout d'une nouvelle zone avec propriétés achetables et opportunités de business.",
    category: "Contenu"
  }
];

export const performanceData = [
  { nom: "Jan", FPS: 58, Latence: 15, CPU: 42 },
  { nom: "Fév", FPS: 59, Latence: 14, CPU: 43 },
  { nom: "Mar", FPS: 65, Latence: 12, CPU: 40 },
  { nom: "Avr", FPS: 62, Latence: 13, CPU: 38 },
  { nom: "Mai", FPS: 60, Latence: 14, CPU: 35 },
  { nom: "Juin", FPS: 68, Latence: 11, CPU: 32 },
  { nom: "Juil", FPS: 71, Latence: 9, CPU: 28 },
  { nom: "Août", FPS: 74, Latence: 8, CPU: 25 },
  { nom: "Sept", FPS: 75, Latence: 7, CPU: 22 },
];

export const playerActivity = [
  { mois: "Jan", joueurs: 780 },
  { mois: "Fév", joueurs: 850 },
  { mois: "Mar", joueurs: 920 },
  { mois: "Avr", joueurs: 1050 },
  { mois: "Mai", joueurs: 980 },
  { mois: "Juin", joueurs: 1100 },
  { mois: "Juil", joueurs: 1180 },
  { mois: "Août", joueurs: 1250 },
  { mois: "Sept", joueurs: 1300 },
];

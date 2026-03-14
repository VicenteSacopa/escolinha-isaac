export interface Player {
  id: string;
  name: string;
  fullName: string;
  age: number;
  position: 'Guarda-redes' | 'Defesa' | 'Médio' | 'Avançado';
  height: string;
  weight: string;
  dominantFoot: 'Direito' | 'Esquerdo' | 'Ambidestro';
  number: number;
  photo: string;
  stats: {
    matches: number;
    goals: number;
    assists: number;
    minutes: number;
  };
  highlightsUrl?: string;
}

export interface Match {
  id: string;
  date: string;
  time: string;
  opponent: string;
  opponentLogo: string;
  venue: string;
  competition: string;
  status: 'upcoming' | 'finished';
  score?: {
    home: number;
    away: number;
  };
  isHome: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: 'Resultado' | 'Convocatória' | 'Torneio' | 'Destaque';
  image: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  tier: 'Gold' | 'Silver' | 'Bronze';
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'Treinos' | 'Jogos' | 'Torneios' | 'Eventos';
}

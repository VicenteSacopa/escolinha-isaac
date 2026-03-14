import { Player, Match, NewsItem, Sponsor, GalleryItem } from './types';

export const PLAYERS: Player[] = [
  {
    id: '1',
    name: 'Isaac Jr.',
    fullName: 'Isaac Manuel Francisco',
    age: 17,
    position: 'Avançado',
    height: '1.82m',
    weight: '75kg',
    dominantFoot: 'Direito',
    number: 9,
    photo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800&auto=format&fit=crop',
    stats: { matches: 12, goals: 15, assists: 4, minutes: 980 }
  },
  {
    id: '2',
    name: 'Zito',
    fullName: 'Zito Luvumbo Neto',
    age: 16,
    position: 'Médio',
    height: '1.75m',
    weight: '68kg',
    dominantFoot: 'Esquerdo',
    number: 10,
    photo: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=800&auto=format&fit=crop',
    stats: { matches: 14, goals: 6, assists: 12, minutes: 1120 }
  },
  {
    id: '3',
    name: 'Kikas',
    fullName: 'Francisco Kikas',
    age: 18,
    position: 'Defesa',
    height: '1.88m',
    weight: '82kg',
    dominantFoot: 'Direito',
    number: 4,
    photo: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=800&auto=format&fit=crop',
    stats: { matches: 15, goals: 2, assists: 1, minutes: 1350 }
  },
  {
    id: '4',
    name: 'Mário',
    fullName: 'Mário João Bento',
    age: 15,
    position: 'Guarda-redes',
    height: '1.90m',
    weight: '80kg',
    dominantFoot: 'Direito',
    number: 1,
    photo: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=800&auto=format&fit=crop',
    stats: { matches: 10, goals: 0, assists: 0, minutes: 900 }
  }
];

export const MATCHES: Match[] = [
  {
    id: '1',
    date: '2024-03-20',
    time: '15:00',
    opponent: 'Academia de Futebol de Angola (AFA)',
    opponentLogo: 'https://upload.wikimedia.org/wikipedia/pt/thumb/d/d6/Logo_AFA_Angola.png/200px-Logo_AFA_Angola.png',
    venue: 'Estádio Nacional de Ombaka',
    competition: 'Campeonato Nacional Sub-17',
    status: 'upcoming',
    isHome: true
  },
  {
    id: '2',
    date: '2024-03-10',
    time: '10:00',
    opponent: 'Petro de Luanda Sub-17',
    opponentLogo: 'https://upload.wikimedia.org/wikipedia/pt/thumb/d/d4/Petro_Atl%C3%A9tico_de_Luanda.png/200px-Petro_Atl%C3%A9tico_de_Luanda.png',
    venue: 'Campo do Catetão',
    competition: 'Torneio Amigável',
    status: 'finished',
    score: { home: 2, away: 1 },
    isHome: false
  }
];

export const NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Vitória Histórica sobre o Petro de Luanda',
    excerpt: 'A nossa equipa Sub-17 venceu o Petro de Luanda por 2-1 num jogo emocionante...',
    content: 'A Escolinha Isaac do Cunene demonstrou hoje porque é uma das referências na formação em Angola...',
    date: '2024-03-11',
    category: 'Resultado',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Isaac Jr. Convocado para a Seleção Nacional Sub-17',
    excerpt: 'O nosso avançado Isaac Jr. foi chamado para os trabalhos da seleção nacional...',
    content: 'É com enorme orgulho que anunciamos a convocatória do nosso atleta Isaac Jr...',
    date: '2024-03-05',
    category: 'Convocatória',
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop'
  }
];

export const SPONSORS: Sponsor[] = [
  { id: '1', name: 'Unitel', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Unitel_logo.svg/1200px-Unitel_logo.svg.png', tier: 'Gold' },
  { id: '2', name: 'Banco BIC', logo: 'https://upload.wikimedia.org/wikipedia/pt/thumb/1/1e/Banco_BIC.png/250px-Banco_BIC.png', tier: 'Gold' },
  { id: '3', name: 'Sonangol', logo: 'https://upload.wikimedia.org/wikipedia/pt/thumb/8/8e/Logo_Sonangol.png/200px-Logo_Sonangol.png', tier: 'Silver' }
];

export const GALLERY: GalleryItem[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=800&auto=format&fit=crop', title: 'Treino Matinal', category: 'Treinos' },
  { id: '2', url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop', title: 'Final do Torneio', category: 'Torneios' },
  { id: '3', url: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop', title: 'Jogo Amigável', category: 'Jogos' },
  { id: '4', url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800&auto=format&fit=crop', title: 'Evento Social', category: 'Eventos' }
];

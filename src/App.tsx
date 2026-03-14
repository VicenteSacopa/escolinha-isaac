/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Users, 
  Calendar, 
  Image as ImageIcon, 
  Newspaper, 
  Handshake, 
  Mail, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Twitter, 
  ChevronRight, 
  Menu, 
  X,
  ArrowRight,
  Play,
  Download,
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PLAYERS, MATCHES, NEWS, SPONSORS, GALLERY } from './constants';
import { Player, Match, NewsItem, Sponsor, GalleryItem } from './types';

type Page = 'home' | 'about' | 'players' | 'matches' | 'gallery' | 'news' | 'sponsors' | 'contact';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const navigate = (page: Page) => {
    setActivePage(page);
    setIsMenuOpen(false);
    scrollToTop();
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 py-3 shadow-xl' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('home')}>
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center border-2 border-white shadow-lg overflow-hidden">
               {/* Logo Placeholder - In a real app, use the actual logo image */}
               <Trophy className="text-white w-7 h-7" />
            </div>
            <div className="hidden md:block">
              <h1 className="text-white text-xl leading-none">Isaac do Cunene</h1>
              <p className="text-primary text-[10px] tracking-[0.2em] font-bold">Escolinha de Futebol</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <button onClick={() => navigate('home')} className={`nav-link ${activePage === 'home' ? 'text-primary' : 'text-white'}`}>Início</button>
            <button onClick={() => navigate('about')} className={`nav-link ${activePage === 'about' ? 'text-primary' : 'text-white'}`}>A Academia</button>
            <button onClick={() => navigate('players')} className={`nav-link ${activePage === 'players' ? 'text-primary' : 'text-white'}`}>Jogadores</button>
            <button onClick={() => navigate('matches')} className={`nav-link ${activePage === 'matches' ? 'text-primary' : 'text-white'}`}>Jogos</button>
            <button onClick={() => navigate('gallery')} className={`nav-link ${activePage === 'gallery' ? 'text-primary' : 'text-white'}`}>Galeria</button>
            <button onClick={() => navigate('news')} className={`nav-link ${activePage === 'news' ? 'text-primary' : 'text-white'}`}>Notícias</button>
            <button onClick={() => navigate('sponsors')} className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest transition-all">Patrocinar</button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-8 p-4"
          >
            <button onClick={() => navigate('home')} className="text-2xl font-bold text-white uppercase">Início</button>
            <button onClick={() => navigate('about')} className="text-2xl font-bold text-white uppercase">A Academia</button>
            <button onClick={() => navigate('players')} className="text-2xl font-bold text-white uppercase">Jogadores</button>
            <button onClick={() => navigate('matches')} className="text-2xl font-bold text-white uppercase">Jogos</button>
            <button onClick={() => navigate('gallery')} className="text-2xl font-bold text-white uppercase">Galeria</button>
            <button onClick={() => navigate('news')} className="text-2xl font-bold text-white uppercase">Notícias</button>
            <button onClick={() => navigate('contact')} className="text-2xl font-bold text-white uppercase">Contacto</button>
            <button onClick={() => navigate('sponsors')} className="bg-primary text-white px-8 py-4 rounded-full font-bold uppercase mt-4">Tornar-se Patrocinador</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow pt-0">
        {activePage === 'home' && <HomePage navigate={navigate} />}
        {activePage === 'about' && <AboutPage />}
        {activePage === 'players' && <PlayersPage />}
        {activePage === 'matches' && <MatchesPage />}
        {activePage === 'gallery' && <GalleryPage />}
        {activePage === 'news' && <NewsPage />}
        {activePage === 'sponsors' && <SponsorsPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      {/* Footer */}
      <footer className="bg-black text-white pt-20 pb-10 border-t-4 border-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Trophy className="text-primary w-10 h-10" />
                <h2 className="text-2xl">Isaac do Cunene</h2>
              </div>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                A maior referência na formação de jovens talentos do futebol em Angola. Localizada no Cunene, a nossa missão é transformar sonhos em realidade profissional.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-neutral-900 rounded-full flex items-center justify-center hover:bg-primary transition-colors"><Facebook size={20} /></a>
                <a href="#" className="w-10 h-10 bg-neutral-900 rounded-full flex items-center justify-center hover:bg-primary transition-colors"><Instagram size={20} /></a>
                <a href="#" className="w-10 h-10 bg-neutral-900 rounded-full flex items-center justify-center hover:bg-primary transition-colors"><Twitter size={20} /></a>
              </div>
            </div>

            <div>
              <h3 className="text-lg mb-6 border-l-4 border-primary pl-4">Links Rápidos</h3>
              <ul className="space-y-3 text-neutral-400 text-sm">
                <li><button onClick={() => navigate('about')} className="hover:text-primary transition-colors">A Academia</button></li>
                <li><button onClick={() => navigate('players')} className="hover:text-primary transition-colors">Plantel Sub-17</button></li>
                <li><button onClick={() => navigate('matches')} className="hover:text-primary transition-colors">Calendário de Jogos</button></li>
                <li><button onClick={() => navigate('news')} className="hover:text-primary transition-colors">Últimas Notícias</button></li>
                <li><button onClick={() => navigate('sponsors')} className="hover:text-primary transition-colors">Área de Patrocinadores</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg mb-6 border-l-4 border-primary pl-4">Contacto</h3>
              <ul className="space-y-4 text-neutral-400 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="text-primary shrink-0" size={18} />
                  <span>Ondjiva, Província do Cunene, Angola</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-primary shrink-0" size={18} />
                  <span>+244 9XX XXX XXX</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="text-primary shrink-0" size={18} />
                  <span>info@isaacdocunene.ao</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg mb-6 border-l-4 border-primary pl-4">Newsletter</h3>
              <p className="text-neutral-400 text-sm mb-4">Receba as últimas notícias e resultados no seu email.</p>
              <form className="flex gap-2">
                <input type="email" placeholder="Seu email" className="bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-primary" />
                <button className="bg-primary p-2 rounded-lg hover:bg-primary-dark transition-colors"><ArrowRight size={20} /></button>
              </form>
            </div>
          </div>

          <div className="border-t border-neutral-900 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-500 text-xs uppercase tracking-widest">
              © 2024 Escolinha Isaac do Cunene. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-neutral-500 text-xs uppercase tracking-widest">
              <a href="#" className="hover:text-white">Privacidade</a>
              <a href="#" className="hover:text-white">Termos</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- PAGE COMPONENTS ---

function HomePage({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2000&auto=format&fit=crop" 
            alt="Football Training" 
            className="w-full h-full object-cover opacity-50 scale-105 animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-r from-black via-black/40 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block bg-primary text-white px-4 py-1 rounded-sm text-xs font-bold uppercase tracking-[0.3em] mb-6">
              Academia de Elite • Angola
            </span>
            <h1 className="text-6xl md:text-8xl text-white mb-6 leading-none">
              Escolinha Isaac <br /><span className="text-primary">do Cunene</span>
            </h1>
            <p className="text-xl text-neutral-300 mb-10 leading-relaxed max-w-xl">
              Formando os talentos do futebol angolano com padrões internacionais de excelência e disciplina.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => navigate('players')} className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest flex items-center gap-2 transition-all">
                Ver Jogadores <Users size={20} />
              </button>
              <button onClick={() => navigate('matches')} className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest flex items-center gap-2 transition-all border border-white/20">
                Jogos e Resultados <Calendar size={20} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats/Info */}
        <div className="absolute bottom-0 left-0 w-full bg-black/60 backdrop-blur-xl border-t border-white/10 py-8 hidden lg:block">
          <div className="container mx-auto px-4 grid grid-cols-4 gap-8">
            <div className="flex items-center gap-4">
              <div className="text-primary text-4xl font-display font-bold">150+</div>
              <div className="text-white text-xs uppercase tracking-widest leading-tight">Atletas em<br />Formação</div>
            </div>
            <div className="flex items-center gap-4 border-l border-white/10 pl-8">
              <div className="text-primary text-4xl font-display font-bold">12</div>
              <div className="text-white text-xs uppercase tracking-widest leading-tight">Treinadores<br />Certificados</div>
            </div>
            <div className="flex items-center gap-4 border-l border-white/10 pl-8">
              <div className="text-primary text-4xl font-display font-bold">08</div>
              <div className="text-white text-xs uppercase tracking-widest leading-tight">Títulos<br />Regionais</div>
            </div>
            <div className="flex items-center gap-4 border-l border-white/10 pl-8">
              <div className="text-primary text-4xl font-display font-bold">03</div>
              <div className="text-white text-xs uppercase tracking-widest leading-tight">Parcerias<br />Internacionais</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Player & Next Match */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Player of the Week */}
            <div className="relative group">
              <div className="mb-8 flex justify-between items-end">
                <h2 className="text-3xl">Jogador da Semana</h2>
                <button onClick={() => navigate('players')} className="text-primary font-bold text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
                  Ver Todos <ArrowRight size={16} />
                </button>
              </div>
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={PLAYERS[0].photo} 
                  alt={PLAYERS[0].name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-10 w-full">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-primary text-white text-4xl font-display font-black px-4 py-2">09</span>
                    <div>
                      <h3 className="text-4xl text-white leading-none">{PLAYERS[0].name}</h3>
                      <p className="text-primary font-bold uppercase tracking-widest text-sm">{PLAYERS[0].position}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 border-t border-white/20 pt-6">
                    <div>
                      <p className="text-white/50 text-[10px] uppercase tracking-widest mb-1">Golos</p>
                      <p className="text-white text-2xl font-bold">{PLAYERS[0].stats.goals}</p>
                    </div>
                    <div>
                      <p className="text-white/50 text-[10px] uppercase tracking-widest mb-1">Assistências</p>
                      <p className="text-white text-2xl font-bold">{PLAYERS[0].stats.assists}</p>
                    </div>
                    <div>
                      <p className="text-white/50 text-[10px] uppercase tracking-widest mb-1">Jogos</p>
                      <p className="text-white text-2xl font-bold">{PLAYERS[0].stats.matches}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Match & Results */}
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="text-3xl mb-8">Próximo Jogo</h2>
                <div className="bg-neutral-50 border border-neutral-100 rounded-2xl p-8 shadow-sm">
                  <div className="text-center mb-6">
                    <span className="bg-neutral-200 text-neutral-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      {MATCHES[0].competition}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 mb-8">
                    <div className="flex flex-col items-center gap-3 flex-1">
                      <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center border shadow-sm p-4">
                        <Trophy className="text-primary w-10 h-10" />
                      </div>
                      <span className="text-xs font-bold uppercase text-center">Isaac do Cunene</span>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-display font-bold mb-1">VS</div>
                      <div className="text-neutral-400 text-[10px] uppercase font-bold">{MATCHES[0].time}</div>
                    </div>
                    <div className="flex flex-col items-center gap-3 flex-1">
                      <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center border shadow-sm p-4 overflow-hidden">
                        <img src={MATCHES[0].opponentLogo} alt={MATCHES[0].opponent} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                      </div>
                      <span className="text-xs font-bold uppercase text-center truncate w-full">{MATCHES[0].opponent}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-6 text-neutral-500 text-xs font-bold uppercase tracking-widest border-t border-neutral-200 pt-6">
                    <div className="flex items-center gap-2"><Calendar size={14} className="text-primary" /> {MATCHES[0].date}</div>
                    <div className="flex items-center gap-2"><MapPin size={14} className="text-primary" /> {MATCHES[0].venue}</div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl mb-8">Último Resultado</h2>
                <div className="bg-black rounded-2xl p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-3xl" />
                  <div className="flex items-center justify-between gap-4 relative z-10">
                    <div className="flex-1 text-center">
                      <p className="text-[10px] text-neutral-500 uppercase font-bold mb-2">Fora</p>
                      <p className="text-sm font-bold uppercase">Isaac do Cunene</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-5xl font-display font-black text-primary">{MATCHES[1].score?.home}</span>
                      <span className="text-2xl text-neutral-700">-</span>
                      <span className="text-5xl font-display font-black">{MATCHES[1].score?.away}</span>
                    </div>
                    <div className="flex-1 text-center">
                      <p className="text-[10px] text-neutral-500 uppercase font-bold mb-2">Casa</p>
                      <p className="text-sm font-bold uppercase truncate">{MATCHES[1].opponent}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="py-20 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">Parceiros de Sucesso</span>
            <h2 className="text-4xl">Nossos Patrocinadores</h2>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-16 opacity-60 hover:opacity-100 transition-opacity">
            {SPONSORS.map(sponsor => (
              <img key={sponsor.id} src={sponsor.logo} alt={sponsor.name} className="h-12 md:h-16 grayscale hover:grayscale-0 transition-all cursor-pointer" referrerPolicy="no-referrer" />
            ))}
          </div>
          <div className="mt-16 text-center">
            <button onClick={() => navigate('sponsors')} className="text-secondary font-bold text-sm uppercase tracking-widest border-b-2 border-primary pb-1 hover:text-primary transition-all">
              Seja um Patrocinador
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="animate-in slide-in-from-bottom-10 duration-700">
      <PageHeader title="A Academia" subtitle="História, Missão e Valores" />
      
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <span className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Nossa História</span>
              <h2 className="text-4xl mb-8">Tradição e Paixão no Coração do Cunene</h2>
              <div className="space-y-6 text-neutral-600 leading-relaxed">
                <p>
                  Fundada em 2020, a Escolinha Isaac do Cunene nasceu do sonho de proporcionar aos jovens da nossa província as mesmas oportunidades de desenvolvimento que existem nos grandes centros urbanos e academias internacionais.
                </p>
                <p>
                  O que começou como um pequeno grupo de treinos no campo local, rapidamente se transformou numa estrutura profissional que hoje acolhe mais de 150 atletas em diversos escalões, desde os Sub-11 até aos Sub-20.
                </p>
                <p>
                  Acreditamos que o futebol é mais do que um jogo; é uma ferramenta de transformação social, disciplina e educação. Por isso, exigimos dos nossos atletas o mesmo empenho nos estudos que demonstram em campo.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=1000&auto=format&fit=crop" alt="History" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-primary p-10 rounded-2xl shadow-xl hidden md:block">
                <div className="text-white text-5xl font-display font-black mb-2">04+</div>
                <div className="text-white/80 text-xs uppercase tracking-widest font-bold">Anos de<br />Excelência</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            <div className="bg-neutral-50 p-10 rounded-2xl border border-neutral-100">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-8">
                <Trophy className="text-primary" size={32} />
              </div>
              <h3 className="text-2xl mb-4">Missão</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                Identificar e desenvolver jovens talentos, proporcionando formação técnica, tática e humana de excelência para o mercado profissional.
              </p>
            </div>
            <div className="bg-black p-10 rounded-2xl text-white">
              <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center mb-8">
                <Users className="text-primary" size={32} />
              </div>
              <h3 className="text-2xl mb-4">Visão</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Ser reconhecida como a melhor academia de futebol de Angola e uma referência no continente africano pela qualidade dos seus atletas.
              </p>
            </div>
            <div className="bg-neutral-50 p-10 rounded-2xl border border-neutral-100">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-8">
                <Handshake className="text-primary" size={32} />
              </div>
              <h3 className="text-2xl mb-4">Valores</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                Disciplina, Respeito, Trabalho de Equipa, Excelência e Compromisso com a Educação e a Comunidade.
              </p>
            </div>
          </div>

          {/* Technical Team */}
          <div>
            <div className="text-center mb-16">
              <span className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Liderança</span>
              <h2 className="text-4xl">Equipa Técnica</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: 'Isaac Francisco', role: 'Diretor Geral', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop' },
                { name: 'António Bento', role: 'Treinador Principal Sub-17', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop' },
                { name: 'Manuel João', role: 'Treinador de Guarda-redes', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop' },
                { name: 'Carlos Neto', role: 'Preparador Físico', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' }
              ].map((member, i) => (
                <div key={i} className="group">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 shadow-lg">
                    <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                  </div>
                  <h4 className="text-xl mb-1">{member.name}</h4>
                  <p className="text-primary text-xs font-bold uppercase tracking-widest">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PlayersPage() {
  return (
    <div className="animate-in slide-in-from-bottom-10 duration-700">
      <PageHeader title="Nossos Atletas" subtitle="Talento e Futuro do Futebol Angolano" />
      
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            {['Todos', 'Guarda-redes', 'Defesas', 'Médios', 'Avançados'].map(cat => (
              <button key={cat} className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-all ${cat === 'Todos' ? 'bg-primary border-primary text-white' : 'bg-white border-neutral-200 text-neutral-500 hover:border-primary hover:text-primary'}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PLAYERS.map(player => (
              <div key={player.id} className="scouting-card group rounded-2xl bg-black h-[500px]">
                <img 
                  src={player.photo} 
                  alt={player.name} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 z-20">
                  <span className="bg-primary text-white text-3xl font-display font-black px-3 py-1">
                    {player.number < 10 ? `0${player.number}` : player.number}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                  <p className="text-primary font-bold text-[10px] uppercase tracking-[0.3em] mb-2">{player.position}</p>
                  <h3 className="text-3xl text-white mb-4 leading-none">{player.name}</h3>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-white/40 text-[9px] uppercase tracking-widest">Idade</p>
                      <p className="text-white text-sm font-bold">{player.age} Anos</p>
                    </div>
                    <div>
                      <p className="text-white/40 text-[9px] uppercase tracking-widest">Pé Dominante</p>
                      <p className="text-white text-sm font-bold">{player.dominantFoot}</p>
                    </div>
                    <div>
                      <p className="text-white/40 text-[9px] uppercase tracking-widest">Altura</p>
                      <p className="text-white text-sm font-bold">{player.height}</p>
                    </div>
                    <div>
                      <p className="text-white/40 text-[9px] uppercase tracking-widest">Golos</p>
                      <p className="text-white text-sm font-bold">{player.stats.goals}</p>
                    </div>
                  </div>
                  
                  <button className="w-full bg-white/10 hover:bg-primary text-white py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all border border-white/10 flex items-center justify-center gap-2">
                    Perfil Completo <Play size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function MatchesPage() {
  return (
    <div className="animate-in slide-in-from-bottom-10 duration-700">
      <PageHeader title="Jogos e Resultados" subtitle="Calendário e Desempenho da Época" />
      
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl mb-12 border-l-8 border-primary pl-6">Próximos Jogos</h2>
            <div className="space-y-6 mb-24">
              {MATCHES.filter(m => m.status === 'upcoming').map(match => (
                <div key={match.id} className="bg-neutral-50 border border-neutral-100 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8">
                  <div className="flex flex-col items-center md:items-start">
                    <span className="text-primary font-bold text-xs uppercase tracking-widest mb-1">{match.date}</span>
                    <span className="text-neutral-400 text-[10px] font-bold uppercase">{match.time}</span>
                  </div>
                  <div className="flex-grow flex items-center justify-center gap-8">
                    <div className="flex flex-col items-center gap-2 flex-1 text-right">
                      <span className="text-sm font-bold uppercase">Isaac do Cunene</span>
                    </div>
                    <div className="text-2xl font-display font-bold text-neutral-300">VS</div>
                    <div className="flex flex-col items-center gap-2 flex-1 text-left">
                      <span className="text-sm font-bold uppercase">{match.opponent}</span>
                    </div>
                  </div>
                  <div className="text-center md:text-right">
                    <p className="text-[10px] font-bold uppercase text-neutral-500 mb-1">{match.competition}</p>
                    <p className="text-[10px] text-neutral-400">{match.venue}</p>
                  </div>
                  <button className="bg-secondary text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-primary transition-all">Bilhetes</button>
                </div>
              ))}
            </div>

            <h2 className="text-3xl mb-12 border-l-8 border-primary pl-6">Últimos Resultados</h2>
            <div className="space-y-6">
              {MATCHES.filter(m => m.status === 'finished').map(match => (
                <div key={match.id} className="bg-black text-white rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8">
                  <div className="flex flex-col items-center md:items-start">
                    <span className="text-neutral-500 font-bold text-xs uppercase tracking-widest mb-1">{match.date}</span>
                    <span className="text-primary text-[10px] font-bold uppercase">Finalizado</span>
                  </div>
                  <div className="flex-grow flex items-center justify-center gap-8">
                    <div className="flex-1 text-right">
                      <span className="text-sm font-bold uppercase">Isaac do Cunene</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-4xl font-display font-black text-primary">{match.score?.home}</span>
                      <span className="text-xl text-neutral-800">-</span>
                      <span className="text-4xl font-display font-black">{match.score?.away}</span>
                    </div>
                    <div className="flex-1 text-left">
                      <span className="text-sm font-bold uppercase">{match.opponent}</span>
                    </div>
                  </div>
                  <div className="text-center md:text-right">
                    <p className="text-[10px] font-bold uppercase text-neutral-500 mb-1">{match.competition}</p>
                    <button className="text-primary text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 mt-2">Resumo <Play size={10} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function GalleryPage() {
  return (
    <div className="animate-in slide-in-from-bottom-10 duration-700">
      <PageHeader title="Galeria de Fotos" subtitle="Momentos Inesquecíveis da Nossa Academia" />
      
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            {['Todos', 'Treinos', 'Jogos', 'Torneios', 'Eventos'].map(cat => (
              <button key={cat} className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-all ${cat === 'Todos' ? 'bg-primary border-primary text-white' : 'bg-white border-neutral-200 text-neutral-500 hover:border-primary hover:text-primary'}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY.map(item => (
              <div key={item.id} className="group relative aspect-video rounded-2xl overflow-hidden shadow-lg cursor-pointer">
                <img src={item.url} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest mb-3">{item.category}</span>
                  <h3 className="text-white text-xl mb-2">{item.title}</h3>
                  <ImageIcon className="text-white/50" size={24} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function NewsPage() {
  return (
    <div className="animate-in slide-in-from-bottom-10 duration-700">
      <PageHeader title="Notícias" subtitle="Acompanhe o Dia-a-Dia do Clube" />
      
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {NEWS.map(item => (
              <div key={item.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-neutral-100">
                <div className="aspect-video overflow-hidden relative">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <span className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-sm text-[9px] font-bold uppercase tracking-widest">
                    {item.category}
                  </span>
                </div>
                <div className="p-8">
                  <p className="text-neutral-400 text-[10px] font-bold uppercase tracking-widest mb-3">{item.date}</p>
                  <h3 className="text-xl mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-neutral-600 text-sm mb-6 line-clamp-2">{item.excerpt}</p>
                  <button className="text-secondary font-bold text-xs uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                    Ler Mais <ArrowRight size={14} className="text-primary" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function SponsorsPage() {
  return (
    <div className="animate-in slide-in-from-bottom-10 duration-700">
      <PageHeader title="Patrocinadores" subtitle="Parceiros que Impulsionam o Futuro" />
      
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-24">
            <h2 className="text-4xl mb-8">Porquê Patrocinar a Escolinha Isaac?</h2>
            <p className="text-neutral-600 leading-relaxed mb-10">
              Ao associar a sua marca à Escolinha Isaac do Cunene, está a investir no futuro de centenas de jovens e a apoiar o desenvolvimento do desporto em Angola. Oferecemos visibilidade nacional e internacional através das nossas plataformas e competições.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6">
                <div className="text-primary text-3xl font-bold mb-2">Visibilidade</div>
                <p className="text-xs text-neutral-500 uppercase tracking-widest">Marca presente em todos os equipamentos e eventos.</p>
              </div>
              <div className="p-6 border-x border-neutral-100">
                <div className="text-primary text-3xl font-bold mb-2">Impacto Social</div>
                <p className="text-xs text-neutral-500 uppercase tracking-widest">Apoio direto à educação e formação de jovens.</p>
              </div>
              <div className="p-6">
                <div className="text-primary text-3xl font-bold mb-2">Networking</div>
                <p className="text-xs text-neutral-500 uppercase tracking-widest">Acesso a uma rede exclusiva de parceiros e clubes.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="bg-neutral-50 p-12 rounded-3xl border border-neutral-100">
              <h3 className="text-2xl mb-8">Interessado em Patrocinar?</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-2">Nome da Empresa</label>
                    <input type="text" className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-2">Email Corporativo</label>
                    <input type="email" className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-2">Nível de Interesse</label>
                  <select className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary">
                    <option>Patrocínio Gold</option>
                    <option>Patrocínio Silver</option>
                    <option>Patrocínio Bronze</option>
                    <option>Parceria Técnica</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-2">Mensagem</label>
                  <textarea rows={4} className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"></textarea>
                </div>
                <button className="w-full bg-primary text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-primary-dark transition-all">Enviar Proposta</button>
              </form>
            </div>

            <div>
              <h3 className="text-2xl mb-12">Nossos Parceiros Atuais</h3>
              <div className="grid grid-cols-2 gap-8">
                {SPONSORS.map(sponsor => (
                  <div key={sponsor.id} className="bg-white p-8 rounded-2xl border border-neutral-100 flex flex-col items-center justify-center gap-4 shadow-sm hover:shadow-md transition-all">
                    <img src={sponsor.logo} alt={sponsor.name} className="h-16 object-contain" referrerPolicy="no-referrer" />
                    <span className={`text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${sponsor.tier === 'Gold' ? 'bg-amber-100 text-amber-700' : 'bg-neutral-100 text-neutral-600'}`}>
                      Nível {sponsor.tier}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="animate-in slide-in-from-bottom-10 duration-700">
      <PageHeader title="Contacto" subtitle="Fale Connosco e Faça Parte da Nossa Família" />
      
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
            <div className="bg-neutral-50 p-10 rounded-3xl text-center border border-neutral-100">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <MessageCircle className="text-primary" size={32} />
              </div>
              <h3 className="text-xl mb-2">WhatsApp</h3>
              <p className="text-neutral-500 text-sm mb-6">Resposta imediata para inscrições e dúvidas.</p>
              <a href="#" className="text-primary font-bold text-lg">+244 9XX XXX XXX</a>
            </div>
            <div className="bg-black p-10 rounded-3xl text-center text-white">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Mail className="text-primary" size={32} />
              </div>
              <h3 className="text-xl mb-2">Email</h3>
              <p className="text-neutral-400 text-sm mb-6">Para parcerias, imprensa e assuntos formais.</p>
              <a href="#" className="text-primary font-bold text-lg">info@isaacdocunene.ao</a>
            </div>
            <div className="bg-neutral-50 p-10 rounded-3xl text-center border border-neutral-100">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <MapPin className="text-primary" size={32} />
              </div>
              <h3 className="text-xl mb-2">Localização</h3>
              <p className="text-neutral-500 text-sm mb-6">Visite as nossas instalações no Cunene.</p>
              <span className="text-secondary font-bold text-lg">Ondjiva, Angola</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl mb-8">Envie uma Mensagem</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" placeholder="Seu Nome" className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-primary" />
                  <input type="email" placeholder="Seu Email" className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-primary" />
                </div>
                <input type="text" placeholder="Assunto" className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-primary" />
                <textarea rows={6} placeholder="Sua Mensagem" className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-primary"></textarea>
                <button className="bg-primary text-white px-10 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">Enviar Mensagem</button>
              </form>
            </div>
            <div className="h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-neutral-100">
              {/* Google Maps Placeholder */}
              <div className="w-full h-full bg-neutral-200 flex flex-col items-center justify-center gap-4">
                <MapPin size={48} className="text-primary animate-bounce" />
                <p className="text-neutral-500 font-bold uppercase tracking-widest text-xs">Ondjiva, Cunene, Angola</p>
                <div className="text-[10px] text-neutral-400 max-w-xs text-center px-4">
                  (Mapa interativo carregaria aqui em ambiente de produção com API Key configurada)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// --- SHARED COMPONENTS ---

function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="relative pt-40 pb-24 bg-black overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/40 via-transparent to-transparent" />
        <div className="grid grid-cols-12 h-full opacity-10">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="border-r border-white/20 h-full" />
          ))}
        </div>
      </div>
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-primary font-bold text-xs uppercase tracking-[0.4em] mb-4 block">{subtitle}</span>
          <h1 className="text-5xl md:text-7xl text-white leading-none">{title}</h1>
        </motion.div>
      </div>
    </section>
  );
}

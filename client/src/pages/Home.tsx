import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { moviesData } from '@/lib/moviesData';
import { useTournamentSystem } from '@/hooks/useTournamentSystem';
import { Button } from '@/components/ui/button';
import BattleArena from '@/components/BattleArena';
import RankingTable from '@/components/RankingTable';
import Podium from '@/components/Podium';
import { Menu, X, Home as HomeIcon, Swords, Trophy, Award, Play, RotateCcw } from 'lucide-react';
import ImageFallback from '@/components/ui/ImageFallback';

type PageState = 'home' | 'battle' | 'ranking' | 'podium';

export default function Home() {
  const [pageState, setPageState] = useState<PageState>('home');
  const [selectedWinner, setSelectedWinner] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const tournament = useTournamentSystem(moviesData);

  const getMovieById = (id: number) => moviesData.find((m) => m.id === id);

  const handleVote = (winnerId: number) => {
    setSelectedWinner(winnerId);
    setTimeout(() => {
      tournament.recordVote(winnerId);
      setSelectedWinner(null);
    }, 600);
  };

  const handleReset = () => {
    if (confirm('Tem certeza que deseja resetar o torneio? Todos os dados serão perdidos.')) {
      tournament.resetTournament();
      setPageState('home');
    }
  };

  const handleStartTournament = () => {
    tournament.startTournament();
    setPageState('battle');
  };

  const handleNavigation = (page: PageState) => {
    setPageState(page);
    setMobileMenuOpen(false);
  };

  const ranking = useMemo(() => tournament.getRanking(), [tournament]);
  const top3 = ranking.slice(0, 3);
  const progress = tournament.getProgress();

  const navItems = [
    { id: 'home' as PageState, label: 'Início', icon: HomeIcon },
    { id: 'battle' as PageState, label: 'Batalhas', icon: Swords },
    { id: 'ranking' as PageState, label: 'Ranking', icon: Trophy },
    { id: 'podium' as PageState, label: 'Pódio', icon: Award },
  ];

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-poppins overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b-2 border-cyan-400/30">
        <div className="container mx-auto px-4 py-4 md:py-6 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl md:text-3xl font-bold font-space-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400">
              ⚔️ BATTLE ARENA
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground">
              Disney vs Pixar • Mata-Mata
            </p>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-3">
            {navItems.map((item) => (
              <Button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                variant={pageState === item.id ? 'default' : 'outline'}
                className="text-sm"
              >
                <item.icon className="w-4 h-4 mr-2" />
                {item.label}
              </Button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-cyan-400/20 overflow-hidden"
            >
              <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
                {navItems.map((item) => (
                  <Button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    variant={pageState === item.id ? 'default' : 'ghost'}
                    className="w-full justify-start"
                  >
                    <item.icon className="w-5 h-5 mr-3" />
                    {item.label}
                  </Button>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        <AnimatePresence mode="wait">
          {pageState === 'home' && (
            <motion.div
              key="home"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              {/* Hero Section */}
              <div className="text-center space-y-6 py-8 md:py-12">
                <motion.h2
                  className="text-3xl md:text-5xl font-bold font-space-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Torneio Mata-Mata! ⚔️
                </motion.h2>
                <motion.p
                  className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Estilo Copa Libertadores! Escolha seu favorito em cada confronto.
                  O perdedor é <span className="text-pink-500 font-bold">ELIMINADO</span>.
                  Quem será o campeão?
                </motion.p>

                <motion.div
                  className="flex flex-col sm:flex-row gap-4 justify-center pt-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  {tournament.currentPhase === 'not_started' ? (
                    <Button
                      onClick={handleStartTournament}
                      className="px-8 py-6 text-lg bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-black font-bold shadow-lg shadow-cyan-400/50"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Iniciar Torneio
                    </Button>
                  ) : tournament.currentPhase === 'finished' ? (
                    <>
                      <Button
                        onClick={() => setPageState('podium')}
                        className="px-8 py-6 text-lg bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-bold shadow-lg shadow-yellow-400/50"
                      >
                        <Award className="w-5 h-5 mr-2" />
                        Ver Campeão
                      </Button>
                      <Button
                        onClick={handleReset}
                        variant="outline"
                        className="px-8 py-6 text-lg border-pink-500 text-pink-400 hover:bg-pink-500/10"
                      >
                        <RotateCcw className="w-5 h-5 mr-2" />
                        Novo Torneio
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        onClick={() => setPageState('battle')}
                        className="px-8 py-6 text-lg bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-black font-bold shadow-lg shadow-cyan-400/50"
                      >
                        <Swords className="w-5 h-5 mr-2" />
                        Continuar Torneio
                      </Button>
                      <Button
                        onClick={() => setPageState('ranking')}
                        variant="outline"
                        className="px-8 py-6 text-lg border-pink-500 text-pink-400 hover:bg-pink-500/10"
                      >
                        <Trophy className="w-5 h-5 mr-2" />
                        Ver Eliminados
                      </Button>
                    </>
                  )}
                </motion.div>
              </div>

              {/* Tournament Status */}
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <div className="bg-card/50 backdrop-blur-sm neon-border p-6 rounded-lg text-center hover:scale-105 transition-transform">
                  <p className="text-2xl md:text-3xl font-bold text-cyan-400">
                    {progress.phaseName}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">Fase Atual</p>
                </div>
                <div className="bg-card/50 backdrop-blur-sm neon-border-pink p-6 rounded-lg text-center hover:scale-105 transition-transform">
                  <p className="text-2xl md:text-3xl font-bold text-pink-500">
                    {progress.remaining}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">Filmes Restantes</p>
                </div>
                <div className="bg-card/50 backdrop-blur-sm neon-border p-6 rounded-lg text-center hover:scale-105 transition-transform">
                  <p className="text-2xl md:text-3xl font-bold text-yellow-400">
                    {progress.completedMatches}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">Partidas Realizadas</p>
                </div>
              </motion.div>

              {/* Regras */}
              <motion.div
                className="bg-card/30 backdrop-blur-sm rounded-lg p-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <h3 className="text-xl font-bold font-space-mono mb-4 text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
                  🎯 Regras do Torneio
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">⚔️</span>
                    <p><strong className="text-white">Mata-Mata:</strong> Dois filmes se enfrentam. Você escolhe o vencedor.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">💀</span>
                    <p><strong className="text-white">Eliminatório:</strong> O perdedor é eliminado do torneio.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📈</span>
                    <p><strong className="text-white">Ranking:</strong> Baseado em quão longe cada filme chegou.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🏆</span>
                    <p><strong className="text-white">Campeão:</strong> O último filme restante é o grande vencedor!</p>
                  </div>
                </div>
              </motion.div>

              {/* Movie Showcase Preview */}
              <motion.div
                className="bg-card/30 backdrop-blur-sm rounded-lg p-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
              >
                <h3 className="text-xl font-bold font-space-mono mb-4 text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
                  🎬 {moviesData.length} Filmes Participantes
                </h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {moviesData.slice(0, 10).map((movie) => (
                    <motion.div
                      key={movie.id}
                      className="w-14 h-20 md:w-16 md:h-24 opacity-80 hover:opacity-100 hover:scale-110 transition-all cursor-pointer rounded-lg overflow-hidden"
                      whileHover={{ scale: 1.1 }}
                    >
                      <ImageFallback
                        src={movie.imageUrl}
                        alt={movie.titleBR}
                        className="w-full h-full object-cover"
                        studio={movie.studio}
                      />
                    </motion.div>
                  ))}
                  <div className="w-14 h-20 md:w-16 md:h-24 bg-card/50 rounded-lg flex items-center justify-center text-xl text-muted-foreground">
                    +{moviesData.length - 10}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {pageState === 'battle' && (
            <motion.div
              key="battle"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              {tournament.currentPhase === 'not_started' ? (
                <div className="text-center py-20">
                  <p className="text-xl text-muted-foreground mb-6">
                    O torneio ainda não foi iniciado!
                  </p>
                  <Button onClick={handleStartTournament} className="px-8 py-6 text-lg">
                    <Play className="w-5 h-5 mr-2" />
                    Iniciar Torneio
                  </Button>
                </div>
              ) : tournament.currentPhase === 'finished' ? (
                <div className="text-center py-20">
                  <p className="text-4xl mb-4">🎉</p>
                  <p className="text-xl text-muted-foreground mb-6">
                    O torneio foi finalizado!
                  </p>
                  <Button onClick={() => setPageState('podium')} className="px-8 py-6 text-lg">
                    <Award className="w-5 h-5 mr-2" />
                    Ver Pódio Final
                  </Button>
                </div>
              ) : (
                <>
                  {/* Phase Banner */}
                  <div className="text-center mb-8">
                    <motion.div
                      className={`inline-block px-6 py-2 rounded-full text-lg font-bold ${progress.isThirdPlace
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50'
                          : 'bg-cyan-400/20 text-cyan-400 border border-cyan-400/50'
                        }`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      {progress.isThirdPlace ? '🥉 Disputa de 3º Lugar' : `📍 ${progress.phaseName}`}
                    </motion.div>
                  </div>

                  <BattleArena
                    currentBattle={tournament.currentMatch}
                    onVote={handleVote}
                    selectedWinner={selectedWinner}
                    battleCount={progress.completedMatches}
                    isElimination={true}
                    phaseName={progress.isThirdPlace ? 'Disputa 3º Lugar' : progress.phaseName}
                  />
                </>
              )}
            </motion.div>
          )}

          {pageState === 'ranking' && (
            <motion.div
              key="ranking"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-2xl md:text-3xl font-bold font-space-mono mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
                🏆 Ranking do Torneio
              </h2>
              <RankingTable
                ranking={ranking}
                getMovieById={getMovieById}
                isTournament={true}
              />
            </motion.div>
          )}

          {pageState === 'podium' && (
            <motion.div
              key="podium"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="max-w-5xl mx-auto"
            >
              <h2 className="text-2xl md:text-3xl font-bold font-space-mono mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
                🎖️ Pódio dos Campeões
              </h2>
              <Podium
                top3={top3}
                getMovieById={getMovieById}
                isTournament={true}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t-2 border-cyan-400/30 bg-card/30 py-8">
        <div className="container mx-auto px-4 text-center space-y-4">
          <p className="text-sm text-muted-foreground">
            Desenvolvido com ❤️ para fãs de Disney e Pixar
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {tournament.currentPhase !== 'not_started' && (
              <Button
                onClick={handleReset}
                variant="outline"
                size="sm"
                className="border-destructive text-destructive hover:bg-destructive/10"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Resetar Torneio
              </Button>
            )}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
              Pixar
              <span className="w-3 h-3 rounded-full bg-pink-500 ml-2"></span>
              Disney
            </div>
          </div>
          <p className="text-xs text-muted-foreground/50">
            {moviesData.length} filmes • Sistema Mata-Mata
          </p>
          <p className="text-[10px] text-muted-foreground/30 max-w-md mx-auto leading-relaxed">
            Aviso: Este projeto é para fins de demonstração. As imagens dos filmes são propriedade da Disney/Pixar e são exibidas via TMDB para fins ilustrativos. Recomendamos o uso de imagens de domínio público para uso comercial.
          </p>
        </div>
      </footer>
    </div>
  );
}

import { motion, AnimatePresence } from 'framer-motion';
import MovieCard from './MovieCard';
import { Movie } from '@/lib/moviesData';
import { Skull } from 'lucide-react';

interface BattleArenaProps {
  currentBattle: { movie1: Movie; movie2: Movie; matchNumber?: number } | null;
  onVote: (winnerId: number) => void;
  selectedWinner: number | null;
  battleCount: number;
  isElimination?: boolean;
  phaseName?: string;
}

export default function BattleArena({
  currentBattle,
  onVote,
  selectedWinner,
  battleCount,
  isElimination = false,
  phaseName = 'Batalha',
}: BattleArenaProps) {
  if (!currentBattle) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          <div className="text-6xl">⚔️</div>
          <p className="text-xl text-muted-foreground">Carregando próxima batalha...</p>
        </motion.div>
      </div>
    );
  }

  const vsVariants = {
    initial: { scale: 0, rotate: -180 },
    animate: {
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 200,
        damping: 15,
        delay: 0.3
      }
    }
  };

  const cardVariants = {
    initial: (isLeft: boolean) => ({
      x: isLeft ? -100 : 100,
      opacity: 0
    }),
    animate: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15
      }
    },
    exit: (isLeft: boolean) => ({
      x: isLeft ? -100 : 100,
      opacity: 0,
      transition: { duration: 0.2 }
    })
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
      {/* Battle Counter */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        key={battleCount}
      >
        <h2 className="text-3xl md:text-4xl font-bold font-space-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
          {phaseName} • Partida #{currentBattle.matchNumber || battleCount + 1}
        </h2>

        {isElimination && (
          <motion.div
            className="flex items-center justify-center gap-2 mt-3"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Skull className="w-5 h-5 text-pink-500" />
            <p className="text-pink-400 font-semibold">
              ELIMINATÓRIO - O perdedor será eliminado!
            </p>
            <Skull className="w-5 h-5 text-pink-500" />
          </motion.div>
        )}

        <p className="text-muted-foreground mt-2 text-sm md:text-base">
          Escolha seu filme favorito
        </p>
      </motion.div>

      {/* VS Section */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentBattle.movie1.id}-${currentBattle.movie2.id}`}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center"
        >
          {/* Movie 1 */}
          <motion.div
            className="md:col-span-1"
            custom={true}
            variants={cardVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <MovieCard
              movie={currentBattle.movie1}
              onVote={() => onVote(currentBattle.movie1.id)}
              isSelected={selectedWinner === currentBattle.movie1.id}
              isEliminated={selectedWinner !== null && selectedWinner !== currentBattle.movie1.id}
            />
          </motion.div>

          {/* VS Divider */}
          <motion.div
            className="flex flex-col items-center justify-center gap-4"
            variants={vsVariants}
            initial="initial"
            animate="animate"
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 blur-xl bg-gradient-to-r from-cyan-400/50 to-pink-500/50 rounded-full"></div>

              {/* VS Text */}
              <div className="relative text-5xl md:text-6xl font-bold font-space-mono text-transparent bg-clip-text bg-gradient-to-b from-cyan-400 to-pink-500">
                VS
              </div>
            </div>

            {/* Vertical Divider (Desktop) */}
            <div className="hidden md:block w-1 h-24 bg-gradient-to-b from-cyan-400 to-pink-500 rounded-full"></div>
          </motion.div>

          {/* Movie 2 */}
          <motion.div
            className="md:col-span-1"
            custom={false}
            variants={cardVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <MovieCard
              movie={currentBattle.movie2}
              onVote={() => onVote(currentBattle.movie2.id)}
              isSelected={selectedWinner === currentBattle.movie2.id}
              isEliminated={selectedWinner !== null && selectedWinner !== currentBattle.movie2.id}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Info */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-sm text-muted-foreground">
          Clique em &ldquo;Votar Neste&rdquo; para escolher seu filme favorito
        </p>
        <div className="flex justify-center gap-4 mt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            Pixar
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-pink-500"></span>
            Disney
          </span>
        </div>
      </motion.div>
    </div>
  );
}

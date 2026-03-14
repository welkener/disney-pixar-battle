import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Movie, generateJustification } from '@/lib/moviesData';
import { Trophy, Medal, Star, Crown } from 'lucide-react';
import ImageFallback from './ui/ImageFallback';

interface TournamentStats {
  movieId: number;
  eliminated: boolean;
  eliminatedInPhase: string | null;
  wins: number;
  finalPosition: number | null;
}

interface PodiumProps {
  top3: TournamentStats[];
  getMovieById: (id: number) => Movie | undefined;
  isTournament?: boolean;
}

export default function Podium({ top3, getMovieById, isTournament = false }: PodiumProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  useEffect(() => {
    if (top3.length > 0) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, {
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        }));
        confetti(Object.assign({}, defaults, {
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        }));
      }, 250);

      return () => clearInterval(interval);
    }
  }, [top3]);

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 10
      }
    }
  };

  const medalVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 200,
        damping: 15
      }
    }
  };

  if (top3.length === 0) {
    return (
      <div className="text-center py-20">
        <Trophy className="w-20 h-20 mx-auto text-muted-foreground mb-6" />
        <p className="text-xl text-muted-foreground">
          {isTournament
            ? 'Complete o torneio para ver o pódio!'
            : 'Complete mais batalhas para ver o pódio!'
          }
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Os 3 primeiros colocados aparecerão aqui.
        </p>
      </div>
    );
  }

  // Ordenar para exibição: 2º, 1º, 3º (1º no centro)
  const displayOrder = [1, 0, 2]; // índices: vice, campeão, 3º
  const medals = ['🥈', '🥇', '🥉'];
  const titles = ['Vice-Campeão', 'Campeão', '3º Lugar'];
  const heights = ['h-48 md:h-64', 'h-64 md:h-80', 'h-40 md:h-56'];
  const imageSizes = ['w-28 h-40 md:w-36 md:h-52', 'w-36 h-52 md:w-48 md:h-72', 'w-24 h-36 md:w-32 md:h-48'];
  const textSizes = ['text-sm md:text-base', 'text-base md:text-xl', 'text-xs md:text-sm'];
  const borderStyles = [
    'border-2 border-gray-400 shadow-gray-400/30',
    'border-4 border-yellow-400 shadow-yellow-400/50',
    'border-2 border-amber-600 shadow-amber-600/30'
  ];

  return (
    <motion.div
      className="space-y-12"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Pódio */}
      <div className="flex items-end justify-center gap-3 md:gap-8 py-8 md:py-12">
        <AnimatePresence>
          {displayOrder.map((orderIndex, displayIndex) => {
            if (orderIndex >= top3.length) return null;

            const stat = top3[orderIndex];
            const movie = getMovieById(stat.movieId);
            if (!movie) return null;

            const isGold = orderIndex === 0;

            return (
              <motion.div
                key={stat.movieId}
                variants={itemVariants}
                className={`
                  ${heights[displayIndex]} 
                  shadow-lg
                  ${borderStyles[displayIndex]} 
                  bg-card/50 backdrop-blur-sm rounded-lg p-3 md:p-6 
                  flex flex-col items-center justify-end 
                  w-28 md:w-44
                  transition-all duration-300
                  ${isGold ? 'scale-105 md:scale-110' : ''}
                `}
                whileHover={{
                  scale: isGold ? 1.12 : 1.05,
                  boxShadow: isGold
                    ? '0 0 50px rgba(255, 215, 0, 0.6)'
                    : '0 0 30px rgba(0, 217, 255, 0.5)'
                }}
              >
                {/* Crown for Champion */}
                {isGold && (
                  <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1, type: 'spring' as const }}
                    className="absolute -top-4"
                  >
                    <Crown className="w-8 h-8 text-yellow-400" />
                  </motion.div>
                )}

                <ImageFallback
                  src={movie.imageUrl}
                  alt={movie.titleBR}
                  className={`${imageSizes[displayIndex]} object-cover rounded-lg mb-2 md:mb-3 shadow-lg`}
                  studio={movie.studio}
                />
                <h3 className={`text-center font-bold text-white ${textSizes[displayIndex]} mb-1 line-clamp-2`}>
                  {movie.titleBR}
                </h3>
                <p className="text-xs text-muted-foreground">{movie.year}</p>

                {/* Medal */}
                <motion.div
                  className="text-2xl md:text-4xl mt-2"
                  variants={medalVariants}
                >
                  {medals[displayIndex]}
                </motion.div>

                {/* Stats */}
                <div className="text-center mt-2">
                  <p className="text-xs md:text-sm font-bold text-yellow-400">
                    {stat.wins} vitória{stat.wins !== 1 ? 's' : ''}
                  </p>
                  <p className="text-[10px] md:text-xs text-cyan-400 font-semibold">
                    {titles[displayIndex]}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Justificativas */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <h3 className="text-xl md:text-2xl font-bold font-space-mono text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
          🏆 Por que eles venceram?
        </h3>

        <div className="grid gap-4 md:grid-cols-3">
          {top3.slice(0, 3).map((stat, index) => {
            const movie = getMovieById(stat.movieId);
            if (!movie) return null;

            const justification = generateJustification(movie, stat.wins, 100);

            return (
              <motion.div
                key={stat.movieId}
                className={`p-4 rounded-lg ${index === 0
                    ? 'bg-yellow-500/10 border border-yellow-500/30'
                    : index === 1
                      ? 'bg-gray-500/10 border border-gray-500/30'
                      : 'bg-amber-500/10 border border-amber-500/30'
                  }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 + index * 0.2 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                  </span>
                  <h4 className="font-bold text-white">{movie.titleBR}</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  {justification}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Mensagem Final */}
      <motion.div
        className="text-center py-8 bg-gradient-to-r from-cyan-500/10 via-pink-500/10 to-yellow-500/10 rounded-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <Star className="w-12 h-12 mx-auto text-yellow-400 mb-4" />
        <p className="text-lg md:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400">
          🎉 Torneio Finalizado! 🎉
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Obrigado por participar do torneio Disney vs Pixar!
        </p>
      </motion.div>
    </motion.div>
  );
}

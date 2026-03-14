import { Movie } from '@/lib/moviesData';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Skull, Trophy } from 'lucide-react';
import ImageFallback from './ui/ImageFallback';

interface MovieCardProps {
  movie: Movie;
  onVote: () => void;
  isSelected?: boolean;
  isEliminated?: boolean;
}

export default function MovieCard({
  movie,
  onVote,
  isSelected = false,
  isEliminated = false
}: MovieCardProps) {
  return (
    <motion.div
      className={`
        relative flex flex-col items-center gap-4 p-4 md:p-6 rounded-lg transition-all duration-300
        ${isSelected ? 'neon-border-pink ring-4 ring-green-400/50' : isEliminated ? 'opacity-50 grayscale' : 'neon-border'}
        bg-card/50 backdrop-blur-sm
        ${isEliminated ? 'pointer-events-none' : ''}
      `}
      whileHover={!isEliminated && !isSelected ? {
        scale: 1.02,
        boxShadow: '0 0 30px rgba(0, 217, 255, 0.4)'
      } : undefined}
      whileTap={!isEliminated && !isSelected ? { scale: 0.98 } : undefined}
      animate={isEliminated ? { scale: 0.95, opacity: 0.5 } : { scale: 1, opacity: 1 }}
    >
      {/* Winner/Loser Overlay */}
      {isSelected && (
        <motion.div
          className="absolute inset-0 bg-green-500/20 rounded-lg flex items-center justify-center z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="bg-green-500 rounded-full p-4"
          >
            <Trophy className="w-12 h-12 text-white" />
          </motion.div>
        </motion.div>
      )}

      {isEliminated && (
        <motion.div
          className="absolute inset-0 bg-red-900/40 rounded-lg flex items-center justify-center z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="bg-red-600 rounded-full p-4"
          >
            <Skull className="w-12 h-12 text-white" />
          </motion.div>
        </motion.div>
      )}

      {/* Imagem do filme */}
      <div className="relative w-full aspect-[2/3] overflow-hidden rounded-lg">
        <ImageFallback
          src={movie.imageUrl}
          alt={movie.titleBR}
          className="w-full h-full object-cover"
          studio={movie.studio}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

        {/* Badge do estúdio */}
        <motion.div
          className={`
            absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold
            ${movie.studio === 'Pixar' ? 'bg-cyan-400/90 text-black' : 'bg-pink-500/90 text-white'}
          `}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {movie.studio}
        </motion.div>

        {/* Year Badge */}
        <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/70 rounded text-xs text-white font-semibold">
          {movie.year}
        </div>
      </div>

      {/* Informações do filme */}
      <div className="w-full text-center space-y-1">
        <h3 className="text-base md:text-lg font-bold text-white line-clamp-2">{movie.titleBR}</h3>
        {movie.description && (
          <p className="text-xs text-muted-foreground line-clamp-2">{movie.description}</p>
        )}
      </div>

      {/* Botão de voto */}
      <Button
        onClick={onVote}
        className={`
          w-full font-bold text-sm md:text-base py-5 md:py-6 transition-all duration-300
          ${isSelected
            ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/50'
            : isEliminated
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-cyan-400 hover:bg-cyan-500 text-black shadow-lg shadow-cyan-400/50'
          }
        `}
        disabled={isSelected || isEliminated}
      >
        {isSelected ? (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500 }}
            className="flex items-center gap-2"
          >
            <Trophy className="w-5 h-5" />
            Vencedor!
          </motion.span>
        ) : isEliminated ? (
          <span className="flex items-center gap-2">
            <Skull className="w-5 h-5" />
            Eliminado
          </span>
        ) : (
          'Votar Neste'
        )}
      </Button>
    </motion.div>
  );
}

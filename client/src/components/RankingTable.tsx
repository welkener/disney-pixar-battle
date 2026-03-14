import { Movie } from '@/lib/moviesData';
import { motion } from 'framer-motion';
import { Skull, Trophy, Medal } from 'lucide-react';
import ImageFallback from './ui/ImageFallback';

interface TournamentRankingItem {
  movieId: number;
  eliminated: boolean;
  eliminatedInPhase: string | null;
  wins: number;
  finalPosition: number | null;
}

interface RankingTableProps {
  ranking: TournamentRankingItem[];
  getMovieById: (id: number) => Movie | undefined;
  isTournament?: boolean;
}

const PHASE_LABELS: Record<string, string> = {
  'round_of_64': 'Rodada de 64',
  'round_of_32': 'Rodada de 32',
  'round_of_16': 'Oitavas',
  'quarter_finals': 'Quartas',
  'semi_finals': 'Semi',
  'final': 'Final',
  'finished': 'Finalista'
};

const getPositionLabel = (position: number | null): string => {
  if (position === null) return 'Em jogo';
  if (position === 1) return '🥇 Campeão';
  if (position === 2) return '🥈 Vice';
  if (position === 3) return '🥉 3º Lugar';
  if (position === 4) return '4º Lugar';
  if (position <= 8) return 'Quartas';
  if (position <= 16) return 'Oitavas';
  if (position <= 32) return 'Rodada 32';
  return 'Eliminado';
};

export default function RankingTable({ ranking, getMovieById, isTournament = false }: RankingTableProps) {
  if (ranking.length === 0) {
    return (
      <div className="text-center py-12">
        <Trophy className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <p className="text-xl text-muted-foreground">
          {isTournament
            ? 'Inicie o torneio para ver o ranking!'
            : 'Realize algumas batalhas para ver o ranking!'
          }
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Desktop Table */}
      <div className="hidden md:block bg-card/50 backdrop-blur-sm neon-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-cyan-400/30 bg-card/80">
              <th className="px-6 py-4 text-left text-sm font-bold text-cyan-400">Posição</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-cyan-400">Filme</th>
              <th className="px-6 py-4 text-center text-sm font-bold text-cyan-400">Vitórias</th>
              <th className="px-6 py-4 text-center text-sm font-bold text-cyan-400">
                {isTournament ? 'Fase Eliminado' : 'Status'}
              </th>
            </tr>
          </thead>
          <tbody>
            {ranking.map((stat, index) => {
              const movie = getMovieById(stat.movieId);
              if (!movie) return null;

              const isTop3 = stat.finalPosition !== null && stat.finalPosition <= 3;
              const isEliminated = stat.eliminated;

              return (
                <motion.tr
                  key={stat.movieId}
                  className={`border-b border-cyan-400/10 transition-colors ${isTop3 ? 'bg-yellow-500/5' : isEliminated ? 'bg-red-500/5' : 'hover:bg-card/50'
                    }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <td className="px-6 py-4">
                    <span className={`text-xl font-bold ${stat.finalPosition === 1 ? 'text-yellow-400' :
                        stat.finalPosition === 2 ? 'text-gray-300' :
                          stat.finalPosition === 3 ? 'text-amber-600' :
                            isEliminated ? 'text-red-400' : 'text-cyan-400'
                      }`}>
                      {stat.finalPosition === 1 ? '🥇' :
                        stat.finalPosition === 2 ? '🥈' :
                          stat.finalPosition === 3 ? '🥉' :
                            isEliminated ? <Skull className="w-5 h-5 inline" /> :
                              `#${index + 1}`}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <ImageFallback
                        src={movie.imageUrl}
                        alt={movie.titleBR}
                        className={`w-10 h-14 object-cover rounded ${isEliminated && !isTop3 ? 'grayscale opacity-60' : ''}`}
                        studio={movie.studio}
                      />
                      <div>
                        <p className={`font-semibold ${isEliminated && !isTop3 ? 'text-gray-400' : 'text-white'}`}>
                          {movie.titleBR}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {movie.year} • {movie.studio}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`text-lg font-bold ${isTop3 ? 'text-yellow-400' : 'text-cyan-400'}`}>
                      {stat.wins}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${stat.finalPosition === 1 ? 'bg-yellow-500/20 text-yellow-400' :
                        stat.finalPosition === 2 ? 'bg-gray-500/20 text-gray-300' :
                          stat.finalPosition === 3 ? 'bg-amber-500/20 text-amber-400' :
                            isEliminated ? 'bg-red-500/20 text-red-400' :
                              'bg-green-500/20 text-green-400'
                      }`}>
                      {getPositionLabel(stat.finalPosition)}
                    </span>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {ranking.map((stat, index) => {
          const movie = getMovieById(stat.movieId);
          if (!movie) return null;

          const isTop3 = stat.finalPosition !== null && stat.finalPosition <= 3;
          const isEliminated = stat.eliminated;

          return (
            <motion.div
              key={stat.movieId}
              className={`backdrop-blur-sm rounded-lg p-4 ${isTop3 ? 'bg-yellow-500/10 border border-yellow-500/30' :
                  isEliminated ? 'bg-red-500/5 border border-red-500/20' :
                    'bg-card/50 neon-border'
                }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="flex items-start gap-4">
                {/* Position */}
                <div className="text-2xl font-bold">
                  {stat.finalPosition === 1 ? '🥇' :
                    stat.finalPosition === 2 ? '🥈' :
                      stat.finalPosition === 3 ? '🥉' :
                        isEliminated ? <Skull className="w-6 h-6 text-red-400" /> :
                          <Medal className="w-6 h-6 text-cyan-400" />}
                </div>

                {/* Movie Image */}
                <ImageFallback
                  src={movie.imageUrl}
                  alt={movie.titleBR}
                  className={`w-14 h-20 object-cover rounded ${isEliminated && !isTop3 ? 'grayscale opacity-60' : ''}`}
                  studio={movie.studio}
                />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className={`font-bold truncate ${isEliminated && !isTop3 ? 'text-gray-400' : 'text-white'}`}>
                    {movie.titleBR}
                  </h4>
                  <p className="text-xs text-muted-foreground mb-2">
                    {movie.year} • {movie.studio}
                  </p>

                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-lg font-bold text-yellow-400">{stat.wins}</p>
                      <p className="text-[10px] text-muted-foreground">Vitórias</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${stat.finalPosition === 1 ? 'bg-yellow-500/20 text-yellow-400' :
                        stat.finalPosition === 2 ? 'bg-gray-500/20 text-gray-300' :
                          stat.finalPosition === 3 ? 'bg-amber-500/20 text-amber-400' :
                            isEliminated ? 'bg-red-500/20 text-red-400' :
                              'bg-green-500/20 text-green-400'
                      }`}>
                      {getPositionLabel(stat.finalPosition)}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

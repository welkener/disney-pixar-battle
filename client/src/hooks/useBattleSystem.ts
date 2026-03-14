import { useState, useEffect, useCallback } from 'react';
import { Movie } from '@/lib/moviesData';

export interface BattleRecord {
  movie1Id: number;
  movie2Id: number;
  winnerId: number;
  timestamp: number;
}

export interface MovieStats {
  movieId: number;
  wins: number;
  battles: number;
  winRate: number;
}

export const useBattleSystem = (movies: Movie[]) => {
  const [battles, setBattles] = useState<BattleRecord[]>([]);
  const [currentBattle, setCurrentBattle] = useState<{ movie1: Movie; movie2: Movie } | null>(null);
  const [stats, setStats] = useState<Map<number, MovieStats>>(new Map());
  const [usedPairs, setUsedPairs] = useState<Set<string>>(new Set());

  // Inicializar stats para todos os filmes
  useEffect(() => {
    const initialStats = new Map<number, MovieStats>();
    movies.forEach((movie) => {
      initialStats.set(movie.id, {
        movieId: movie.id,
        wins: 0,
        battles: 0,
        winRate: 0,
      });
    });
    setStats(initialStats);
  }, [movies]);

  // Carregar dados do localStorage
  useEffect(() => {
    const savedBattles = localStorage.getItem('battles');
    const savedUsedPairs = localStorage.getItem('usedPairs');

    if (savedBattles) {
      const parsedBattles = JSON.parse(savedBattles);
      setBattles(parsedBattles);

      // Recalcular stats a partir das batalhas salvas
      const newStats = new Map<number, MovieStats>();
      movies.forEach((movie) => {
        newStats.set(movie.id, {
          movieId: movie.id,
          wins: 0,
          battles: 0,
          winRate: 0,
        });
      });

      parsedBattles.forEach((battle: BattleRecord) => {
        const movie1Stats = newStats.get(battle.movie1Id);
        const movie2Stats = newStats.get(battle.movie2Id);
        const winnerStats = newStats.get(battle.winnerId);

        if (movie1Stats) {
          movie1Stats.battles += 1;
        }
        if (movie2Stats) {
          movie2Stats.battles += 1;
        }
        if (winnerStats) {
          winnerStats.wins += 1;
        }
      });

      // Calcular win rate
      newStats.forEach((stat) => {
        stat.winRate = stat.battles > 0 ? (stat.wins / stat.battles) * 100 : 0;
      });

      setStats(newStats);
    }

    if (savedUsedPairs) {
      setUsedPairs(new Set(JSON.parse(savedUsedPairs)));
    }
  }, [movies]);

  // Gerar nova batalha
  const generateNewBattle = useCallback(() => {
    if (movies.length < 2) return;

    let movie1: Movie | null = null;
    let movie2: Movie | null = null;
    let pairKey = '';
    let attempts = 0;
    const maxAttempts = 100;

    do {
      movie1 = movies[Math.floor(Math.random() * movies.length)];
      movie2 = movies[Math.floor(Math.random() * movies.length)];

      // Garantir que são filmes diferentes
      if (movie1.id === movie2.id) continue;

      // Criar chave da dupla (ordem não importa)
      const ids = [movie1.id, movie2.id].sort();
      pairKey = `${ids[0]}-${ids[1]}`;

      attempts++;
    } while (usedPairs.has(pairKey) && attempts < maxAttempts);

    if (attempts < maxAttempts && movie1 && movie2) {
      setCurrentBattle({ movie1, movie2 });
    } else if (movie1 && movie2) {
      setUsedPairs(new Set());
      setCurrentBattle({ movie1, movie2 });
    }
  }, [movies, usedPairs]);

  // Registrar voto
  const recordVote = useCallback(
    (winnerId: number) => {
      if (!currentBattle) return;

      const movie1Id = currentBattle.movie1.id;
      const movie2Id = currentBattle.movie2.id;

      // Criar registro da batalha
      const newBattle: BattleRecord = {
        movie1Id,
        movie2Id,
        winnerId,
        timestamp: Date.now(),
      };

      // Atualizar batalhas
      const newBattles = [...battles, newBattle];
      setBattles(newBattles);
      localStorage.setItem('battles', JSON.stringify(newBattles));

      // Atualizar stats
      const newStats = new Map(stats);
      const movie1Stats = newStats.get(movie1Id)!;
      const movie2Stats = newStats.get(movie2Id)!;
      const winnerStats = newStats.get(winnerId)!;

      movie1Stats.battles += 1;
      movie2Stats.battles += 1;
      winnerStats.wins += 1;

      // Recalcular win rates
      movie1Stats.winRate = (movie1Stats.wins / movie1Stats.battles) * 100;
      movie2Stats.winRate = (movie2Stats.wins / movie2Stats.battles) * 100;
      winnerStats.winRate = (winnerStats.wins / winnerStats.battles) * 100;

      setStats(newStats);

      // Atualizar pares usados
      const ids = [movie1Id, movie2Id].sort();
      const pairKey = `${ids[0]}-${ids[1]}`;
      const newUsedPairs = new Set(usedPairs);
      newUsedPairs.add(pairKey);
      setUsedPairs(newUsedPairs);
      localStorage.setItem('usedPairs', JSON.stringify(Array.from(newUsedPairs)));

      // Gerar próxima batalha
      generateNewBattle();
    },
    [currentBattle, battles, stats, usedPairs, generateNewBattle]
  );

  // Obter ranking
  const getRanking = useCallback(() => {
    const ranking = Array.from(stats.values()).sort((a, b) => {
      if (b.wins !== a.wins) return b.wins - a.wins;
      return b.winRate - a.winRate;
    });
    return ranking;
  }, [stats]);

  // Resetar sistema
  const resetSystem = useCallback(() => {
    setBattles([]);
    setCurrentBattle(null);
    setUsedPairs(new Set());
    localStorage.removeItem('battles');
    localStorage.removeItem('usedPairs');

    const newStats = new Map<number, MovieStats>();
    movies.forEach((movie) => {
      newStats.set(movie.id, {
        movieId: movie.id,
        wins: 0,
        battles: 0,
        winRate: 0,
      });
    });
    setStats(newStats);
  }, [movies]);

  // Gerar primeira batalha ao montar
  useEffect(() => {
    if (!currentBattle && movies.length >= 2) {
      generateNewBattle();
    }
  }, []);

  return {
    currentBattle,
    battles,
    stats,
    recordVote,
    getRanking,
    resetSystem,
    generateNewBattle,
  };
};

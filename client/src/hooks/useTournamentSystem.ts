import { useState, useEffect, useCallback } from 'react';
import { Movie } from '@/lib/moviesData';

export type TournamentPhase = 'not_started' | 'round_of_64' | 'round_of_32' | 'round_of_16' | 'quarter_finals' | 'semi_finals' | 'final' | 'finished';

export interface MatchRecord {
    movie1Id: number;
    movie2Id: number;
    winnerId: number;
    loserId: number;
    phase: TournamentPhase;
    matchNumber: number;
    timestamp: number;
}

export interface MovieTournamentStats {
    movieId: number;
    eliminated: boolean;
    eliminatedInPhase: TournamentPhase | null;
    wins: number;
    finalPosition: number | null; // 1 = campeão, 2 = vice, 3-4 = semi, etc
}

export interface TournamentBracket {
    phase: TournamentPhase;
    matches: Array<{
        movie1Id: number | null;
        movie2Id: number | null;
        winnerId: number | null;
        matchNumber: number;
    }>;
}

const PHASE_ORDER: TournamentPhase[] = [
    'round_of_64', 'round_of_32', 'round_of_16',
    'quarter_finals', 'semi_finals', 'final', 'finished'
];

const PHASE_NAMES: Record<TournamentPhase, string> = {
    'not_started': 'Não Iniciado',
    'round_of_64': 'Rodada de 64',
    'round_of_32': 'Rodada de 32',
    'round_of_16': 'Oitavas de Final',
    'quarter_finals': 'Quartas de Final',
    'semi_finals': 'Semifinal',
    'final': 'Final',
    'finished': 'Finalizado'
};

const PHASE_POSITION: Record<TournamentPhase, number> = {
    'not_started': 99,
    'round_of_64': 64,
    'round_of_32': 32,
    'round_of_16': 16,
    'quarter_finals': 8,
    'semi_finals': 4,
    'final': 2,
    'finished': 1
};

function shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

export const useTournamentSystem = (movies: Movie[]) => {
    const [currentPhase, setCurrentPhase] = useState<TournamentPhase>('not_started');
    const [matches, setMatches] = useState<MatchRecord[]>([]);
    const [brackets, setBrackets] = useState<TournamentBracket[]>([]);
    const [currentMatch, setCurrentMatch] = useState<{ movie1: Movie; movie2: Movie; matchNumber: number } | null>(null);
    const [stats, setStats] = useState<Map<number, MovieTournamentStats>>(new Map());
    const [remainingMovies, setRemainingMovies] = useState<number[]>([]);
    const [thirdPlaceMatch, setThirdPlaceMatch] = useState<{ movie1Id: number; movie2Id: number } | null>(null);
    const [isThirdPlaceMatch, setIsThirdPlaceMatch] = useState(false);

    // Determinar fase inicial baseado no número de filmes
    const getInitialPhase = (count: number): TournamentPhase => {
        if (count > 32) return 'round_of_64';
        if (count > 16) return 'round_of_32';
        if (count > 8) return 'round_of_16';
        if (count > 4) return 'quarter_finals';
        if (count > 2) return 'semi_finals';
        return 'final';
    };

    // Carregar dados do localStorage
    useEffect(() => {
        const savedData = localStorage.getItem('tournament_data');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                setCurrentPhase(data.currentPhase || 'not_started');
                setMatches(data.matches || []);
                setBrackets(data.brackets || []);
                setRemainingMovies(data.remainingMovies || []);
                setThirdPlaceMatch(data.thirdPlaceMatch || null);
                setIsThirdPlaceMatch(data.isThirdPlaceMatch || false);

                // Reconstruir stats
                const newStats = new Map<number, MovieTournamentStats>();
                movies.forEach(m => {
                    newStats.set(m.id, {
                        movieId: m.id,
                        eliminated: false,
                        eliminatedInPhase: null,
                        wins: 0,
                        finalPosition: null
                    });
                });

                // Aplicar resultados das partidas
                (data.matches || []).forEach((match: MatchRecord) => {
                    const winnerStats = newStats.get(match.winnerId);
                    const loserStats = newStats.get(match.loserId);
                    if (winnerStats) {
                        winnerStats.wins += 1;
                    }
                    if (loserStats) {
                        loserStats.eliminated = true;
                        loserStats.eliminatedInPhase = match.phase;
                        loserStats.finalPosition = PHASE_POSITION[match.phase];
                    }
                });

                setStats(newStats);
            } catch (e) {
                console.error('Erro ao carregar dados do torneio:', e);
            }
        } else {
            // Inicializar stats vazias
            const newStats = new Map<number, MovieTournamentStats>();
            movies.forEach(m => {
                newStats.set(m.id, {
                    movieId: m.id,
                    eliminated: false,
                    eliminatedInPhase: null,
                    wins: 0,
                    finalPosition: null
                });
            });
            setStats(newStats);
        }
    }, [movies]);

    // Salvar dados no localStorage
    const saveData = useCallback(() => {
        const data = {
            currentPhase,
            matches,
            brackets,
            remainingMovies,
            thirdPlaceMatch,
            isThirdPlaceMatch
        };
        localStorage.setItem('tournament_data', JSON.stringify(data));
    }, [currentPhase, matches, brackets, remainingMovies, thirdPlaceMatch, isThirdPlaceMatch]);

    useEffect(() => {
        if (currentPhase !== 'not_started') {
            saveData();
        }
    }, [currentPhase, matches, brackets, remainingMovies, saveData]);

    // Iniciar torneio
    const startTournament = useCallback(() => {
        // Embaralhar filmes e preparar para o torneio
        const shuffledIds = shuffleArray(movies.map(m => m.id));

        // Ajustar para potência de 2 mais próxima
        let targetCount = 64;
        if (shuffledIds.length <= 32) targetCount = 32;
        if (shuffledIds.length <= 16) targetCount = 16;
        if (shuffledIds.length <= 8) targetCount = 8;

        // Pegar apenas os necessários
        const selectedIds = shuffledIds.slice(0, Math.min(shuffledIds.length, targetCount));

        const initialPhase = getInitialPhase(selectedIds.length);

        // Criar pares para a primeira rodada
        setRemainingMovies(selectedIds);
        setCurrentPhase(initialPhase);
        setMatches([]);
        setBrackets([]);
        setThirdPlaceMatch(null);
        setIsThirdPlaceMatch(false);

        // Inicializar stats
        const newStats = new Map<number, MovieTournamentStats>();
        movies.forEach(m => {
            newStats.set(m.id, {
                movieId: m.id,
                eliminated: !selectedIds.includes(m.id),
                eliminatedInPhase: selectedIds.includes(m.id) ? null : 'not_started',
                wins: 0,
                finalPosition: selectedIds.includes(m.id) ? null : 99
            });
        });
        setStats(newStats);

        // Preparar primeiro confronto
        if (selectedIds.length >= 2) {
            const movie1 = movies.find(m => m.id === selectedIds[0]);
            const movie2 = movies.find(m => m.id === selectedIds[1]);
            if (movie1 && movie2) {
                setCurrentMatch({ movie1, movie2, matchNumber: 1 });
            }
        }
    }, [movies]);

    // Registrar voto
    const recordVote = useCallback((winnerId: number) => {
        if (!currentMatch) return;

        const loserId = currentMatch.movie1.id === winnerId
            ? currentMatch.movie2.id
            : currentMatch.movie1.id;

        // Criar registro da partida
        const newMatch: MatchRecord = {
            movie1Id: currentMatch.movie1.id,
            movie2Id: currentMatch.movie2.id,
            winnerId,
            loserId,
            phase: isThirdPlaceMatch ? 'semi_finals' : currentPhase,
            matchNumber: currentMatch.matchNumber,
            timestamp: Date.now()
        };

        const newMatches = [...matches, newMatch];
        setMatches(newMatches);

        // Atualizar stats
        const newStats = new Map(stats);
        const winnerStats = newStats.get(winnerId);
        const loserStats = newStats.get(loserId);

        if (winnerStats) {
            winnerStats.wins += 1;
        }

        if (loserStats) {
            loserStats.eliminated = true;
            if (isThirdPlaceMatch) {
                loserStats.eliminatedInPhase = 'semi_finals';
                loserStats.finalPosition = 4; // 4º lugar
                if (winnerStats) {
                    winnerStats.finalPosition = 3; // 3º lugar
                }
            } else {
                loserStats.eliminatedInPhase = currentPhase;
                loserStats.finalPosition = PHASE_POSITION[currentPhase];
            }
        }

        setStats(newStats);

        // Se era disputa de terceiro lugar
        if (isThirdPlaceMatch) {
            setThirdPlaceMatch(null);
            setIsThirdPlaceMatch(false);
            setCurrentMatch(null);
            setCurrentPhase('finished');

            // Definir campeão e vice
            const finalMatch = newMatches.find(m => m.phase === 'final');
            if (finalMatch) {
                const championStats = newStats.get(finalMatch.winnerId);
                const runnerUpStats = newStats.get(finalMatch.loserId);
                if (championStats) championStats.finalPosition = 1;
                if (runnerUpStats) runnerUpStats.finalPosition = 2;
            }

            return;
        }

        // Atualizar lista de filmes restantes
        const newRemaining = remainingMovies.filter(id => id !== loserId);

        // Encontrar próximos dois filmes para a partida atual na fase
        const currentIndex = remainingMovies.indexOf(currentMatch.movie1.id);
        const nextPairIndex = currentIndex + 2;

        if (nextPairIndex < remainingMovies.length - 1) {
            // Ainda há partidas nesta fase
            const movie1 = movies.find(m => m.id === remainingMovies[nextPairIndex]);
            const movie2 = movies.find(m => m.id === remainingMovies[nextPairIndex + 1]);
            if (movie1 && movie2) {
                setCurrentMatch({
                    movie1,
                    movie2,
                    matchNumber: currentMatch.matchNumber + 1
                });
            }
            setRemainingMovies(newRemaining);
        } else {
            // Fim desta fase, avançar para próxima
            setRemainingMovies(newRemaining);

            if (newRemaining.length === 1) {
                // Temos um campeão!
                const championStats = newStats.get(newRemaining[0]);
                if (championStats) {
                    championStats.finalPosition = 1;
                }

                // Verificar se precisa disputa de 3º lugar
                const semiMatches = newMatches.filter(m => m.phase === 'semi_finals');
                if (semiMatches.length === 2) {
                    const losers = semiMatches.map(m => m.loserId);
                    setThirdPlaceMatch({ movie1Id: losers[0], movie2Id: losers[1] });
                    setIsThirdPlaceMatch(true);

                    const movie1 = movies.find(m => m.id === losers[0]);
                    const movie2 = movies.find(m => m.id === losers[1]);
                    if (movie1 && movie2) {
                        setCurrentMatch({ movie1, movie2, matchNumber: 1 });
                    }
                } else {
                    setCurrentPhase('finished');
                    setCurrentMatch(null);
                }
            } else if (newRemaining.length === 2) {
                // Final!
                setCurrentPhase('final');
                const movie1 = movies.find(m => m.id === newRemaining[0]);
                const movie2 = movies.find(m => m.id === newRemaining[1]);
                if (movie1 && movie2) {
                    setCurrentMatch({ movie1, movie2, matchNumber: 1 });
                }
            } else {
                // Próxima fase
                const currentPhaseIndex = PHASE_ORDER.indexOf(currentPhase);
                const nextPhase = PHASE_ORDER[currentPhaseIndex + 1];
                setCurrentPhase(nextPhase);

                // Embaralhar os vencedores para a próxima fase
                const shuffledRemaining = shuffleArray(newRemaining);
                setRemainingMovies(shuffledRemaining);

                const movie1 = movies.find(m => m.id === shuffledRemaining[0]);
                const movie2 = movies.find(m => m.id === shuffledRemaining[1]);
                if (movie1 && movie2) {
                    setCurrentMatch({ movie1, movie2, matchNumber: 1 });
                }
            }
        }
    }, [currentMatch, currentPhase, matches, movies, remainingMovies, stats, isThirdPlaceMatch]);

    // Obter ranking final
    const getRanking = useCallback(() => {
        return Array.from(stats.values())
            .filter(s => s.finalPosition !== null && s.finalPosition !== 99)
            .sort((a, b) => {
                if (a.finalPosition !== null && b.finalPosition !== null) {
                    return a.finalPosition - b.finalPosition;
                }
                return b.wins - a.wins;
            });
    }, [stats]);

    // Resetar torneio
    const resetTournament = useCallback(() => {
        setCurrentPhase('not_started');
        setMatches([]);
        setBrackets([]);
        setCurrentMatch(null);
        setRemainingMovies([]);
        setThirdPlaceMatch(null);
        setIsThirdPlaceMatch(false);

        const newStats = new Map<number, MovieTournamentStats>();
        movies.forEach(m => {
            newStats.set(m.id, {
                movieId: m.id,
                eliminated: false,
                eliminatedInPhase: null,
                wins: 0,
                finalPosition: null
            });
        });
        setStats(newStats);

        localStorage.removeItem('tournament_data');
    }, [movies]);

    // Informações do progresso
    const getProgress = useCallback(() => {
        const totalMovies = remainingMovies.length + matches.filter(m => m.phase === currentPhase).length;
        const completedInPhase = matches.filter(m => m.phase === currentPhase).length;
        return {
            phase: currentPhase,
            phaseName: PHASE_NAMES[currentPhase],
            remaining: remainingMovies.length,
            completedMatches: matches.length,
            isThirdPlace: isThirdPlaceMatch
        };
    }, [currentPhase, remainingMovies, matches, isThirdPlaceMatch]);

    return {
        currentPhase,
        currentMatch,
        matches,
        stats,
        remainingMovies,
        isThirdPlaceMatch,
        startTournament,
        recordVote,
        getRanking,
        resetTournament,
        getProgress,
        phaseName: PHASE_NAMES[currentPhase]
    };
};

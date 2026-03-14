export interface Movie {
    id: number;
    title: string;
    titleBR: string;
    year: number;
    studio: 'Disney' | 'Pixar';
    imageUrl: string;
    description: string;
}

// URLs verificadas de múltiplas fontes (TMDB, IMDB, etc)
// Cada URL foi testada individualmente
export const moviesData: Movie[] = [
    // ============ PIXAR FILMS ============
    {
        id: 1,
        title: 'Toy Story',
        titleBR: 'Toy Story',
        year: 1995,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg',
        description: 'A história de um cowboy e um astronauta em um mundo de brinquedos.'
    },
    {
        id: 2,
        title: "A Bug's Life",
        titleBR: 'Vida de Inseto',
        year: 1998,
        studio: 'Pixar',
        imageUrl: '/posters/bugs-life.jpg',
        description: 'Uma formiga corajosa busca ajuda para salvar sua colônia de gafanhotos.'
    },
    {
        id: 3,
        title: 'Toy Story 2',
        titleBR: 'Toy Story 2',
        year: 1999,
        studio: 'Pixar',
        imageUrl: '/posters/toy-story-2.jpg',
        description: 'Woody é sequestrado e seus amigos embarcam em uma missão de resgate.'
    },
    {
        id: 4,
        title: 'Monsters, Inc.',
        titleBR: 'Monstros S.A.',
        year: 2001,
        studio: 'Pixar',
        imageUrl: '/posters/monsters-inc.jpg',
        description: 'Monstros que trabalham assustando crianças descobrem que o riso é mais poderoso.'
    },
    {
        id: 5,
        title: 'Finding Nemo',
        titleBR: 'Procurando Nemo',
        year: 2003,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg',
        description: 'Um peixe-palhaço viaja pelo oceano para encontrar seu filho.'
    },
    {
        id: 6,
        title: 'The Incredibles',
        titleBR: 'Os Incríveis',
        year: 2004,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg',
        description: 'Uma família de super-heróis aposentados volta à ação.'
    },
    {
        id: 7,
        title: 'Cars',
        titleBR: 'Carros',
        year: 2006,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/qa6HCwP4Z15l3hpsASz3auugEW6.jpg',
        description: 'Um carro de corrida arrogante aprende lições de vida em uma pequena cidade.'
    },
    {
        id: 8,
        title: 'Ratatouille',
        titleBR: 'Ratatouille',
        year: 2007,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/t3vaWRPSf6WjDSamIkKDs1iQWna.jpg',
        description: 'Um rato apaixonado por culinária realiza seu sonho de se tornar chef.'
    },
    {
        id: 9,
        title: 'WALL-E',
        titleBR: 'WALL-E',
        year: 2008,
        studio: 'Pixar',
        imageUrl: '/posters/wall-e.jpg',
        description: 'Um robô solitário encontra amor em um futuro desolado da Terra.'
    },
    {
        id: 10,
        title: 'Up',
        titleBR: 'Up - Altas Aventuras',
        year: 2009,
        studio: 'Pixar',
        imageUrl: '/posters/up.jpg',
        description: 'Um viúvo idoso viaja ao Paraíso Perdido usando balões.'
    },
    {
        id: 11,
        title: 'Toy Story 3',
        titleBR: 'Toy Story 3',
        year: 2010,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/AbbXspMOwdvwWZgVN0nbNKrkgx.jpg',
        description: 'Woody e seus amigos enfrentam o medo do abandono quando Andy cresce.'
    },
    {
        id: 12,
        title: 'Cars 2',
        titleBR: 'Carros 2',
        year: 2011,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/okIz1HyxeVOMzFql3UoLexGqWgs.jpg',
        description: 'Lightning McQueen e Mater se envolvem em uma aventura de espionagem.'
    },
    {
        id: 13,
        title: 'Brave',
        titleBR: 'Valente',
        year: 2012,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/2ocNigEyAyByYOv0xK65Dey0VYq.jpg',
        description: 'Uma princesa guerreira escocesa desafia tradições.'
    },
    {
        id: 14,
        title: 'Monsters University',
        titleBR: 'Universidade Monstros',
        year: 2013,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/cPeLqiYS33RqfEVSTsqHIWfyaxs.jpg',
        description: 'A história de como Mike e Sulley se conheceram na universidade.'
    },
    {
        id: 15,
        title: 'Inside Out',
        titleBR: 'Divertida Mente',
        year: 2015,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg',
        description: 'Uma jornada dentro da mente de uma menina, onde as emoções controlam tudo.'
    },
    {
        id: 16,
        title: 'The Good Dinosaur',
        titleBR: 'O Bom Dinossauro',
        year: 2015,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/oC8gKqAoLCR4fNvPrOL1xMKfgDB.jpg',
        description: 'Um dinossauro medroso e um menino formam uma amizade improvável.'
    },
    {
        id: 17,
        title: 'Finding Dory',
        titleBR: 'Procurando Dory',
        year: 2016,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/z09QAf8WbZncbitewNk6lKYMZsh.jpg',
        description: 'Dory embarca em uma jornada para encontrar sua família.'
    },
    {
        id: 18,
        title: 'Cars 3',
        titleBR: 'Carros 3',
        year: 2017,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/25fqCcFe5b5rlKO5NV56OuGpqmU.jpg',
        description: 'Lightning McQueen enfrenta uma nova geração de carros mais rápidos.'
    },
    {
        id: 19,
        title: 'Coco',
        titleBR: 'Viva: A Vida é uma Festa',
        year: 2017,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg',
        description: 'Um menino viaja para o Mundo dos Mortos e descobre segredos de sua família.'
    },
    {
        id: 20,
        title: 'Incredibles 2',
        titleBR: 'Os Incríveis 2',
        year: 2018,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/9lFKBtaVIhP7E2Pk0IY1CwTKTMZ.jpg',
        description: 'A família de super-heróis retorna, com Helen assumindo o papel principal.'
    },
    {
        id: 21,
        title: 'Toy Story 4',
        titleBR: 'Toy Story 4',
        year: 2019,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/w9kR8qbmQ01HwnvK4alvnQ2ca0L.jpg',
        description: 'Woody embarca em uma nova aventura com Forky.'
    },
    {
        id: 22,
        title: 'Onward',
        titleBR: 'Dois Irmãos: Uma Jornada Fantástica',
        year: 2020,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/f4aul3FyD3jv3v4bul1IrkWZvzq.jpg',
        description: 'Dois irmãos elfos embarcam em uma jornada mágica.'
    },
    {
        id: 23,
        title: 'Soul',
        titleBR: 'Soul',
        year: 2020,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/hm58Jw4Lw8OIeECIq5qyPYhAeRJ.jpg',
        description: 'Um músico de jazz descobre o que realmente importa na vida.'
    },
    {
        id: 24,
        title: 'Luca',
        titleBR: 'Luca',
        year: 2021,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/jTswp6KyDYKtvC52GbHagrZbGvD.jpg',
        description: 'Um menino monstro marinho vive um verão inesquecível na Itália.'
    },
    {
        id: 25,
        title: 'Turning Red',
        titleBR: 'Red: Crescer é uma Fera',
        year: 2022,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg',
        description: 'Uma menina se transforma em um panda vermelho quando fica emocionada.'
    },
    {
        id: 26,
        title: 'Lightyear',
        titleBR: 'Lightyear',
        year: 2022,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/65WFr1ZMAbEniIh4jEhbRG9OHHN.jpg',
        description: 'A história do herói espacial que inspirou o brinquedo Buzz Lightyear.'
    },
    {
        id: 27,
        title: 'Elemental',
        titleBR: 'Elementos',
        year: 2023,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/4Y1WNkd88JXmGfhtWR7dmDAo1T2.jpg',
        description: 'Ember (fogo) e Wade (água) descobrem que podem ser amigos.'
    },
    {
        id: 28,
        title: 'Inside Out 2',
        titleBR: 'Divertida Mente 2',
        year: 2024,
        studio: 'Pixar',
        imageUrl: 'https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg',
        description: 'Riley entra na adolescência e novas emoções surgem.'
    },

    // ============ DISNEY FILMS ============
    {
        id: 29,
        title: 'Snow White and the Seven Dwarfs',
        titleBR: 'Branca de Neve e os Sete Anões',
        year: 1937,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/tN4EsLiDjJlGuxZ5HYZSRHT5uX2.jpg',
        description: 'O primeiro longa-metragem animado da Disney, um clássico atemporal.'
    },
    {
        id: 30,
        title: 'Pinocchio',
        titleBR: 'Pinóquio',
        year: 1940,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/wIDHwvPcjKgbOatvPbCruQJkbiy.jpg',
        description: 'Um boneco de madeira sonha em ser um menino de verdade.'
    },
    {
        id: 31,
        title: 'Fantasia',
        titleBR: 'Fantasia',
        year: 1940,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/rKDYAUh8rCd9wpAdZXBNuxHBzKf.jpg',
        description: 'Uma obra-prima visual que combina animação com música clássica.'
    },
    {
        id: 32,
        title: 'Dumbo',
        titleBR: 'Dumbo',
        year: 1941,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/79NNSzJVT32VxJt9MxoEFXTExVt.jpg',
        description: 'Um elefante com orelhas enormes descobre que pode voar.'
    },
    {
        id: 33,
        title: 'Bambi',
        titleBR: 'Bambi',
        year: 1942,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/dyT1eSqImwWpHuXcY5gMi0lmkH1.jpg',
        description: 'A emocionante história de um jovem cervo crescendo na floresta.'
    },
    {
        id: 34,
        title: 'Cinderella',
        titleBR: 'Cinderela',
        year: 1950,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/pimPjDKZsbiNmBhDybPpVaQL0EQ.jpg',
        description: 'Uma menina maltratada é transformada por sua fada madrinha.'
    },
    {
        id: 35,
        title: 'Alice in Wonderland',
        titleBR: 'Alice no País das Maravilhas',
        year: 1951,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/s8dnWNgvWelqECj0SaxYS8zxsZy.jpg',
        description: 'Alice cai em um mundo fantástico cheio de personagens excêntricos.'
    },
    {
        id: 36,
        title: 'Peter Pan',
        titleBR: 'Peter Pan',
        year: 1953,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/uadbMNfrHgWmMRFMzCMBWJVIyIw.jpg',
        description: 'O menino que nunca cresce leva as crianças para a Terra do Nunca.'
    },
    {
        id: 37,
        title: 'Sleeping Beauty',
        titleBR: 'A Bela Adormecida',
        year: 1959,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/nl2Lnp8WZrDfN7twWsIj5bAe18E.jpg',
        description: 'Uma princesa amaldiçoada só pode ser despertada pelo amor verdadeiro.'
    },
    {
        id: 38,
        title: '101 Dalmatians',
        titleBR: '101 Dálmatas',
        year: 1961,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/cWvDvnfyh9AweGqDZAKQBFvnG0b.jpg',
        description: 'Cães dálmatas resgatam seus filhotes de uma vilã obcecada por peles.'
    },
    {
        id: 39,
        title: 'The Jungle Book',
        titleBR: 'Mogli: O Menino Lobo',
        year: 1967,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/1BaOMvU5MDKErOMxfAMXOXPpQdP.jpg',
        description: 'Um menino criado por lobos enfrenta o tigre Shere Khan.'
    },
    {
        id: 40,
        title: 'The Aristocats',
        titleBR: 'Aristogatas',
        year: 1970,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/hY67xaHj7hQ74u13sJcJKJb0VTr.jpg',
        description: 'Uma família de gatos aristocratas precisa voltar para Paris.'
    },
    {
        id: 41,
        title: 'Robin Hood',
        titleBR: 'Robin Hood',
        year: 1973,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/yEe0vyziPjKAPZMbsQSemQ2E5JR.jpg',
        description: 'O lendário fora-da-lei que rouba dos ricos para dar aos pobres.'
    },
    {
        id: 42,
        title: 'The Little Mermaid',
        titleBR: 'A Pequena Sereia',
        year: 1989,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/4Nrp3qkVfAA86nwqfh3lNb0Jtj6.jpg',
        description: 'Uma sereia sonha em viver na terra e faz um acordo perigoso.'
    },
    {
        id: 43,
        title: 'Beauty and the Beast',
        titleBR: 'A Bela e a Fera',
        year: 1991,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/eT3WZh4ZdBL1kDLXhCsIhDAPdv8.jpg',
        description: 'Uma jovem descobre o verdadeiro amor com uma fera amaldiçoada.'
    },
    {
        id: 44,
        title: 'Aladdin',
        titleBR: 'Aladdin',
        year: 1992,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/cQvc9N6JiMVKqodjBcMk2NnL5R3.jpg',
        description: 'Um ladrão de rua encontra uma lâmpada mágica.'
    },
    {
        id: 45,
        title: 'The Lion King',
        titleBR: 'O Rei Leão',
        year: 1994,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg',
        description: 'Um jovem leão reclama seu trono após a traição de seu tio.'
    },
    {
        id: 46,
        title: 'Pocahontas',
        titleBR: 'Pocahontas',
        year: 1995,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/abYRjR8Z8Dzzd59TxA8Wt7WGPV0.jpg',
        description: 'Uma princesa indígena busca paz entre seu povo e colonizadores.'
    },
    {
        id: 47,
        title: 'The Hunchback of Notre Dame',
        titleBR: 'O Corcunda de Notre Dame',
        year: 1996,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/syj6MpA7xshrJPPMcAGXPFv9vBY.jpg',
        description: 'Um homem que vive isolado na catedral luta por liberdade e amor.'
    },
    {
        id: 48,
        title: 'Hercules',
        titleBR: 'Hércules',
        year: 1997,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/3Cx9ADNq2SXPF6IPyWB6c5v1cXG.jpg',
        description: 'O filho de Zeus deve provar ser um herói verdadeiro.'
    },
    {
        id: 49,
        title: 'Mulan',
        titleBR: 'Mulan',
        year: 1998,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/kiwKqN3P8GSJmEdYTB9eSh5zxzw.jpg',
        description: 'Uma jovem se disfarça de soldado para salvar seu pai.'
    },
    {
        id: 50,
        title: 'Tarzan',
        titleBR: 'Tarzan',
        year: 1999,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/oRGNhyKqE7NlZvPn09BxlluBNDT.jpg',
        description: 'Um homem criado por gorilas descobre sua verdadeira origem.'
    },
    {
        id: 51,
        title: 'Lilo & Stitch',
        titleBR: 'Lilo & Stitch',
        year: 2002,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/1kJVxCPvIneAjLfFaKC3nTPMrFd.jpg',
        description: 'Uma menina havaiana adota um alienígena e o transforma em família.'
    },
    {
        id: 52,
        title: 'Frozen',
        titleBR: 'Frozen: Uma Aventura Congelante',
        year: 2013,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxrbGxEru.jpg',
        description: 'Uma rainha com poderes de gelo congela seu reino por acidente.'
    },
    {
        id: 53,
        title: 'Big Hero 6',
        titleBR: 'Operação Big Hero',
        year: 2014,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/2mxS4wUimwlLmI1xp6QW6NSU361.jpg',
        description: 'Um prodígio e um robô inflável formam um time de super-heróis.'
    },
    {
        id: 54,
        title: 'Zootopia',
        titleBR: 'Zootopia: Essa Cidade é o Bicho',
        year: 2016,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/hlK0e0wAQ3VLuJcsfIYPvb4JVud.jpg',
        description: 'Uma coelha policial e uma raposa investigam mistérios.'
    },
    {
        id: 55,
        title: 'Moana',
        titleBR: 'Moana: Um Mar de Aventuras',
        year: 2016,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/4YJNVwTYuZqpQ28ynYLKIIZCQN3.jpg',
        description: 'Uma jovem navegadora se aventura pelo oceano com o semideus Maui.'
    },
    {
        id: 56,
        title: 'Frozen 2',
        titleBR: 'Frozen 2',
        year: 2019,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/pjeMs3yqRmFL3giJy4PMXWZTTPa.jpg',
        description: 'Elsa e Anna descobrem a verdade sobre o passado de sua família.'
    },
    {
        id: 57,
        title: 'Encanto',
        titleBR: 'Encanto',
        year: 2021,
        studio: 'Disney',
        imageUrl: 'https://image.tmdb.org/t/p/w500/4j0PNHkMr5ax3IA8tjtxcmPU3QT.jpg',
        description: 'Uma jovem sem poderes mágicos salva a magia de sua família na Colômbia.'
    }
];

// Função para gerar justificativa automática baseada nas estatísticas
export function generateJustification(movie: Movie, wins: number, winRate: number): string {
    const reasons: string[] = [];

    if (movie.studio === 'Pixar') {
        reasons.push('a inovação técnica e emocional característica da Pixar');
    } else {
        reasons.push('a magia e nostalgia que só a Disney pode proporcionar');
    }

    if (movie.year < 1990) {
        reasons.push('ser um clássico atemporal que marcou gerações');
    } else if (movie.year >= 2010) {
        reasons.push('a animação moderna e mensagem contemporânea');
    }

    if (winRate >= 80) {
        reasons.push('uma história que toca profundamente os corações dos espectadores');
    } else if (winRate >= 60) {
        reasons.push('personagens memoráveis e uma narrativa envolvente');
    } else if (winRate >= 40) {
        reasons.push('momentos emocionantes e uma trilha sonora marcante');
    }

    const randomReason = reasons[Math.floor(Math.random() * reasons.length)];

    if (wins >= 10) {
        return `Este filme conquistou ${wins} vitórias impressionantes graças a ${randomReason}. Com uma taxa de aproveitamento de ${winRate.toFixed(1)}%, demonstra seu lugar especial no coração dos fãs.`;
    } else if (wins >= 5) {
        return `Com ${wins} vitórias e ${winRate.toFixed(1)}% de aproveitamento, este filme se destaca por ${randomReason}.`;
    } else if (wins > 0) {
        return `Este filme garantiu ${wins} vitória(s) graças a ${randomReason}.`;
    }

    return `Ainda aguardando suas primeiras vitórias. ${movie.description}`;
}

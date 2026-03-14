# ⚔️ Battle Arena: Disney vs Pixar

Um sistema interativo de batalhas cinematográficas entre as maiores animações da **Disney** e **Pixar**. Participe de um torneio eliminatório (estilo mata-mata), vote nos seus filmes favoritos e ajude a construir o ranking definitivo dos campeões!

---

## 🧐 De que se trata?

Este projeto é uma aplicação web moderna feita para fãs de animação. Ele organiza um torneio completo com as seguintes etapas:
1. **Fase de Grupos/Oitavas**: Filmes são pareados aleatoriamente.
2. **Mata-Mata**: O vencedor avança, o perdedor é eliminado.
3. **Ranking Dinâmico**: Acompanhe o progresso de cada filme.
4. **Pódio Final**: Descubra quem é o grande campeão com base nos seus votos.

A estética é inspirada no estilo **Neon Cyberpunk**, criando uma atmosfera elétrica de competição.

---

## ✨ Funcionalidades

### 🏠 Página Inicial
- Apresentação visual do torneio com estética Neon Cyberpunk
- Estatísticas em tempo real (batalhas realizadas, total de filmes, máximo de vitórias)
- Preview dos filmes participantes
- Navegação intuitiva para desktop e mobile

### ⚔️ Sistema de Batalhas
- Apresentação lado a lado de dois filmes aleatórios
- Exibição de: imagem, nome, ano, estúdio e descrição
- Sistema de votação com feedback visual imediato
- Evita repetição de confrontos já realizados
- Animações fluidas de entrada e saída

### 🏆 Ranking Dinâmico
- Tabela ordenada por número de vitórias
- Taxa de aproveitamento (vitórias ÷ batalhas)
- Visualização responsiva (tabela no desktop, cards no mobile)
- Indicadores visuais com barras de progresso animadas

### 🎖️ Pódio Final
- Top 3 com destaque visual diferenciado
- 🥇 1º lugar: imagem grande, posição central
- 🥈 2º lugar: imagem média
- 🥉 3º lugar: imagem menor
- Justificativas automáticas para os vencedores
- Estatísticas detalhadas

## 🎨 Design

O sistema utiliza uma estética **Neon Cyberpunk** com:

- **Paleta de cores:**
  - Fundo escuro: `#0a0e27`
  - Neon Azul (Pixar): `#00D9FF`
  - Neon Rosa (Disney): `#FF006E`
  - Amarelo: `#FFBE0B`
  - Roxo: `#8338EC`

- **Tipografia:**
  - Display: Space Mono (números e títulos)
  - Body: Poppins (textos)

- **Efeitos:**
  - Bordas neon pulsantes
  - Efeito de glow ao hover
  - Animações de transição suaves
  - Animações de entrada com stagger

## 🛠️ Tecnologias

| Tecnologia | Uso |
|------------|-----|
| React 19 | Interface de usuário |
| TypeScript | Tipagem estática |
| Vite | Build tool e dev server |
| TailwindCSS 4 | Estilização |
| Framer Motion | Animações |
| Wouter | Roteamento |
| Lucide React | Ícones |
| TMDB API | Imagens dos filmes |
| localStorage | Persistência de dados |

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ 
- pnpm (recomendado) ou npm

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/disney-pixar-battle.git

# 2. Entre na pasta do projeto
cd disney-pixar-battle

# 3. Instale as dependências
pnpm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

---

## 🖼️ Imagens e Licenciamento

Para evitar problemas de licenciamento (conforme solicitado pelo usuário), este projeto adota as seguintes práticas:

1. **TMDB API**: As imagens são carregadas via TMDB para demonstração.
2. **Fallback Automático**: Se uma imagem falhar ou for removida, o sistema usa um placeholder genérico estilizado.
3. **Uso Educativo/Portfólio**: Este projeto é destinado a fins de demonstração.
4. **Substituição Fácil**: Você pode alterar as imagens no arquivo `client/src/lib/moviesData.ts` para qualquer URL de imagem gratuita (CC0) ou gerada por IA.

> [!IMPORTANT]
> Se você pretende hospedar este site publicamente, certifique-se de usar imagens de domínio público ou substitua os pôsteres originais por ilustrações genéricas.

## 📁 Estrutura do Projeto

```
disney-pixar-battle/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BattleArena.tsx    # Arena de batalhas
│   │   │   ├── MovieCard.tsx      # Card de filme
│   │   │   ├── Podium.tsx         # Pódio final
│   │   │   ├── RankingTable.tsx   # Tabela de ranking
│   │   │   └── ui/                # Componentes UI base
│   │   ├── hooks/
│   │   │   └── useBattleSystem.ts # Lógica de batalhas
│   │   ├── lib/
│   │   │   └── moviesData.ts      # Dados dos 57 filmes
│   │   ├── pages/
│   │   │   └── Home.tsx           # Página principal
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx   # Contexto de tema
│   │   ├── App.tsx                # Componente raiz
│   │   ├── index.css              # Estilos globais
│   │   └── main.tsx               # Ponto de entrada
│   └── index.html                 # HTML base
├── package.json
└── README.md
```

## 🎯 Fluxo de Funcionamento

```
┌─────────────────────────────────────────────────────────────┐
│                     PÁGINA INICIAL                          │
│  • Apresentação do torneio                                  │
│  • Estatísticas gerais                                      │
│  • Botões: "Iniciar Batalhas" / "Ver Pódio"                │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    ARENA DE BATALHA                         │
│  ┌─────────┐           VS           ┌─────────┐            │
│  │ Filme A │         ⚔️           │ Filme B │            │
│  │ [Votar] │                       │ [Votar] │            │
│  └─────────┘                       └─────────┘            │
│                                                            │
│  Ao votar:                                                 │
│  1. Vencedor recebe +1 vitória                            │
│  2. Batalha salva no histórico (localStorage)             │
│  3. Nova batalha gerada automaticamente                   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                       RANKING                               │
│  #  │ Filme          │ Vitórias │ Batalhas │ Taxa        │
│  🥇 │ O Rei Leão     │    15    │    20    │ 75.0%       │
│  🥈 │ Toy Story      │    12    │    18    │ 66.7%       │
│  🥉 │ Up             │    10    │    15    │ 66.7%       │
│  ...                                                       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                       PÓDIO FINAL                           │
│                                                            │
│           ┌───────────┐                                    │
│           │    🥇     │                                    │
│    ┌──────┤  1º LUGAR ├──────┐                            │
│    │ 🥈   └───────────┘  🥉  │                            │
│    │ 2º                   3º │                            │
│    └──────────────────────────┘                            │
│                                                            │
│  Justificativa automática para cada vencedor               │
│  Estatísticas detalhadas                                   │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Publicação

### GitHub Pages

```bash
# 1. Build do projeto
pnpm build

# 2. Adicione ao vite.config.ts
export default defineConfig({
  base: '/disney-pixar-battle/',
  // ...
})

# 3. Deploy com gh-pages
pnpm add -D gh-pages
npx gh-pages -d dist
```

### Vercel (Recomendado)

1. Conecte seu repositório GitHub à Vercel
2. Configure:
   - Framework: Vite
   - Build Command: `pnpm build`
   - Output Directory: `dist`
3. Deploy automático a cada push!

### Netlify

1. Conecte seu repositório
2. Build Command: `pnpm build`
3. Publish Directory: `dist`
4. Deploy!

## 📊 Base de Dados

O sistema inclui **57 filmes** de animação:

### Pixar (28 filmes)
- Toy Story (1, 2, 3, 4)
- Vida de Inseto, Monstros S.A., Procurando Nemo
- Os Incríveis (1, 2)
- Carros (1, 2, 3)
- Ratatouille, WALL-E, Up
- Valente, Universidade Monstros
- Divertida Mente (1, 2)
- O Bom Dinossauro, Procurando Dory
- Viva, Dois Irmãos, Soul
- Luca, Red, Lightyear, Elementos

### Disney (29 filmes)
- Branca de Neve, Pinóquio, Fantasia
- Dumbo, Bambi, Cinderela
- Alice, Peter Pan, A Bela Adormecida
- 101 Dálmatas, Mogli, Aristogatas
- Robin Hood, A Pequena Sereia
- A Bela e a Fera, Aladdin, O Rei Leão
- Pocahontas, Corcunda, Hércules
- Mulan, Tarzan, Lilo & Stitch
- Frozen (1, 2), Big Hero 6
- Zootopia, Moana, Encanto

## 🔧 Scripts Disponíveis

```bash
pnpm dev      # Inicia servidor de desenvolvimento
pnpm build    # Build de produção
pnpm preview  # Preview do build
pnpm check    # Verifica tipos TypeScript
pnpm format   # Formata código com Prettier
```

## 📝 Licença

MIT License - sinta-se à vontade para usar e modificar!

---

Desenvolvido com ❤️ para fãs de Disney e Pixar

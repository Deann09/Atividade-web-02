const CATALOG = [
  {
    "id": "interstellar",
    "title": "Interestelar",
    "kind": "movie",
    "year": 2014,
    "genres": [
      "Ficção científica",
      "Drama",
      "Aventura"
    ],
    "rating": "8.7",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    "fallback": "img/interstellar.svg",
    "description": "Uma missão além das estrelas pode ser a última esperança da humanidade."
  },
  {
    "id": "fight-club",
    "title": "Clube da Luta",
    "kind": "movie",
    "year": 1999,
    "genres": [
      "Drama",
      "Suspense"
    ],
    "rating": "8.8",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg",
    "fallback": "img/fight-club.svg",
    "description": "Um homem conhece um sujeito carismático e entra em um clube clandestino."
  },
  {
    "id": "cars",
    "title": "Carros",
    "kind": "movie",
    "year": 2006,
    "genres": [
      "Animação",
      "Comédia",
      "Aventura"
    ],
    "rating": "7.2",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/abW5AzHDaIK1n9C36VdAeOwORRA.jpg",
    "fallback": "img/cars.svg",
    "description": "Um carro de corrida aprende que a vida é mais do que vencer."
  },
  {
    "id": "maze-runner",
    "title": "Maze Runner: Correr ou Morrer",
    "kind": "movie",
    "year": 2014,
    "genres": [
      "Ação",
      "Ficção científica",
      "Suspense"
    ],
    "rating": "6.8",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/ode14q7WtDugFDp78fo9lCsmay9.jpg",
    "fallback": "img/maze-runner.svg",
    "description": "Sem memória, um jovem precisa descobrir como escapar de um labirinto."
  },
  {
    "id": "get-out",
    "title": "Corra!",
    "kind": "movie",
    "year": 2017,
    "genres": [
      "Suspense",
      "Terror"
    ],
    "rating": "7.8",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg",
    "fallback": "img/get-out.svg",
    "description": "Uma visita aparentemente comum revela situações inquietantes."
  },
  {
    "id": "el-camino",
    "title": "El Camino: A Breaking Bad Film",
    "kind": "movie",
    "year": 2019,
    "genres": [
      "Drama",
      "Crime"
    ],
    "rating": "7.3",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/ePXuKdXZuJx8hHMNr2yM4jY2L7Z.jpg",
    "fallback": "img/el-camino.svg",
    "description": "Jesse Pinkman tenta encontrar um caminho para recomeçar."
  },
  {
    "id": "spider-verse",
    "title": "Homem-Aranha: Através do Aranhaverso",
    "kind": "movie",
    "year": 2023,
    "genres": [
      "Animação",
      "Ação",
      "Aventura"
    ],
    "rating": "8.6",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    "fallback": "img/spider-verse.svg",
    "description": "Miles Morales atravessa dimensões e encontra outros heróis-aranha."
  },
  {
    "id": "dune-two",
    "title": "Duna: Parte Dois",
    "kind": "movie",
    "year": 2024,
    "genres": [
      "Ficção científica",
      "Aventura",
      "Drama"
    ],
    "rating": "8.5",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    "fallback": "img/dune-two.svg",
    "description": "Paul Atreides enfrenta escolhas que podem mudar o destino do universo."
  },
  {
    "id": "top-gun",
    "title": "Top Gun: Maverick",
    "kind": "movie",
    "year": 2022,
    "genres": [
      "Ação",
      "Drama"
    ],
    "rating": "8.2",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    "fallback": "img/top-gun.svg",
    "description": "Um piloto experiente treina uma nova geração para uma missão especial."
  },
  {
    "id": "inside-out-2",
    "title": "Divertida Mente 2",
    "kind": "movie",
    "year": 2024,
    "genres": [
      "Animação",
      "Comédia"
    ],
    "rating": "7.6",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    "fallback": "img/inside-out-2.svg",
    "description": "Novas emoções chegam quando Riley entra na adolescência."
  },
  {
    "id": "john-wick",
    "title": "John Wick",
    "kind": "movie",
    "year": 2014,
    "genres": [
      "Ação",
      "Thriller"
    ],
    "rating": "7.4",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    "fallback": "img/john-wick.svg",
    "description": "Um antigo assassino volta a cruzar o caminho de seu passado."
  },
  {
    "id": "paddington",
    "title": "As Aventuras de Paddington",
    "kind": "movie",
    "year": 2014,
    "genres": [
      "Comédia",
      "Aventura"
    ],
    "rating": "7.3",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/1OJ9vkD5xPt3skC6KguyXAgagRZ.jpg",
    "fallback": "img/paddington.svg",
    "description": "Um urso gentil encontra um novo lar em Londres."
  },
  {
    "id": "breaking-bad",
    "title": "Breaking Bad",
    "kind": "series",
    "year": 2008,
    "genres": [
      "Drama",
      "Crime",
      "Suspense"
    ],
    "rating": "9.5",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    "fallback": "img/breaking-bad.svg",
    "description": "Um professor de química toma decisões extremas após uma notícia que muda sua vida."
  },
  {
    "id": "better-call-saul",
    "title": "Better Call Saul",
    "kind": "series",
    "year": 2015,
    "genres": [
      "Drama",
      "Crime"
    ],
    "rating": "8.9",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg",
    "fallback": "img/better-call-saul.svg",
    "description": "Acompanhe a transformação de Jimmy McGill em um advogado nada convencional."
  },
  {
    "id": "supernatural",
    "title": "Supernatural",
    "kind": "series",
    "year": 2005,
    "genres": [
      "Drama",
      "Fantasia",
      "Suspense"
    ],
    "rating": "8.4",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/KoYWXbnYuS3b0GyQPkbuexlVK9.jpg",
    "fallback": "img/supernatural.svg",
    "description": "Dois irmãos percorrem estradas investigando mistérios sobrenaturais."
  },
  {
    "id": "rick-morty",
    "title": "Rick and Morty",
    "kind": "series",
    "year": 2013,
    "genres": [
      "Animação",
      "Ficção científica",
      "Comédia"
    ],
    "rating": "9.0",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/gdIrmf2DdY5mgN6ycVP0XlzKzbE.jpg",
    "fallback": "img/rick-morty.svg",
    "description": "Um cientista e seu neto vivem aventuras absurdas por universos diferentes."
  },
  {
    "id": "midnight-gospel",
    "title": "The Midnight Gospel",
    "kind": "series",
    "year": 2020,
    "genres": [
      "Animação",
      "Ficção científica",
      "Comédia"
    ],
    "rating": "8.2",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://resizing.flixster.com/ZdgniublR0lXATkOuUgAJR6v2Qw%3D/ems.cHJkLWVtcy1hc3NldHMvdHZzZXJpZXMvUlRUVjY5NzQxNi53ZWJw",
    "fallback": "img/midnight-gospel.svg",
    "description": "Viagens fantásticas dão espaço a conversas profundas sobre a existência."
  },
  {
    "id": "stranger-things",
    "title": "Stranger Things",
    "kind": "series",
    "year": 2016,
    "genres": [
      "Ficção científica",
      "Drama",
      "Fantasia"
    ],
    "rating": "8.6",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    "fallback": "img/stranger-things.svg",
    "description": "O desaparecimento de um garoto revela acontecimentos misteriosos."
  },
  {
    "id": "wandinha",
    "title": "Wandinha",
    "kind": "series",
    "year": 2022,
    "genres": [
      "Comédia",
      "Fantasia",
      "Suspense"
    ],
    "rating": "8.0",
    "age": "Classificação indicativa variável",
    "duration": "Consulte os detalhes",
    "poster": "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
    "fallback": "img/wandinha.svg",
    "description": "Wandinha investiga mistérios em uma escola cheia de segredos."
  }
];

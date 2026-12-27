// Os quatro indicadores, pela ordem em que aparecem na barra superior.
export const nomesIndicadores = {
  energia: 'Energia',
  pressao: 'Pressão',
  preparacao: 'Preparação',
  apoio: 'Apoio social',
}

// Valores com que a partida começa, conforme o perfil HEXAD dominante.
// São os do guião (tabela «Valores iniciais por perfil dominante»).
export const valoresIniciais = {
  achiever: { energia: 75, pressao: 35, preparacao: 35, apoio: 25 },
  socializer: { energia: 74, pressao: 34, preparacao: 26, apoio: 34 },
  freeSpirit: { energia: 85, pressao: 33, preparacao: 24, apoio: 24 },
  philanthropist: { energia: 76, pressao: 36, preparacao: 28, apoio: 32 },
  player: { energia: 81, pressao: 37, preparacao: 29, apoio: 27 },
  disruptor: { energia: 78, pressao: 38, preparacao: 32, apoio: 28 },
}

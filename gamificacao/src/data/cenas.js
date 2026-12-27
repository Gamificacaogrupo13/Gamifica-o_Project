// Os dados narrativos estão separados do estado da partida.
// Os efeitos são valores provisórios e podem ser revistos no GDD.
export const cenas = {
  convite: {
    id: 'convite',
    capitulo: 1,
    local: 'Pátio',
    cenario: 'Patio',
    personagem: 'mariana',
    expressao: 'contente',
    dialogo: 'Claro! E tu, vens almoçar connosco?',
    opcoes: [
      {
        id: 'almoco',
        texto: 'Ir almoçar com a Mariana e o Tiago.',
        proximaCena: 'cantina',
        registo: 'primeiraEscolha',
        efeitos: {
          indicadores: { energia: -8, pressao: 6, apoio: 8 },
          relacoes: { mariana: 1, tiago: 1 },
        },
      },
      {
        id: 'matricula',
        texto: 'Ir tratar da matrícula nos Serviços Académicos.',
        proximaCena: 'servicos',
        registo: 'primeiraEscolha',
        efeitos: {
          indicadores: { energia: -3, pressao: -6 },
          relacoes: {},
        },
      },
    ],
  },
  cantina: {
    id: 'cantina',
    capitulo: 1,
    local: 'Cantina universitária',
    cenario: 'Cantina',
    personagem: 'tiago',
    expressao: 'contente',
    dialogo: 'Boa escolha! Há muito tempo para conhecer o campus. A Mariana guarda-nos uma mesa.',
    opcoes: [{ id: 'dia2', texto: 'Avançar para o dia seguinte', proximaCena: 'diaSeguinte' }],
  },
  servicos: {
    id: 'servicos',
    capitulo: 1,
    local: 'Serviços académicos',
    cenario: 'Servicos',
    personagem: null,
    dialogo: 'Decides tratar primeiro da matrícula. A fila demora, mas sais com a situação resolvida.',
    opcoes: [{ id: 'dia2', texto: 'Avançar para o dia seguinte', proximaCena: 'diaSeguinte' }],
  },
  diaSeguinte: {
    id: 'diaSeguinte',
    capitulo: 1,
    local: 'Átrio da universidade · Dia seguinte',
    cenario: 'Patio',
    personagem: 'mariana',
    expressao: 'neutra',
    dialogo: {
      almoco: 'Ontem foi divertido! Hoje sentas-te connosco outra vez?',
      matricula: 'Ontem não conseguiste vir almoçar. Ficou tudo resolvido na matrícula?',
      default: 'Bom dia! Preparado para mais um dia?',
    },
    opcoes: [],
  },
}

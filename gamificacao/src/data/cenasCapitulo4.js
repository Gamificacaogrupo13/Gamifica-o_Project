// Cenas do Capítulo 4. O formato está explicado em cenas.js.

export const cenasCapitulo4 = {
  // Cena 1 · Cinco meses depois
  cincoMesesDepois: {
    id: 'cincoMesesDepois',
    capitulo: 4,
    cenario: 'Fim_tarde',
    passagem: { momento: 'Cinco meses depois…', local: 'Capítulo 4 · Junho' },
    calendario: 'Junho',
    falas: [
      { texto: 'O segundo semestre passou mais depressa do que esperavas.' },
      { texto: 'Os corredores que antes pareciam todos iguais tornaram-se familiares.' },
      { texto: 'Já sabes onde encontrar cada sala, a que horas a cantina fica cheia e quais são as melhores mesas para estudar.' },
      { texto: 'Hoje, pela última vez neste ano letivo, preparas-te para assistir a uma aula.' },
    ],
    proximaCena: 'ultimaAula',
  },

  // Cena 1 · Como passou tão depressa?
  ultimaAula: {
    id: 'ultimaAula',
    capitulo: 4,
    cenario: 'Sala_aula',
    passagem: { momento: 'Último dia de aulas', local: 'Sala de aula' },
    falas: [
      { texto: 'Quando entras na sala, encontras a Mariana e o Tiago nos lugares habituais.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Hoje até cheguei antes de ti.' },
      { quem: 'protagonista', texto: 'Demorou um ano, mas conseguiste.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Vocês têm noção de que esta é a nossa última aula do primeiro ano?' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'Espera… já sobrevivemos a um terço do curso?' },
      { quem: 'mariana', expressao: 'contente', texto: 'Ainda faltam os exames. Não te entusiasmes.' },
      { texto: 'Enquanto procuras uma folha na mochila, encontras um papel dobrado no fundo de uma pasta.' },
      { tipo: 'pensamento', texto: 'O que é isto?' },
      { texto: 'Desdobras a folha. É o esboço da aplicação que desenvolveram no primeiro trabalho de grupo, durante a primeira semana de aulas.' },
      { quem: 'protagonista', texto: 'Olhem o que encontrei.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Não acredito que ainda tens isso!' },
      { quem: 'tiago', expressao: 'contente', texto: 'A nossa primeira grande criação.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Lembro-me de estarmos ali os três sem saber muito bem o que fazer.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Portanto, algumas coisas não mudaram.' },
      { texto: 'Voltas a olhar para o desenho.' },
      {
        tipo: 'pensamento',
        texto: {
          pressao: 'Na altura, a minha maior preocupação era encontrar a sala certa.',
          energia: 'Já nem me lembro da última vez que tive tanta vontade de começar uma coisa nova.',
          // Só nesta cena é que o apoio social tem de chegar a 70.
          apoioMuitoAlto: 'Naquele dia, ainda nem sabia que estas duas pessoas iam fazer tanta diferença na minha vida.',
          preparacao: 'É estranho pensar que, há uns meses, nem sabia por onde começar.',
          equilibrado: 'Se pudesse voltar àquele dia, teria tanta coisa para contar.',
        },
      },
    ],
  },
}

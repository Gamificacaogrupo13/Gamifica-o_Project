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
    proximaCena: 'balanco',
  },

  // Cena 2 · O que ficou deste ano
  balanco: {
    id: 'balanco',
    capitulo: 4,
    cenario: 'Quarto',
    passagem: { momento: 'Algumas semanas depois…', local: 'Julho · Quarto' },
    fazerBalanco: true,
    falas: [
      { texto: 'O último exame terminou e o teu primeiro ano universitário chegou finalmente ao fim.' },
      { texto: 'Enquanto arrumas o quarto, começas a recordar alguns dos momentos que marcaram estes últimos meses.' },

      // 1 · Percurso académico
      {
        texto: {
          decisao: 'percursoAcademico',
          elevado: 'Terminaste o ano com resultados dos quais te podes orgulhar. Algumas das avaliações que mais receavas acabaram por correr melhor do que esperavas.',
          intermedio: 'Nem todas as avaliações correram como gostarias, mas foste encontrando formas de ultrapassar as dificuldades.',
          baixo: 'Ficaram algumas dificuldades académicas por ultrapassar. Vais precisar de repensar a forma como organizas o próximo ano.',
        },
      },

      // 2 · Bem-estar emocional
      {
        texto: {
          decisao: 'bemEstar',
          equilibrio: 'Conseguiste encontrar algum equilíbrio entre as responsabilidades académicas e o tempo que reservaste para ti.',
          cansaco: 'Chegaste ao fim do ano com uma sensação de cansaço que já te acompanhava há vários meses.',
          altosEBaixos: 'Houve momentos em que conseguiste gerir tudo e outros em que sentiste que estavas a chegar ao teu limite.',
        },
      },

      // 3 · Relações sociais, com apoio de 55 ou mais
      { se: { decisao: 'amizades', opcao: 'proximas' }, tipo: 'aviso', titulo: 'Grupo — Os sobreviventes' },
      { se: { decisao: 'amizades', opcao: 'proximas' }, quem: 'tiago', expressao: 'contente', texto: 'Então, quando é que combinamos alguma coisa? Não me digam que agora só vos vejo em setembro.' },
      { se: { decisao: 'amizades', opcao: 'proximas' }, quem: 'mariana', expressao: 'contente', texto: 'Desta vez sem computadores, por favor.' },
      { se: { decisao: 'amizades', opcao: 'proximas' }, tipo: 'pensamento', texto: 'Entrei aqui sem conhecer ninguém. Agora custa-me imaginar este ano sem estes dois.' },

      // 3 · Relações sociais, com apoio abaixo de 55
      { se: { decisao: 'amizades', opcao: 'distantes' }, texto: 'Percorres algumas das conversas que tiveste ao longo do ano.' },
      { se: { decisao: 'amizades', opcao: 'distantes' }, texto: 'Muitas começaram com trabalhos de grupo e terminaram assim que foram entregues.' },
      { se: { decisao: 'amizades', opcao: 'distantes' }, tipo: 'pensamento', texto: 'Talvez para o ano consiga reservar mais tempo para conhecer melhor as pessoas.' },

      // 4 · Recordações das decisões do Capítulo 3
      {
        texto: {
          decisao: 'noiteLivre',
          amigos: 'Recebes uma fotografia do reencontro que combinaste com os teus antigos amigos.',
          desenhar: 'Encontras o caderno de desenhos, com várias páginas entretanto preenchidas.',
          semestre: 'Recordas a satisfação de teres começado o semestre com as tarefas organizadas.',
        },
      },
      { se: { decisao: 'apoiarMariana', opcao: 'gabinete' }, texto: 'A Mariana conta-te que decidiu procurar acompanhamento.' },
      { se: { decisao: 'apoiarMariana', opcao: 'partilhar' }, texto: 'A Mariana e o Tiago mostram maior abertura para falar sobre aquilo que sentem.' },
      { se: { decisao: 'chamadaMae', opcao: 'expectativas' }, texto: 'Recebes uma mensagem da tua mãe. Pergunta como estás antes de perguntar pelas notas.' },
    ],
    proximaCena: 'final',
  },

  // Cena 2 · Os quatro finais. As condições estão em avaliacao.js.
  final: {
    id: 'final',
    capitulo: 4,
    cenario: 'Quarto',
    falas: [
      { se: { decisao: 'final', opcao: 'equilibrio' }, tipo: 'aviso', titulo: 'Encontrar o equilíbrio', texto: 'Aprendeste que havia espaço para estudar, descansar, conhecer pessoas e continuar a fazer aquilo de que gostavas.' },
      { se: { decisao: 'final', opcao: 'precoDosResultados' }, tipo: 'aviso', titulo: 'O preço dos resultados', texto: 'Conseguir os resultados que querias trouxe-te satisfação. Mas, quando olhas para tudo aquilo de que abdicaste, perguntas-te se conseguirias ter feito algumas coisas de outra forma.' },
      { se: { decisao: 'final', opcao: 'recuperacao' }, tipo: 'aviso', titulo: 'O preço dos resultados', texto: 'Conseguiste alcançar muitos dos resultados que pretendias. Mas também houve noites demasiado curtas, momentos em que duvidaste de ti e dias em que parecia impossível chegar a tudo.' },
      { se: { decisao: 'final', opcao: 'recuperacao' }, tipo: 'aviso', titulo: 'O preço dos resultados', texto: 'Entretanto, foste aprendendo a abrandar. Talvez, no próximo ano, não precises de chegar tão perto do teu limite para perceberes que também mereces descansar.' },
      { se: { decisao: 'final', opcao: 'maisDoQueNotas' }, tipo: 'aviso', titulo: 'Mais do que notas', texto: 'O ano ficou aquém das tuas expectativas académicas. Ainda assim, construíste relações importantes e descobriste pessoas com quem podes contar para enfrentar o que ficou por resolver.' },
      { se: { decisao: 'final', opcao: 'umPassoDeCadaVez' }, tipo: 'aviso', titulo: 'Um passo de cada vez', texto: 'Este ano foi mais difícil do que imaginavas. Algumas dificuldades continuam presentes, mas o próximo capítulo do teu percurso ainda está por escrever.' },
    ],
    proximaCena: 'mensagemPassado',
  },

  // Cena 3 · Uma mensagem para o passado
  mensagemPassado: {
    id: 'mensagemPassado',
    capitulo: 4,
    cenario: 'Sala_aula',
    passagem: { momento: 'Uma mensagem para o passado', local: 'Sala de aula do primeiro dia' },
    falas: [
      { texto: 'Passou quase um ano desde que entraste pela primeira vez nesta sala.' },
      { texto: 'Pelo caminho, conheceste pessoas, enfrentaste dificuldades, tomaste decisões e viveste momentos que, naquela altura, ainda não conseguias imaginar.' },
      { texto: 'Nem tudo correu como esperavas. Houve momentos de dúvida, de cansaço e, talvez, até de vontade de desistir.' },
      { texto: 'Mas chegaste até aqui.' },
      { texto: 'Apesar de esta história ser fictícia, muitas das situações que viveste ao longo deste jogo fazem parte da realidade de muitos estudantes universitários.' },
      { texto: 'A pressão para alcançar bons resultados, o medo de falhar, a dificuldade em conciliar a vida académica com a vida pessoal e a sensação de que todos à nossa volta estão a conseguir, menos nós.' },
      { texto: 'Talvez te tenhas identificado com algumas destas situações. Talvez tenhas reconhecido alguém que conheces.' },
      { texto: 'Por isso, antes de terminares esta experiência, queremos que tires um momento para pensar em ti e no teu próprio percurso.' },
      { tipo: 'mensagem' },
    ],
    proximaCena: 'mural',
  },

  // Cena 3 · O mural, onde o jogo termina
  mural: {
    id: 'mural',
    capitulo: 4,
    cenario: 'Sala_aula',
    falas: [{ tipo: 'mural' }],
  },
}

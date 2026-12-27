// Os dados narrativos estão separados do estado da partida.
//
// Cada cena tem uma lista de falas, que avançam uma a uma:
//   quem       'mariana', 'tiago' ou 'protagonista'. Sem "quem", é um texto de situação.
//   expressao  neutra, contente, surpresa, pensativa ou desanimo (só Mariana e Tiago)
//   tipo       'pensamento', 'aviso' ou 'escolha'. Nas falas normais não é preciso.
//   titulo     título do aviso, pergunta da escolha ou nome de quem fala sem ter
//              avatar (nesse caso, com tipo 'fala', como a funcionária)
// Dentro dos textos, {nome} é trocado pelo nome do jogador.
//
// Com "passagem", a cena começa com uma transição que mostra o momento e o local.
// Usa-se quando muda o sítio ou passa tempo.
//
// No fim das falas, a cena mostra as "opcoes" ou segue para a "proximaCena".
export const cenas = {
  // P0 · Primeiro dia
  primeiroDia: {
    id: 'primeiroDia',
    capitulo: 1,
    cenario: 'Sala_aula',
    passagem: { momento: 'Primeiro dia', local: 'Semana 1 · Sala de aula' },
    falas: [
      { texto: 'É o teu primeiro dia na universidade. Faltam cinco minutos para a primeira aula. Já escolheste um lugar e pousaste a mochila na cadeira ao lado. À tua volta, toda a gente parece conhecer alguém.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Está aqui alguém?' },
      { quem: 'protagonista', texto: 'Não, está livre. Espera, já tiro a mochila.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Sou a Mariana. E tu?' },
      { quem: 'protagonista', texto: '{nome}.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Ainda bem que cheguei à sala certa. Estive dez minutos à espera no piso de cima.' },
      { quem: 'protagonista', texto: 'Eu vim atrás de um rapaz que parecia saber o caminho.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'E sabia?' },
      { quem: 'protagonista', texto: 'Estamos prestes a descobrir.' },
    ],
    proximaCena: 'canetaSala',
  },

  // P1 · A caneta emprestada (durante a aula)
  canetaSala: {
    id: 'canetaSala',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'tiago', expressao: 'neutra', texto: 'Desculpa, tens uma caneta que me emprestes?' },
      { quem: 'protagonista', texto: 'Sim, toma.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Obrigado!' },
    ],
    proximaCena: 'canetaPatio',
  },

  // P1 · A caneta emprestada (no fim da aula)
  canetaPatio: {
    id: 'canetaPatio',
    capitulo: 1,
    cenario: 'Patio',
    passagem: { momento: 'No fim da aula', local: 'Pátio' },
    falas: [
      { quem: 'tiago', expressao: 'surpresa', texto: 'Olha, a tua caneta! Já ia no meu bolso.' },
      { quem: 'protagonista', texto: 'Já nem me lembrava dela.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Sou o Tiago, já agora.' },
      { quem: 'protagonista', texto: '{nome}. E esta é a Mariana.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Olá! Olha, por acaso sabes onde fica a cantina?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Não, mas se descobrirem, posso ir convosco?' },
    ],
    proximaCena: 'convite',
  },

  // D1 · Almoço ou matrícula
  convite: {
    id: 'convite',
    capitulo: 1,
    cenario: 'Patio',
    falas: [
      { quem: 'mariana', expressao: 'contente', texto: 'Claro! E tu, vens almoçar connosco?' },
      { texto: 'Estás prestes a aceitar o convite quando reparas numa notificação que recebeste durante a aula.' },
      {
        tipo: 'aviso',
        titulo: 'Serviços Académicos — Matrícula pendente',
        texto: 'Para concluir a tua matrícula, deverás apresentar o original do certificado de habilitações nos Serviços Académicos até amanhã às 12h00.\n\nHorário de atendimento\nHoje, até às 13h00.\nAmanhã, a partir das 8h30.',
      },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Está tudo bem?' },
      { quem: 'protagonista', texto: 'Sim, sim. Pensava que já tinha a matrícula feita, mas afinal ainda tenho de entregar um documento.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Tens isso contigo?' },
      { quem: 'protagonista', texto: 'Tenho, por acaso até trouxe a pasta.' },
      { texto: 'Olhas para as horas. São 12h26 e os Serviços Académicos fecham às 13h00. Amanhã tens aula às nove.' },
      { tipo: 'pensamento', texto: 'Se deixar isto para amanhã e apanhar fila, ainda chego tarde à aula… Mas também gostava de ir almoçar com eles. Finalmente conheci alguém.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'almoco',
        texto: 'Ir almoçar com a Mariana e o Tiago.',
        proximaCena: 'idaAlmoco',
        registo: 'primeiraEscolha',
        efeitos: {
          indicadores: { energia: -8, pressao: 6, apoio: 8 },
          relacoes: { mariana: 1, tiago: 1 },
        },
      },
      {
        id: 'matricula',
        texto: 'Ir tratar da matrícula nos Serviços Académicos.',
        proximaCena: 'despedida',
        registo: 'primeiraEscolha',
        efeitos: {
          indicadores: { energia: -3, pressao: -6 },
          relacoes: {},
        },
      },
    ],
  },

  // L1 · Caminho do almoço
  idaAlmoco: {
    id: 'idaAlmoco',
    capitulo: 1,
    cenario: 'Patio',
    falas: [
      { quem: 'protagonista', texto: 'Vou convosco. Amanhã venho mais cedo e trato disso.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Boa! Então, quem é que sabe o caminho?' },
    ],
    proximaCena: 'cantina',
  },

  // L1 · Almoço com a Mariana e o Tiago
  cantina: {
    id: 'cantina',
    capitulo: 1,
    cenario: 'Cantina',
    passagem: { momento: '12h42', local: 'Cantina' },
    falas: [
      { texto: 'Depois de uma volta desnecessária ao edifício, encontram a cantina. A Mariana arranja lugar numa mesa comprida, junto à janela.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Olha, vocês já se conheciam antes de virem para cá?' },
      { quem: 'protagonista', texto: 'Eu e a Mariana? Conhecemo-nos hoje. Porquê?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Quando entrei na sala, já estavam na conversa. Pensei que vinham da mesma escola.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Da mesma escola? Eu dei duas voltas à sala antes de lhe perguntar se me podia sentar.' },
      { quem: 'protagonista', texto: 'Eu vi! Pensei que estavas à procura de alguém.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Estava a ganhar coragem. Parecias mesmo com muita coisa para fazer no telemóvel.' },
      { quem: 'protagonista', texto: 'Estava a apagar fotografias repetidas.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Então ainda bem que me faltou a caneta.' },
      { texto: 'A conversa passa para os professores, os horários e a quantidade de escadas que subiram para encontrar a sala. Quando voltas a olhar para o telemóvel, são 13h08. Os Serviços Académicos já fecharam.' },
      { quem: 'protagonista', texto: 'Amanhã tenho mesmo de estar lá às oito e meia.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Dá-me o teu número. Se te atrasares, mando-te a sala. Hoje já me perdi o suficiente pelos três.' },
      { quem: 'tiago', expressao: 'contente', texto: 'E se criássemos um grupo com os três?' },
    ],
    proximaCena: 'noiteAlmoco',
  },

  // L1 · Nessa noite
  noiteAlmoco: {
    id: 'noiteAlmoco',
    capitulo: 1,
    cenario: 'Quarto',
    passagem: { momento: 'Nessa noite', local: 'Quarto' },
    falas: [
      { texto: 'Pões o despertador para as sete e deixas a pasta com o certificado junto à porta. Antes de pousares o telemóvel, chega uma mensagem.' },
      { tipo: 'aviso', titulo: 'Tiago · Grupo', texto: '«Amanhã almoçamos juntos outra vez?»' },
      { tipo: 'pensamento', texto: 'Até que não correu assim tão mal.' },
    ],
    proximaCena: 'servicosManha',
  },

  // L1 · Matrícula no dia seguinte
  servicosManha: {
    id: 'servicosManha',
    capitulo: 1,
    cenario: 'Servicos',
    passagem: { momento: 'Dia seguinte, 8h52', local: 'Serviços Académicos' },
    falas: [
      { texto: 'Chegaste antes da abertura e já havia fila. Quando finalmente guardas o certificado, a matrícula está confirmada. Faltam oito minutos para a aula e ainda tens de atravessar o pátio.' },
      { texto: 'O telemóvel vibra. É uma fotografia enviada pela Mariana. Reconheces a sala. Na cadeira ao lado dela está a mochila que ontem trazia às costas.' },
      { tipo: 'aviso', titulo: 'Mariana · Mensagem', texto: '«Hoje guardei-te eu o lugar.»' },
    ],
    // Falta a D2 (primeiro trabalho de grupo): será a proximaCena.
  },

  // S1 · Caminho da matrícula: a despedida
  despedida: {
    id: 'despedida',
    capitulo: 1,
    cenario: 'Patio',
    falas: [
      { quem: 'protagonista', texto: 'Acho que vou tratar disto primeiro. Prefiro não deixar para amanhã.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Sim, fazes bem! Então vemo-nos amanhã?' },
      { quem: 'protagonista', texto: 'Sim, até amanhã!' },
      { quem: 'tiago', expressao: 'contente', texto: 'Boa sorte com isso!' },
      { texto: 'Enquanto os dois se afastam, consultas o mapa da universidade à procura dos Serviços Académicos.' },
      { tipo: 'pensamento', texto: 'Talvez devesse ter ido com eles… Enfim, quanto mais depressa despachar isto, melhor.' },
    ],
    proximaCena: 'servicos',
  },

  // S1 · Serviços Académicos
  servicos: {
    id: 'servicos',
    capitulo: 1,
    cenario: 'Servicos',
    passagem: { local: 'Serviços Académicos' },
    falas: [
      { texto: 'Ao entrares, deparas-te com uma sala cheia de estudantes. Suspiras e procuras um lugar para te sentares.' },
      { tipo: 'pensamento', texto: 'Pelos vistos, não fui a única pessoa a esquecer-se de alguma coisa.' },
      { texto: 'Depois de algum tempo à espera, chega finalmente a tua vez.' },
      { tipo: 'fala', titulo: 'Funcionária', texto: 'Boa tarde. Em que posso ajudar?' },
      { quem: 'protagonista', texto: 'Boa tarde. Recebi uma notificação sobre um documento em falta na matrícula.' },
      { texto: 'Entregas a documentação e aguardas alguns instantes.' },
      { tipo: 'fala', titulo: 'Funcionária', texto: 'Pronto, já está tudo tratado. Boa sorte para este primeiro ano!' },
      { quem: 'protagonista', texto: 'Agradeço a ajuda!' },
      { tipo: 'pensamento', texto: 'Tanto tempo à espera para resolver isto em dois minutos…' },
    ],
    proximaCena: 'almocoSozinho',
  },

  // S1 · Almoço sem companhia
  almocoSozinho: {
    id: 'almocoSozinho',
    capitulo: 1,
    cenario: 'Cantina',
    passagem: { momento: 'Hora de almoço', local: 'Cantina' },
    falas: [
      { texto: 'Quando chegas à cantina, procuras a Mariana e o Tiago entre as várias mesas, mas não os encontras.' },
      { texto: 'Acabas por escolher uma mesa livre junto à janela e começas a almoçar enquanto percorres as redes sociais.' },
      { tipo: 'pensamento', texto: 'Pelo menos já tenho a matrícula resolvida.' },
    ],
    proximaCena: 'noiteMatricula',
  },

  // S1 · Nessa noite
  noiteMatricula: {
    id: 'noiteMatricula',
    capitulo: 1,
    cenario: 'Quarto',
    passagem: { momento: 'O primeiro dia chega ao fim', local: 'Quarto' },
    falas: [
      { texto: 'Já em casa, preparas a mochila para o dia seguinte e consultas o horário das aulas.' },
      { texto: 'Com a matrícula finalmente resolvida, podes aproveitar o resto da noite para descansar.' },
    ],
    proximaCena: 'diaSeguinte',
  },

  // S1 · Reencontro
  diaSeguinte: {
    id: 'diaSeguinte',
    capitulo: 1,
    cenario: 'Sala_aula',
    passagem: { momento: 'O dia seguinte', local: 'Sala de aula' },
    falas: [
      { texto: 'Chegas alguns minutos antes do início da aula. Ao entrar, reparas que a Mariana e o Tiago já estão sentados, a conversar e a rir-se de alguma coisa.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Bom dia! Sempre conseguiste tratar da matrícula?' },
      { quem: 'protagonista', texto: 'Sim, demorou um bocado, mas ficou resolvido.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Menos uma preocupação!' },
      { texto: 'Cumprimentas os dois e sentas-te num lugar livre perto deles. Pouco depois, o professor entra na sala e dá início à aula.' },
    ],
    // Falta a D2 (primeiro trabalho de grupo): será a proximaCena.
  },
}

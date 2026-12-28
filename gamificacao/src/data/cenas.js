// Os dados narrativos estão separados do estado da partida.
//
// Cada cena tem uma lista de falas, que avançam uma a uma:
//   quem       'mariana', 'tiago' ou 'protagonista'. Sem "quem", é um texto de situação.
//   expressao  neutra, contente, surpresa, pensativa ou desanimo (só Mariana e Tiago)
//   tipo       'pensamento', 'aviso' ou 'escolha'. Nas falas normais não é preciso.
//   titulo     título do aviso, pergunta da escolha ou nome de quem fala sem ter
//              avatar (nesse caso, com tipo 'fala', como o professor)
// Dentro dos textos, {nome} é trocado pelo nome do jogador.
//
// Com "passagem", a cena começa com uma transição que mostra o momento e o local.
// Usa-se quando muda o sítio ou passa tempo. Com "soSeMudarLocal", só aparece a quem
// vem de outro sítio.
//
// Com "calendario", mostra as folhas do calendário com esse mês. Usa-se quando passam
// semanas ou meses.
//
// No fim das falas, a cena mostra as "opcoes" ou segue para a "proximaCena",
// que pode depender da primeira escolha: { almoco: '...', matricula: '...' }.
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
    proximaCena: 'atividade',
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
    proximaCena: 'atividade',
  },

  // D2 · Cena 10 · O professor lança a atividade
  atividade: {
    id: 'atividade',
    capitulo: 1,
    cenario: 'Sala_aula',
    passagem: { momento: 'Segundo dia', local: 'Sala de aula', soSeMudarLocal: true },
    falas: [
      { texto: 'Depois de uma breve apresentação dos conteúdos da unidade curricular, o professor interrompe a aula e aproxima-se da turma.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Bem, já chega de me ouvirem falar. Vamos fazer uma pequena atividade para nos conhecermos melhor.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Quero que formem grupos de três pessoas e pensem numa aplicação que vos teria dado jeito no vosso primeiro dia de universidade.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Têm quinze minutos para discutir a ideia e fazer um pequeno esboço. Não se preocupem, isto não conta para avaliação.' },
      { texto: 'Rapidamente, o silêncio da sala dá lugar a várias conversas. Alguns estudantes começam a trocar de lugar e a formar grupos.' },
    ],
    // Depende da escolha do primeiro dia.
    proximaCena: { almoco: 'grupoAutomatico', matricula: 'grupoEscolha' },
  },

  // D2 · Depois do almoço: o grupo forma-se sem escolha
  grupoAutomatico: {
    id: 'grupoAutomatico',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'mariana', expressao: 'neutra', texto: 'Então, ficamos os três?' },
      { quem: 'tiago', expressao: 'contente', texto: 'Por mim, está feito. E já tenho uma ideia.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Deixa-me adivinhar… Uma aplicação para encontrar a cantina?' },
      { quem: 'tiago', expressao: 'contente', texto: 'Estás a ver? Já somos dois a achar que faz falta.' },
      { quem: 'protagonista', texto: 'Depois de ontem, acho que temos aqui um problema real para resolver.' },
    ],
    proximaCena: 'esboco',
  },

  // D2 · Depois da matrícula: perguntar ou esperar
  grupoEscolha: {
    id: 'grupoEscolha',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { texto: 'Olhas para a Mariana e para o Tiago. Os dois já começaram a conversar sobre a atividade. À tua volta, os restantes colegas começam a formar grupos.' },
      { tipo: 'pensamento', texto: 'Podia perguntar-lhes se ainda têm lugar… Mas se calhar já combinaram com alguém.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'perguntar',
        texto: 'Perguntar à Mariana e ao Tiago se ainda têm lugar.',
        proximaCena: 'grupoPerguntar',
        registo: 'formacaoGrupo',
        efeitos: {
          indicadores: { energia: -2, pressao: -3, apoio: 4 },
        },
      },
      {
        id: 'esperar',
        texto: 'Esperar que alguém tome a iniciativa.',
        proximaCena: 'grupoEsperar',
        registo: 'formacaoGrupo',
        efeitos: {
          indicadores: { energia: -1, pressao: 3, apoio: 2 },
        },
      },
    ],
  },

  // D2 · Perguntar
  grupoPerguntar: {
    id: 'grupoPerguntar',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'protagonista', texto: 'Olhem, já têm grupo completo?' },
      { quem: 'mariana', expressao: 'contente', texto: 'Não! Queres ficar connosco?' },
      { quem: 'protagonista', texto: 'Sim, pode ser!' },
      { quem: 'tiago', expressao: 'contente', texto: 'Boa, assim já estamos os três.' },
    ],
    proximaCena: 'esboco',
  },

  // D2 · Esperar
  grupoEsperar: {
    id: 'grupoEsperar',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { texto: 'Passam alguns instantes. Finges estar a organizar os teus apontamentos enquanto esperas que alguém se aproxime.' },
      { tipo: 'pensamento', texto: 'Se calhar já devia ter perguntado…' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Olha, já tens grupo?' },
      { quem: 'protagonista', texto: 'Ainda não.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Então chega-te para aqui. Falta-nos uma pessoa.' },
      { quem: 'protagonista', texto: 'Boa! Então fico convosco.' },
    ],
    proximaCena: 'esboco',
  },

  // Cena 11 · O primeiro trabalho em conjunto
  esboco: {
    id: 'esboco',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { texto: 'Os três aproximam as cadeiras e a Mariana tira uma folha do caderno, colocando-a no centro da mesa.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Então, e se fizéssemos uma espécie de Google Maps da universidade?' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Com os edifícios, as salas e essas coisas?' },
      { quem: 'tiago', expressao: 'contente', texto: 'Sim, mas com atenção especial à cantina, obviamente.' },
      { quem: 'protagonista', texto: 'E se tivesse fotografias das entradas dos edifícios? Saber onde fica um edifício é uma coisa, descobrir por onde se entra é outra.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Por acaso, isso tinha-me dado bastante jeito ontem.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Pronto, está encontrada a nossa ideia.' },
      { texto: 'A Mariana começa a desenhar o esboço da aplicação enquanto os três vão discutindo as funcionalidades que poderiam incluir.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Falta-nos um nome.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Perdidos e Achados.' },
      { quem: 'protagonista', texto: 'Acho que isso já existe para outra coisa.' },
      { texto: 'Entre algumas brincadeiras e sugestões, acabam por concluir o esboço poucos minutos antes do tempo terminar.' },
    ],
    proximaCena: 'surpresa',
  },

  // Cena 12 · Uma surpresa inesperada
  surpresa: {
    id: 'surpresa',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { tipo: 'fala', titulo: 'Professor', texto: 'Muito bem, vamos então conhecer as vossas ideias. Quero que cada grupo venha aqui à frente apresentar brevemente aquilo que desenvolveu.' },
      { texto: 'A sala enche-se de murmúrios. Não estavas à espera de ter de apresentar o trabalho.' },
      { tipo: 'pensamento', texto: 'Espera… apresentar? Já?' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'Essa parte ele não tinha dito.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Também não deve ser nada de especial. Eu posso explicar a ideia geral.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Eu mostro o desenho.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Queres explicar a parte das fotografias? A ideia foi tua.' },
      { texto: 'Olhas para o resto da turma. Ainda ontem não conhecias ninguém e agora tens de falar à frente de todos.' },
      { texto: 'Sentes o coração a acelerar ligeiramente.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'apresentar',
        texto: 'Aceitar e apresentar a tua parte.',
        proximaCena: 'apresentar',
        registo: 'primeiraApresentacao',
        efeitos: {
          indicadores: { energia: -6, pressao: -4, preparacao: 4 },
        },
      },
      {
        id: 'pedirMariana',
        texto: 'Pedir à Mariana que explique essa parte por ti.',
        proximaCena: 'pedirMariana',
        registo: 'primeiraApresentacao',
        efeitos: {
          indicadores: { energia: -1, pressao: -6, apoio: 1 },
        },
      },
      {
        id: 'preparar',
        texto: 'Pedir algum tempo para preparares o que vais dizer.',
        proximaCena: 'preparar',
        registo: 'primeiraApresentacao',
        efeitos: {
          indicadores: { energia: -4, pressao: -3, preparacao: 5 },
        },
      },
    ],
  },

  // Cena 13 · A · Apresentar
  apresentar: {
    id: 'apresentar',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'protagonista', texto: 'Sim, eu explico essa parte.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Perfeito! Então começamos nós e depois passamos para ti.' },
      { texto: 'Chega a vez do vosso grupo. Levantam-se e dirigem-se à frente da sala.' },
      { texto: 'Enquanto a Mariana apresenta a ideia, tentas organizar mentalmente aquilo que vais dizer.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'E agora vamos explicar uma das funcionalidades da nossa aplicação.' },
      { texto: 'Os olhares da turma viram-se para ti.' },
      { quem: 'protagonista', texto: 'Bem… basicamente, para além do mapa, a nossa aplicação teria fotografias das entradas dos edifícios. Assim, os estudantes conseguiam perceber exatamente por onde entrar.' },
      { quem: 'protagonista', texto: 'Algo que, por experiência própria, ontem teria dado bastante jeito.' },
      { texto: 'Alguns colegas riem-se. Acabas por relaxar e explicar o resto da ideia com mais naturalidade.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Muito bem, parece-me uma funcionalidade bastante útil.' },
      { tipo: 'pensamento', texto: 'Estava a fazer disto uma coisa muito maior do que realmente era.' },
    ],
    proximaCena: 'fimAula',
  },

  // Cena 13 · B · Pedir à Mariana
  pedirMariana: {
    id: 'pedirMariana',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'protagonista', texto: 'Importas-te de explicar essa parte também? Não estava mesmo à espera de ter de apresentar hoje.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Sim, claro. Sem problema.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Então segura aqui o desenho, que assim consigo explicar melhor.' },
      { texto: 'Durante a apresentação, limitas-te a mostrar o esboço enquanto a Mariana e o Tiago explicam a ideia.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Gostei particularmente da ideia das fotografias. Como é que se lembraram disso?' },
      { quem: 'mariana', expressao: 'contente', texto: 'Por acaso, essa ideia foi de quem está aqui ao meu lado.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Muito bem pensado!' },
      { texto: 'Regressas ao teu lugar com uma sensação de alívio.' },
      { tipo: 'pensamento', texto: 'Ainda bem que a Mariana não se importou. Talvez para a próxima consiga apresentar.' },
    ],
    proximaCena: 'fimAula',
  },

  // Cena 13 · C · Preparar antes de falar
  preparar: {
    id: 'preparar',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'protagonista', texto: 'Posso explicar, mas deem-me só uns minutos para pensar no que vou dizer.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Claro! Ainda temos uns grupos à nossa frente.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Também vou aproveitar para tentar perceber o meu próprio desenho.' },
      { texto: 'Pegas no caderno e escreves algumas palavras-chave para te orientares durante a apresentação.' },
      { texto: 'Poucos minutos depois, chega a vossa vez.' },
      { quem: 'protagonista', texto: 'Uma das funcionalidades que pensámos incluir foi a possibilidade de consultar fotografias das entradas dos edifícios.' },
      { texto: 'Consultas brevemente o caderno e continuas a explicação.' },
      { quem: 'protagonista', texto: 'Desta forma, seria mais fácil encontrar as entradas, principalmente para quem está a chegar à universidade pela primeira vez.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Muito bem, é uma boa solução para um problema bastante comum.' },
      { tipo: 'pensamento', texto: 'Ainda bem que tive aqueles minutos para me organizar.' },
    ],
    proximaCena: 'fimAula',
  },

  // Cena 14 · O fim da aula
  fimAula: {
    id: 'fimAula',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { tipo: 'fala', titulo: 'Professor', texto: 'Bom trabalho, pessoal. Espero que tenham aproveitado para conhecer melhor os vossos colegas. Para a semana começamos a entrar na matéria a sério.' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'Como assim? E eu a pensar que ia ser sempre assim.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Sonha, sonha…' },
      { texto: 'A aula termina. Dobras a folha com o esboço dos três e guardas o desenho numa pasta.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Vamos almoçar?' },
      { quem: 'tiago', expressao: 'contente', texto: 'Desta vez já sei o caminho!' },
    ],
    // Depende da escolha do primeiro dia.
    proximaCena: { almoco: 'segundoAlmoco', matricula: 'primeiroAlmoco' },
  },

  // Cena 14 · Quem já almoçou com eles no primeiro dia
  segundoAlmoco: {
    id: 'segundoAlmoco',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'protagonista', texto: 'Desde que não demos outra volta ao edifício inteiro, por mim tudo bem.' },
    ],
    proximaCena: 'passarDias',
  },

  // Cena 14 · Quem tratou da matrícula no primeiro dia
  primeiroAlmoco: {
    id: 'primeiroAlmoco',
    capitulo: 1,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'protagonista', texto: 'Hoje já posso ir convosco!' },
      { quem: 'mariana', expressao: 'contente', texto: 'Boa! Dá-me o teu número, entretanto criamos um grupo.' },
    ],
    proximaCena: 'passarDias',
  },

  // Cena 15 · O passar dos dias
  passarDias: {
    id: 'passarDias',
    capitulo: 1,
    cenario: 'Fim_tarde',
    calendario: 'Setembro',
    falas: [
      { texto: 'Os primeiros dias transformaram-se em semanas.' },
      { texto: 'Já conheces os caminhos entre os edifícios, começaste a habituar-te aos horários e deixaste de precisar de consultar o mapa sempre que mudas de sala.' },
      { texto: 'A Mariana e o Tiago tornaram-se presenças habituais nos teus dias.' },
      { texto: 'No entanto, entre as aulas e os momentos de convívio, começam também a surgir as primeiras responsabilidades académicas.' },
      { texto: 'E a matéria começa a acumular-se…' },
      { tipo: 'aviso', titulo: 'Fim do Capítulo 1', texto: 'Uma nova etapa' },
    ],
    // Falta o Capítulo 2: a primeira cena será a proximaCena.
  },
}

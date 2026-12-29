// Cenas do Capítulo 3. O formato está explicado em cenas.js.

const ferias = { energia: 20 } // as férias de Natal, antes de o capítulo começar

export const cenasCapitulo3 = {
  // Cena 1 · Dois meses depois
  doisMesesDepois: {
    id: 'doisMesesDepois',
    capitulo: 3,
    cenario: 'Fim_tarde',
    passagem: { momento: 'Dois meses depois…', local: 'Capítulo 3 · Janeiro' },
    calendario: 'Janeiro',
    falas: [
      { texto: 'Os últimos meses passaram mais depressa do que esperavas.' },
      { texto: 'Entre aulas, trabalhos, avaliações e algumas noites mal dormidas, acabaste por chegar às férias de Natal.' },
      { texto: 'Durante alguns dias, conseguiste esquecer a universidade. Voltaste a passar mais tempo com a família, reencontraste amigos e recuperaste algumas horas de sono.' },
      { texto: 'Mas as férias também chegaram ao fim.' },
    ],
    aoSair: ferias,
    proximaCena: 'regresso',
  },

  // Cena 1 · O regresso
  regresso: {
    id: 'regresso',
    capitulo: 3,
    cenario: 'Quarto',
    passagem: { momento: 'Segunda-feira, 07h15', local: 'Quarto' },
    falas: [
      { texto: 'São 07h15.\nO despertador toca.\nDesligas o alarme e ficas na cama mais uns minutos.\nOlhas para o teto.' },
      { tipo: 'pensamento', texto: 'Já é segunda-feira outra vez?' },
      { texto: 'Pegas no telemóvel e abres o calendário académico.' },
      { tipo: 'aviso', titulo: 'Janeiro', texto: '• Últimas aulas do semestre.\n• Entregas de trabalhos.\n• Avaliações finais.\n• Época de exames.' },
      {
        tipo: 'pensamento',
        texto: {
          pressao: 'Ainda agora voltei e já estou a precisar de férias.',
          energia: 'Dormi tanto nestas férias e continuo sem vontade de me levantar.',
          preparacao: 'Falta pouco para acabar o semestre. Tenho de continuar assim.',
          equilibrado: 'Vá, mais umas semanas e isto acaba.',
        },
      },
      { texto: 'Entretanto, recebes uma mensagem.' },
      { tipo: 'aviso', titulo: 'Grupo — Os sobreviventes' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Alguém me consegue explicar porque é que as férias passam em três dias e uma aula dura quatro anos?' },
      { quem: 'protagonista', texto: 'Bom ano para ti também.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'A Mariana já saiu de casa?' },
      { texto: 'Abres a conversa privada com a Mariana.\nA última mensagem que trocaram foi na noite de Natal.' },
      { quem: 'protagonista', texto: 'Não sei, ainda não falei com ela.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Também não. Ultimamente desapareceu um bocado.' },
      { texto: 'Pousas o telemóvel e levantas-te para começar o dia.' },
    ],
    proximaCena: 'lugarVazio',
  },

  // Cena 2 · O lugar vazio
  lugarVazio: {
    id: 'lugarVazio',
    capitulo: 3,
    cenario: 'Sala_aula',
    passagem: { momento: 'Segunda-feira, 09h12', local: 'Sala de aula' },
    falas: [
      { texto: 'Entras na sala e encontras o Tiago sentado nos lugares habituais.\nA cadeira da Mariana está vazia.' },
      { quem: 'protagonista', texto: 'Então, ainda não chegou?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Não. Já lhe mandei mensagem, mas ainda não respondeu.' },
      { quem: 'protagonista', texto: 'Se calhar ficou a dormir.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Quem me dera.' },
      { texto: 'A aula começa.\nPassam vinte minutos. Depois quarenta.\nA Mariana continua sem aparecer.\nDurante o intervalo, consultas novamente o telemóvel.' },
      { texto: 'Nenhuma mensagem.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Ela também faltou às últimas aulas antes das férias, não foi?' },
      { quem: 'protagonista', texto: 'Acho que sim. Nem tinha pensado nisso.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'É estranho. Normalmente era ela que nos perguntava se vínhamos.' },
      { texto: 'Olhas para a cadeira vazia ao teu lado.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'perguntar',
        texto: 'Enviar uma mensagem privada à Mariana a perguntar se está tudo bem.',
        proximaCena: 'marianaPerguntar',
        registo: 'lugarVazio',
        efeitos: { indicadores: { pressao: -2, apoio: 3 } },
      },
      {
        id: 'apontamentos',
        texto: 'Enviar-lhe os apontamentos da aula e aproveitar para iniciar uma conversa.',
        proximaCena: 'marianaApontamentos',
        registo: 'lugarVazio',
        efeitos: { indicadores: { energia: -2, preparacao: 2, apoio: 3 } },
      },
      {
        id: 'espaco',
        texto: 'Respeitar o espaço dela e esperar que entre em contacto.',
        proximaCena: 'marianaEspaco',
        registo: 'lugarVazio',
        efeitos: { indicadores: { apoio: 1 } },
      },
    ],
  },

  // Cena 2 · A · Perguntar diretamente
  marianaPerguntar: {
    id: 'marianaPerguntar',
    capitulo: 3,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'protagonista', texto: 'Olá, Mariana. Hoje dei por mim a olhar para o teu lugar umas dez vezes. Está tudo bem?' },
      { texto: 'A mensagem fica por responder durante algumas horas.' },
    ],
    proximaCena: 'marianaPerguntarCasa',
  },

  // Cena 2 · A · A resposta da Mariana
  marianaPerguntarCasa: {
    id: 'marianaPerguntarCasa',
    capitulo: 3,
    cenario: 'Quarto',
    passagem: { momento: 'Horas depois', local: 'Quarto' },
    falas: [
      { texto: 'Quando estás a chegar a casa, o telemóvel vibra.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Sinceramente, não sei.' },
      { quem: 'protagonista', texto: 'Aconteceu alguma coisa?' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Hoje cheguei a sair de casa.' },
      { quem: 'protagonista', texto: 'A sério?' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Fui até à paragem e, enquanto esperava pelo autocarro, comecei a pensar em tudo o que tinha para fazer.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Nos trabalhos que ainda não acabei, nos exames, nas aulas a que já faltei…' },
      { quem: 'mariana', expressao: 'desanimo', texto: 'Quando dei por mim, estava a chorar na paragem.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Acabei por voltar para casa.' },
      { texto: 'Ficas alguns segundos a olhar para o ecrã, sem saber exatamente o que responder.' },
      { quem: 'protagonista', texto: 'Não fazia ideia de que estavas a passar por isso.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Também nunca disse nada.' },
      { quem: 'mariana', expressao: 'desanimo', texto: 'Toda a gente acha que tenho tudo organizado e que consigo fazer tudo a tempo. Ultimamente, sinto que não consigo fazer nada.' },
      { quem: 'protagonista', texto: 'Não tens de resolver tudo hoje. Queres que amanhã vá ter contigo à entrada da faculdade?' },
      { quem: 'mariana', expressao: 'contente', texto: 'Por acaso, gostava.' },
      { quem: 'protagonista', texto: 'Então fica combinado.' },
    ],
    proximaCena: 'guardarLugar',
  },

  // Cena 2 · B · Enviar os apontamentos
  marianaApontamentos: {
    id: 'marianaApontamentos',
    capitulo: 3,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'protagonista', texto: 'Olá! Deixo-te aqui a matéria de hoje. Se descobrires para onde vai a seta da segunda página, avisa.' },
      { tipo: 'aviso', titulo: 'Duas fotografias enviadas.' },
      { texto: 'Ao início da tarde, recebes uma resposta.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Obrigada. Mesmo.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Desculpa, mas acho que nem vou conseguir olhar para isso hoje.' },
      { quem: 'protagonista', texto: 'Não há problema nenhum. Tens muita coisa para fazer?' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Tenho. E o pior é que tive as férias todas para adiantar as coisas.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Todos os dias acordava a pensar que ia estudar. Depois abria o computador, via tudo o que tinha pendente e acabava por não saber por onde começar.' },
      { quem: 'mariana', expressao: 'desanimo', texto: 'Fechava o computador e passava o resto do dia a sentir-me culpada por não ter feito nada.' },
      { quem: 'protagonista', texto: 'Mas ao menos conseguiste descansar um bocado?' },
      { quem: 'mariana', expressao: 'desanimo', texto: 'É essa a parte mais estúpida. Não fiz quase nada e sinto-me mais cansada do que antes das férias.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Agora até abrir a plataforma da faculdade me deixa nervosa.' },
      { texto: 'Consultas a plataforma académica.' },
      { quem: 'protagonista', texto: 'Olha, nesta cadeira só colocaram os diapositivos de hoje. Se quiseres, amanhã vemos isto juntos, uma coisa de cada vez.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Acho que me fazia bem. Obrigada.' },
    ],
    proximaCena: 'guardarLugar',
  },

  // Cena 2 · C · Dar-lhe espaço
  marianaEspaco: {
    id: 'marianaEspaco',
    capitulo: 3,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'protagonista', texto: 'Tu já lhe mandaste mensagem. Vou esperar que ela responda.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Está bem. Se ela disser alguma coisa, aviso-te.' },
    ],
    proximaCena: 'marianaEspacoCasa',
  },

  // Cena 2 · C · O regresso ao grupo
  marianaEspacoCasa: {
    id: 'marianaEspacoCasa',
    capitulo: 3,
    cenario: 'Quarto',
    passagem: { momento: 'Ao final da tarde', local: 'Quarto' },
    falas: [
      { tipo: 'aviso', titulo: 'Grupo — Os sobreviventes' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Malta, ainda se pode voltar ao grupo depois de duas semanas sem responder?' },
      { quem: 'tiago', expressao: 'contente', texto: 'Depende. Sabes a que horas é a aula de amanhã?' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Às nove.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Fazes cá muita falta.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Desculpem ter desaparecido.' },
      { quem: 'protagonista', texto: 'Não tens de pedir desculpa. Está tudo bem?' },
      { texto: 'A indicação «Mariana está a escrever…» aparece e desaparece várias vezes.' },
      { quem: 'mariana', expressao: 'desanimo', texto: 'Não muito.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Ultimamente, qualquer mensagem que recebia me fazia lembrar alguma coisa que tinha de fazer.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Comecei por silenciar os grupos dos trabalhos. Depois o da turma. Depois deixei de responder às pessoas.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Até às minhas amigas de casa.' },
      { quem: 'mariana', expressao: 'desanimo', texto: 'E quanto mais tempo passava, mais vergonha tinha de voltar a responder.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Mariana, podias ter falado connosco.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Eu sei. Só não queria que achassem que estava a fazer um drama por causa da faculdade.' },
      { quem: 'protagonista', texto: 'Não precisamos de falar sobre trabalhos sempre que estamos juntos, sabes?' },
      { quem: 'tiago', expressao: 'contente', texto: 'Aliás, eu agradecia imenso que não falássemos.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Ahahah, também já tinha saudades das tuas parvoíces.' },
    ],
    proximaCena: 'guardarLugar',
  },

  // Cena 2 · Ponto de reencontro
  guardarLugar: {
    id: 'guardarLugar',
    capitulo: 3,
    cenario: 'Quarto',
    passagem: { momento: 'Segunda-feira, 21h06', local: 'Quarto' },
    falas: [
      { quem: 'mariana', expressao: 'neutra', texto: 'Amanhã guardam-me um lugar?' },
      { quem: 'tiago', expressao: 'contente', texto: 'Junto à janela ou junto à tomada?' },
      { quem: 'mariana', expressao: 'contente', texto: 'Entre vocês os dois, se puder ser.' },
      { quem: 'protagonista', texto: 'Já está guardado.' },
    ],
    proximaCena: { decisao: 'lugarVazio', perguntar: 'esperarMariana', apontamentos: 'reverDiapositivos', espaco: 'tresLugares' },
  },

  // Cena 3 · Entrada A · Esperar pela Mariana
  esperarMariana: {
    id: 'esperarMariana',
    capitulo: 3,
    cenario: 'Patio',
    passagem: { momento: 'Na manhã seguinte…', local: 'Terça-feira, 08h45 · Pátio' },
    falas: [
      { texto: 'Chegas à universidade alguns minutos mais cedo. Ficas junto à entrada, à espera da Mariana.' },
      { texto: 'Passados alguns minutos, reconheces uma figura familiar ao longe.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Bom dia… Desculpa o atraso.' },
      { quem: 'protagonista', texto: 'Hoje ao menos chegaste antes do Tiago.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Também não é propriamente difícil.' },
      { texto: 'A Mariana olha para a entrada do edifício e permanece parada durante alguns segundos.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Hoje também estive quase para voltar para casa.' },
      { quem: 'protagonista', texto: 'Queres ficar aqui mais um bocadinho?' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Não, vamos lá. Obrigada por esperares por mim.' },
    ],
    proximaCena: 'desabafo',
  },

  // Cena 3 · Entrada B · Rever os diapositivos
  reverDiapositivos: {
    id: 'reverDiapositivos',
    capitulo: 3,
    cenario: 'Sala_aula',
    passagem: { momento: 'Na manhã seguinte…', local: 'Terça-feira, 08h45 · Sala de aula' },
    falas: [
      { texto: 'Quando chegas à sala, encontras a Mariana sentada no lugar habitual.' },
      { texto: 'Tem o computador aberto, mas o ecrã continua na página inicial da plataforma académica.' },
      { quem: 'protagonista', texto: 'Então, vamos descobrir para onde vai aquela seta?' },
      { quem: 'mariana', expressao: 'contente', texto: 'Ainda não descobriste?' },
      { quem: 'protagonista', texto: 'Estava à tua espera para resolver esse mistério.' },
      { texto: 'Sentas-te ao lado dela e começam a rever os diapositivos da aula anterior.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Ontem tentei fazer isto em casa. Estive quase uma hora em frente ao computador e nem consegui começar.' },
      { quem: 'protagonista', texto: 'Então começamos por estes dois diapositivos. Depois logo se vê.' },
    ],
    proximaCena: 'desabafo',
  },

  // Cena 3 · Entrada C · Os três lugares
  tresLugares: {
    id: 'tresLugares',
    capitulo: 3,
    cenario: 'Sala_aula',
    passagem: { momento: 'Na manhã seguinte…', local: 'Terça-feira, 08h45 · Sala de aula' },
    falas: [
      { texto: 'Chegas à sala e encontras o Tiago a guardar três lugares.' },
      { texto: 'Pouco depois, a Mariana aparece à porta.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Olha quem é ela!' },
      { quem: 'mariana', expressao: 'contente', texto: 'Também já tinha saudades tuas, infelizmente.' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'É assim que agradeces a quem te guardou o melhor lugar da sala?' },
      { texto: 'A Mariana senta-se entre vocês os dois.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Obrigada por ontem. Aos dois.' },
      { quem: 'protagonista', texto: 'Não tens de agradecer.' },
    ],
    proximaCena: 'desabafo',
  },

  // Cena 3 · Um passo de cada vez
  desabafo: {
    id: 'desabafo',
    capitulo: 3,
    cenario: 'Sala_aula',
    passagem: { momento: 'Duas horas depois…', local: 'Terça-feira · Sala de aula' },
    falas: [
      { texto: 'A aula termina e os restantes colegas começam a sair.' },
      { texto: 'A Mariana permanece sentada, a consultar o calendário académico.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Vamos comer qualquer coisa?' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Acho que vou ficar por aqui a estudar.' },
      { quem: 'protagonista', texto: 'Tens alguma coisa para entregar hoje?' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Hoje não. Mas tenho dois trabalhos para acabar, matéria de três cadeiras para recuperar e os exames estão quase aí.' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'Isso tudo?' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'E ainda nem respondi aos meus colegas dos outros grupos.' },
      { texto: 'A Mariana fecha o computador e encosta-se à cadeira.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Sabem o que é pior? Antes de entrar na universidade, nunca tive grandes dificuldades em acompanhar as aulas.' },
      { quem: 'mariana', expressao: 'desanimo', texto: 'Agora parece que toda a gente consegue fazer isto menos eu.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Se te serve de alguma coisa, eu também não estou propriamente a acompanhar tudo.' },
      { quem: 'mariana', expressao: 'desanimo', texto: 'Já pensei várias vezes se não teria sido melhor escolher outro curso.' },
      { texto: 'Pela primeira vez desde que conheceste a Mariana, ouves aquela possibilidade sair da boca dela.' },
      { tipo: 'pensamento', texto: 'Nunca pensei que ela estivesse sequer a considerar desistir.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'organizar',
        texto: 'Ajudar a Mariana a organizar as tarefas mais urgentes.',
        proximaCena: 'apoiarOrganizar',
        registo: 'apoiarMariana',
        efeitos: { indicadores: { energia: -5, pressao: 3, apoio: 4 } },
      },
      {
        id: 'gabinete',
        texto: 'Sugerir que procure o gabinete de apoio psicológico da universidade.',
        proximaCena: 'apoiarGabinete',
        registo: 'apoiarMariana',
        efeitos: { indicadores: { apoio: 3 } },
      },
      {
        id: 'tarde',
        texto: 'Propor uma tarde entre amigos, sem computadores, trabalhos ou apontamentos.',
        proximaCena: 'apoiarTarde',
        registo: 'apoiarMariana',
        efeitos: { indicadores: { energia: 8, pressao: -5, apoio: 6 } },
      },
      {
        id: 'partilhar',
        texto: 'Partilhar com a Mariana as tuas próprias dificuldades de adaptação à universidade.',
        proximaCena: 'apoiarPartilhar',
        registo: 'apoiarMariana',
        efeitos: { indicadores: { energia: -2, pressao: -8, apoio: 6 } },
        apoioMinimo: 45,
        bloqueio: 'Ainda não sentes confiança suficiente para partilhar uma experiência tão pessoal.',
      },
    ],
  },

  // Cena 3 · A · Organizar as tarefas
  apoiarOrganizar: {
    id: 'apoiarOrganizar',
    capitulo: 3,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'protagonista', texto: 'Espera. Antes de começares a pensar em desistir do curso, podemos tentar perceber o que tens realmente para fazer?' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Se quiseres passar aqui o resto do dia…' },
      { quem: 'tiago', expressao: 'contente', texto: 'Tenho dois pacotes de bolachas na mochila. Estamos preparados.' },
      { texto: 'A Mariana abre o calendário e começa a enumerar as tarefas pendentes.' },
      { texto: 'Enquanto ela fala, pegas numa folha e começas a organizar tudo por datas de entrega.' },
      { quem: 'protagonista', texto: 'Espera, este trabalho é só para daqui a duas semanas.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Sim, mas queria começar já para não deixar tudo para a última hora.' },
      { quem: 'protagonista', texto: 'E este?' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Esse já está praticamente acabado. Queria só melhorar algumas coisas.' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'Mariana, tens aqui três trabalhos que já estão feitos.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Estão feitos, mas não estão como eu queria.' },
      { texto: 'Dedicas os minutos seguintes a separar aquilo que precisa realmente de ser feito daquilo que a Mariana gostaria de melhorar.' },
      { texto: 'No final, a lista ocupa menos de metade da folha.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Na minha cabeça parecia muito mais.' },
      { quem: 'protagonista', texto: 'Podemos começar por uma coisa de cada vez.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Acho que assim já consigo olhar para isto sem entrar em pânico.' },
      { texto: 'Quando consultas o relógio, reparas que passou quase uma hora. Ainda tinhas planeado aproveitar aquele intervalo para adiantar algumas tarefas tuas.' },
      { tipo: 'pensamento', texto: 'Agora tenho de reorganizar o meu próprio dia.' },
    ],
    proximaCena: 'aulaTiago',
  },

  // Cena 3 · B · Sugerir acompanhamento psicológico
  apoiarGabinete: {
    id: 'apoiarGabinete',
    capitulo: 3,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'protagonista', texto: 'Mariana, já pensaste em falar com alguém sobre isso?' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Estou a falar convosco.' },
      { quem: 'protagonista', texto: 'Estava a pensar em alguém do gabinete de apoio psicológico da universidade.' },
      { texto: 'A Mariana desvia o olhar para o computador.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Não sei… Acho que há pessoas que precisam muito mais disso do que eu.' },
      { quem: 'protagonista', texto: 'Mas isso não significa que não possas procurar ajuda também.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'E o que é que eu ia dizer? Que tenho trabalhos para fazer e não consigo começar?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Podias começar por dizer aquilo que nos acabaste de contar.' },
      { texto: 'A Mariana permanece em silêncio durante alguns segundos.' },
      { quem: 'mariana', expressao: 'desanimo', texto: 'Tenho um bocado de vergonha, sinceramente.' },
      { quem: 'protagonista', texto: 'Se quiseres, podemos ver juntos como funciona. Depois decides o que queres fazer.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Está bem. Podemos ver.' },
      { texto: 'Consultam o site da universidade e encontram informações sobre o gabinete de apoio psicológico e o processo de marcação de uma consulta.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Vou guardar isto. Ainda não sei se consigo marcar alguma coisa, mas vou pensar no assunto.' },
      { quem: 'protagonista', texto: 'Está bem. Se precisares de companhia, diz.' },
    ],
    proximaCena: 'aulaTiago',
  },

  // Cena 3 · C · Propor uma tarde entre amigos
  apoiarTarde: {
    id: 'apoiarTarde',
    capitulo: 3,
    cenario: 'Sala_aula',
    falas: [
      { quem: 'protagonista', texto: 'Quando foi a última vez que fizemos alguma coisa juntos que não envolvesse trabalhos ou frequências?' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Sinceramente, já nem me lembro.' },
      { quem: 'protagonista', texto: 'Então hoje à tarde fazemos qualquer coisa. Sem computadores, sem apontamentos e sem falar da faculdade.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Mas eu tenho tanta coisa para fazer…' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Uma pausa também não nos fazia mal nenhum.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Está bem. Mas só uma hora.' },
    ],
    proximaCena: 'apoiarTardeConvivio',
  },

  // Cena 3 · C · A tarde entre amigos
  apoiarTardeConvivio: {
    id: 'apoiarTardeConvivio',
    capitulo: 3,
    cenario: 'Convivio',
    passagem: { momento: 'Nessa tarde…', local: 'Terça-feira · Sala de convívio' },
    falas: [
      { texto: 'Passam algum tempo a conversar sobre as férias, os planos para o verão e outras coisas que nada têm que ver com a universidade.' },
      { texto: 'Há algum tempo que não vias a Mariana tão descontraída.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Já tinha saudades disto.' },
      { quem: 'protagonista', texto: 'De quê?' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'De estar convosco sem sentir que devia estar a fazer outra coisa.' },
      { texto: 'A Mariana consulta o relógio. Já passou mais de uma hora.' },
      { texto: 'Desta vez, guarda o telemóvel e continua a conversa.' },
    ],
    proximaCena: 'aulaTiago',
  },

  // Cena 3 · D · Partilhar as próprias dificuldades
  apoiarPartilhar: {
    id: 'apoiarPartilhar',
    capitulo: 3,
    cenario: 'Sala_aula',
    falas: [
      { texto: 'Hesitas durante alguns segundos. Há coisas que nunca chegaste a contar à Mariana ou ao Tiago.' },
      { quem: 'protagonista', texto: 'Posso contar-vos uma coisa?' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Claro.' },
      { quem: 'protagonista', texto: 'Lembram-se daquela semana em que tivemos a frequência e a entrega do trabalho praticamente ao mesmo tempo?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Infelizmente.' },
      { quem: 'protagonista', texto: 'Na altura, também comecei a questionar se estava a conseguir acompanhar o curso.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'A sério? Parecias estar tão bem.' },
      { quem: 'protagonista', texto: 'Tu também.' },
      { texto: 'Durante alguns segundos, ninguém diz nada.' },
      {
        quem: 'protagonista',
        texto: [
          { decisao: 'pedidoTiago', opcao: 'aceitar', texto: 'Lembras-te de quando disse que conseguia fazer a tua parte do trabalho? Na verdade, nem sabia se ia conseguir acabar a minha.' },
          { decisao: 'vespera', opcao: 'sozinho', texto: 'Na noite antes da frequência fiquei a estudar até às duas da manhã. Sentia que, por mais que estudasse, nunca era suficiente.' },
          { decisao: 'apresentacaoTrabalho', opcao: 'mariana', texto: 'Quando te pedi para apresentares a minha parte, fiquei a pensar nisso durante dias.' },
          { texto: 'Houve dias em que cheguei a casa com a sensação de que toda a gente estava a conseguir adaptar-se melhor do que eu.' },
        ],
      },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Porque é que nunca disseste nada?' },
      { quem: 'protagonista', texto: 'Provavelmente pelas mesmas razões que tu.' },
      { texto: 'O Tiago pousa o telemóvel em cima da mesa.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Bem… já que estamos numa de confissões…' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Também tenho andado a pensar em desistir de uma ou duas cadeiras.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Tu?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Não é assim tão fácil trabalhar todos os fins de semana e fingir que tenho tempo para fazer tudo durante a semana.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Mas pronto, isso fica para outro dia.' },
      { texto: 'Olhas para os dois.' },
      { tipo: 'pensamento', texto: 'Durante meses, tentei perceber como é que eles conseguiam lidar com tudo tão facilmente.' },
      { tipo: 'pensamento', texto: 'Talvez também estivessem a pensar o mesmo sobre mim.' },
    ],
    proximaCena: 'aulaTiago',
  },

  // Cena 4 · Só fechei os olhos
  aulaTiago: {
    id: 'aulaTiago',
    capitulo: 3,
    cenario: 'Sala_aula',
    passagem: { momento: 'Uma semana depois…', local: 'Segunda-feira · Sala de aula' },
    falas: [
      { texto: 'São 10h23. O professor está a explicar os últimos conteúdos antes da época de exames.' },
      { texto: 'Enquanto tiras apontamentos, sentes um pequeno toque no braço.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Olha para o Tiago.' },
      { texto: 'Olhas para o lado. O Tiago está de braços cruzados sobre a mesa, com a cabeça apoiada neles.' },
      { quem: 'protagonista', texto: 'Está a dormir?' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Já há uns dez minutos.' },
      { texto: 'Tocas-lhe discretamente no ombro.' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'Já acabou?' },
      { quem: 'protagonista', texto: 'Ainda falta uma hora.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Então acordaram-me para quê?' },
      { texto: 'A Mariana ri-se e volta a olhar para o quadro.' },
      { texto: 'O Tiago endireita-se na cadeira, esfrega os olhos e tenta acompanhar a explicação.' },
      { texto: 'Poucos minutos depois, está novamente de olhos fechados.' },
    ],
    proximaCena: 'intervaloTiago',
  },

  // Cena 4 · O intervalo
  intervaloTiago: {
    id: 'intervaloTiago',
    capitulo: 3,
    cenario: 'Patio',
    passagem: { momento: 'No intervalo…', local: 'Segunda-feira · Pátio' },
    falas: [
      { texto: 'Encontram-se os três no exterior da faculdade. O Tiago traz um café na mão.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Quantos cafés é que já bebeste hoje?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Este? É o terceiro.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Ainda nem é meio-dia.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Exatamente. Ainda tenho muito dia pela frente.' },
    ],
    proximaCena: { decisao: 'apoiarMariana', organizar: 'tiagoConta', gabinete: 'tiagoConta', tarde: 'tiagoConta', partilhar: 'tiagoSabias' },
  },

  // Cena 4 · Se já sabia que o Tiago pensa em desistir de cadeiras
  tiagoSabias: {
    id: 'tiagoSabias',
    capitulo: 3,
    cenario: 'Patio',
    falas: [
      { quem: 'protagonista', texto: 'Isto tem alguma coisa a ver com aquilo que nos disseste na semana passada? Sobre desistires de algumas cadeiras?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Para ser sincero, tenho pensado cada vez mais nisso.' },
    ],
    proximaCena: 'tiagoTurnos',
  },

  // Cena 4 · Se ainda não sabia
  tiagoConta: {
    id: 'tiagoConta',
    capitulo: 3,
    cenario: 'Patio',
    falas: [
      { quem: 'protagonista', texto: 'Tens dormido alguma coisa ultimamente?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Pouco. Até já ando a pensar em desistir de uma ou duas cadeiras.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Desistir? Porquê?' },
    ],
    proximaCena: 'tiagoTurnos',
  },

  // Cena 4 · Os turnos do Tiago
  tiagoTurnos: {
    id: 'tiagoTurnos',
    capitulo: 3,
    cenario: 'Patio',
    falas: [
      { quem: 'tiago', expressao: 'pensativa', texto: 'Desde dezembro que tenho feito mais turnos no café. Já não trabalho só aos fins de semana.' },
      { quem: 'protagonista', texto: 'Também estás a trabalhar durante a semana?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Algumas noites. Ontem saí de lá à uma da manhã.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'E hoje tinhas aulas às oito e meia…' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Pois.' },
      { texto: 'O Tiago olha para o café que tem na mão.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Entre o quarto, os transportes, a alimentação e as propinas, o dinheiro tem de aparecer de algum lado.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Os meus pais já fazem o que conseguem. Também não lhes quero estar sempre a pedir mais.' },
      { quem: 'protagonista', texto: 'E quando é que consegues estudar?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Essa é uma excelente pergunta.' },
      { texto: 'Desta vez, ninguém se ri.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Quando estou a trabalhar, estou a pensar na matéria que devia estar a estudar.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Quando estou a estudar, estou a pensar nos turnos que não posso recusar.' },
      { quem: 'tiago', expressao: 'desanimo', texto: 'E quando finalmente tenho tempo para fazer alguma coisa, só me apetece dormir.' },
      { tipo: 'pensamento', texto: 'Nunca tinha pensado no que ele fazia depois de sair das aulas.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'estudar',
        texto: 'Propor ao Tiago que estudem juntos durante os intervalos entre aulas.',
        proximaCena: 'ajudarEstudar',
        registo: 'ajudarTiago',
        efeitos: { indicadores: { energia: -3, pressao: -2, preparacao: 6, apoio: 3 } },
      },
      {
        id: 'informar',
        texto: 'Sugerir que procure informações sobre apoios financeiros e o estatuto de trabalhador-estudante.',
        proximaCena: 'ajudarInformar',
        registo: 'ajudarTiago',
        efeitos: { indicadores: { energia: -2, apoio: 3 } },
      },
      {
        id: 'turnos',
        texto: 'Perguntar-lhe se já tentou falar com o responsável pelo café para reorganizar os horários.',
        proximaCena: 'ajudarTurnos',
        registo: 'ajudarTiago',
        efeitos: { indicadores: { pressao: -2, apoio: 3 } },
      },
    ],
  },

  // Cena 4 · A · Propor estudar juntos
  ajudarEstudar: {
    id: 'ajudarEstudar',
    capitulo: 3,
    cenario: 'Patio',
    falas: [
      { quem: 'protagonista', texto: 'E se aproveitássemos os intervalos maiores entre as aulas para estudar juntos?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Estás a falar daquelas duas horas livres à quarta-feira?' },
      { quem: 'protagonista', texto: 'Sim, por exemplo. Assim, quando saísses do trabalho, já não precisavas de estudar até tão tarde.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Também posso aproveitar para recuperar alguma da matéria que perdi.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Até podia resultar. Normalmente acabo por passar esse tempo no telemóvel ou a tentar dormir um bocado.' },
      { quem: 'protagonista', texto: 'Experimentamos esta quarta-feira?' },
      { quem: 'tiago', expressao: 'contente', texto: 'Está bem, mas primeiro almoçamos.' },
    ],
    proximaCena: 'ajudarEstudarQuarta',
  },

  // Cena 4 · A · Quarta-feira
  ajudarEstudarQuarta: {
    id: 'ajudarEstudarQuarta',
    capitulo: 3,
    cenario: 'Convivio',
    passagem: { momento: 'Dois dias depois…', local: 'Quarta-feira · Sala de convívio' },
    falas: [
      { texto: 'Depois de almoçarem, encontram uma mesa livre e começam a rever a matéria.' },
      { texto: 'Enquanto explicas um exercício ao Tiago, apercebes-te de que também tinhas algumas dúvidas sobre a resolução.' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'Espera, então isto faz-se assim?' },
      { quem: 'protagonista', texto: 'Aparentemente, estivemos os dois a fazer mal.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Ainda bem que decidiram estudar juntos.' },
      { texto: 'Quando chega a hora da aula seguinte, já conseguiram resolver vários exercícios.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Sabem o que é estranho? Acho que estudei mais nesta hora do que durante o fim de semana inteiro.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Hoje, quando chegar a casa, talvez consiga simplesmente ir dormir.' },
    ],
    proximaCena: 'noiteLivre',
  },

  // Cena 4 · B · Sugerir os apoios
  ajudarInformar: {
    id: 'ajudarInformar',
    capitulo: 3,
    cenario: 'Patio',
    falas: [
      { quem: 'protagonista', texto: 'Já tentaste perceber se tens direito a algum apoio da universidade?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Estás a falar de bolsas?' },
      { quem: 'protagonista', texto: 'Sim, ou até do estatuto de trabalhador-estudante.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Já ouvi falar nisso, mas nunca percebi muito bem como funciona.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Mas nunca foste perguntar?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Para ser sincero, entre as aulas e o trabalho, fui sempre deixando isso para depois.' },
      { quem: 'protagonista', texto: 'Podemos passar agora pelos serviços académicos, se quiseres.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Está bem. Também não perco nada em perguntar.' },
    ],
    proximaCena: 'ajudarInformarServicos',
  },

  // Cena 4 · B · Nos Serviços Académicos
  ajudarInformarServicos: {
    id: 'ajudarInformarServicos',
    capitulo: 3,
    cenario: 'Servicos',
    passagem: { momento: 'Alguns minutos depois…', local: 'Segunda-feira · Serviços Académicos' },
    falas: [
      { texto: 'Acompanham o Tiago até aos serviços académicos.' },
      { tipo: 'fala', titulo: 'Funcionária', texto: 'Bom dia. Em que posso ajudar?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Queria pedir algumas informações sobre o estatuto de trabalhador-estudante. Trabalho num café e tenho tido dificuldades em conciliar os horários com as aulas.' },
      { texto: 'A funcionária explica-lhe como pode consultar os requisitos e os procedimentos para apresentar o pedido.' },
      { texto: 'Indica-lhe também onde poderá obter informações sobre os apoios financeiros disponíveis.' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'Não fazia ideia de que havia tanta coisa que podia consultar.' },
      { quem: 'protagonista', texto: 'Agora já sabes por onde começar.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Podia ter vindo cá há uns meses…' },
      { quem: 'mariana', expressao: 'contente', texto: 'Vieste hoje. Já é alguma coisa.' },
    ],
    proximaCena: 'noiteLivre',
  },

  // Cena 4 · C · Falar sobre os turnos
  ajudarTurnos: {
    id: 'ajudarTurnos',
    capitulo: 3,
    cenario: 'Patio',
    falas: [
      { quem: 'protagonista', texto: 'Já tentaste falar com o teu patrão sobre os horários?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Já pensei nisso.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'E então?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Tenho medo de que ele arranje outra pessoa que tenha mais disponibilidade.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Há muita gente à procura de trabalho. Se começar a dizer que não posso fazer isto ou aquilo…' },
      { texto: 'O Tiago encolhe os ombros.' },
      { quem: 'protagonista', texto: 'E se lhe mostrasses o teu horário das aulas? Talvez conseguisses trocar alguns turnos sem trabalhar menos horas.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Se conseguisse evitar fechar o café nos dias antes das aulas das oito e meia, já ajudava bastante.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Podes começar por perguntar se isso é possível.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Hoje entro às seis. Vou tentar falar com ele.' },
    ],
    proximaCena: 'ajudarTurnosNoite',
  },

  // Cena 4 · C · A resposta do patrão
  ajudarTurnosNoite: {
    id: 'ajudarTurnosNoite',
    capitulo: 3,
    cenario: 'Quarto',
    passagem: { momento: 'Nessa noite…', local: 'Segunda-feira · Quarto' },
    falas: [
      { tipo: 'aviso', titulo: 'Tiago · Mensagem', texto: 'Malta, falei com o meu patrão.' },
      { quem: 'protagonista', texto: 'Então? Como correu?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Disse que este mês já não consegue alterar os horários todos.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Mas conseguiu trocar dois dos meus turnos da próxima semana.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Já é um começo!' },
      { quem: 'tiago', expressao: 'contente', texto: 'Parece que segunda-feira vou conseguir assistir a uma aula inteira de olhos abertos.' },
      { tipo: 'pensamento', texto: 'Nunca tinha pensado que uma simples alteração de horário pudesse fazer tanta diferença.' },
    ],
    proximaCena: 'noiteLivre',
  },

  // Cena 5 · Já não apareces
  noiteLivre: {
    id: 'noiteLivre',
    capitulo: 3,
    cenario: 'Quarto',
    passagem: { momento: 'Algumas semanas depois…', local: 'Final de janeiro · Quarto' },
    registarSobrecarga: 'tiago',
    falas: [
      { texto: 'O primeiro semestre chegou finalmente ao fim.' },
      { texto: 'Depois de meses de aulas, trabalhos e avaliações, tens uma noite inteira sem qualquer compromisso académico.' },
      { tipo: 'pensamento', texto: 'E agora, o que é que eu faço?' },
      { texto: 'Pegas no telemóvel e começas a percorrer as redes sociais.' },
      { texto: 'Até que uma publicação te chama a atenção.' },
      { tipo: 'aviso', titulo: 'Os teus amigos do secundário publicaram uma fotografia.' },
      { texto: 'A legenda diz «Finalmente conseguimos juntar a malta toda outra vez!»' },
      { texto: 'Reconheces imediatamente o restaurante. Costumavam ir lá depois das aulas.' },
      { tipo: 'pensamento', texto: 'Nem sabia que tinham combinado alguma coisa…' },
      { texto: 'Abres a conversa do antigo grupo de amigos.' },
      { texto: 'Ao percorreres as mensagens, encontras várias a que nunca chegaste a responder.' },
      { tipo: 'aviso', titulo: 'Mensagem antiga', texto: '«Vens cá este fim de semana?»' },
      { tipo: 'aviso', titulo: 'Mensagem antiga', texto: '«Vamos combinar qualquer coisa nas férias?»' },
      { tipo: 'aviso', titulo: 'Mensagem antiga', texto: '«Malta, jantar sexta-feira. Quem alinha?»' },
      { tipo: 'pensamento', texto: 'Afinal, tinham-me convidado.' },
      { texto: 'A última mensagem que enviaste naquele grupo foi há mais de um mês.' },
      { quem: 'protagonista', texto: 'Esta semana não consigo, tenho imensa coisa para fazer. Para a próxima vou.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'amigos',
        texto: 'Enviar uma mensagem aos antigos amigos e tentar combinar um reencontro.',
        proximaCena: 'noiteAmigos',
        registo: 'noiteLivre',
        efeitos: { indicadores: { pressao: -5, apoio: 6 } },
      },
      {
        id: 'desenhar',
        texto: 'Aproveitar as férias para recuperar um passatempo que abandonaste.',
        proximaCena: 'noiteDesenhar',
        registo: 'noiteLivre',
        efeitos: { indicadores: { energia: 8, pressao: -8 } },
      },
      {
        id: 'semestre',
        texto: 'Começar a preparar o segundo semestre para evitar repetir as dificuldades do primeiro.',
        proximaCena: 'noiteSemestre',
        registo: 'noiteLivre',
        efeitos: { indicadores: { energia: -5, pressao: -3, preparacao: 4 } },
      },
    ],
  },

  // Cena 5 · A · Os antigos amigos
  noiteAmigos: {
    id: 'noiteAmigos',
    capitulo: 3,
    cenario: 'Quarto',
    falas: [
      { texto: 'Abres a conversa do grupo e começas a escrever uma mensagem.' },
      { texto: 'Apagas. Voltas a escrever.' },
      { tipo: 'pensamento', texto: 'Como é que se volta a falar num grupo depois de desaparecer durante dois meses?' },
      { quem: 'protagonista', texto: 'Então, ainda aceitam inscrições para o próximo jantar?' },
      { texto: 'Poucos segundos depois, começam a chegar respostas.' },
      { tipo: 'aviso', titulo: 'Nova mensagem', texto: '«OLHA QUEM É!!!»' },
      { tipo: 'aviso', titulo: 'Nova mensagem', texto: '«Pensávamos que já tinhas mudado de identidade.»' },
      { quem: 'protagonista', texto: 'Desculpem lá, andei sem dar notícias por causa da faculdade.' },
      { tipo: 'aviso', titulo: 'Nova mensagem', texto: '«Nós sabemos. Mas também não precisas de acabar o curso para vires jantar connosco.»' },
      { texto: 'Acabas por sorrir.' },
      { texto: 'Depois de algumas mensagens, combinam encontrar-se no sábado seguinte.' },
      { tipo: 'pensamento', texto: 'Estava a complicar tanto uma coisa tão simples.' },
    ],
    proximaCena: 'chamadaMae',
  },

  // Cena 5 · B · O caderno de desenhos
  noiteDesenhar: {
    id: 'noiteDesenhar',
    capitulo: 3,
    cenario: 'Quarto',
    falas: [
      { texto: 'Pousas o telemóvel e olhas em redor do quarto.' },
      { texto: 'Enquanto procuras alguma coisa para fazer, encontras um antigo caderno de desenhos no fundo de uma gaveta.' },
      { texto: 'Começas a folheá-lo.' },
      { texto: 'Reconheces alguns desenhos feitos durante as aulas do secundário, esboços inacabados e ideias que nunca chegaste a desenvolver.' },
      { tipo: 'pensamento', texto: 'Já nem me lembrava disto.' },
      { texto: 'Reparas na data do último desenho. Setembro.' },
      { tipo: 'pensamento', texto: 'Foi mesmo antes de entrar na universidade.' },
      { texto: 'Pegas num lápis e começas a desenhar novamente.' },
      { texto: 'Inicialmente, parece estranho. Apagas várias vezes aquilo que acabaste de fazer.' },
      { texto: 'Aos poucos, deixas de olhar para o relógio.' },
    ],
    proximaCena: 'noiteDesenharDepois',
  },

  // Cena 5 · B · O desenho
  noiteDesenharDepois: {
    id: 'noiteDesenharDepois',
    capitulo: 3,
    cenario: 'Quarto',
    passagem: { momento: 'Uma hora depois…', local: 'Sexta-feira · Quarto' },
    falas: [
      { texto: 'Olhas para o desenho que acabaste de fazer.' },
      { texto: 'Não está perfeito. Provavelmente nem o vais mostrar a ninguém.' },
      { tipo: 'pensamento', texto: 'Já tinha saudades de fazer isto sem ter de entregar a ninguém.' },
    ],
    proximaCena: 'chamadaMae',
  },

  // Cena 5 · C · Preparar o segundo semestre
  noiteSemestre: {
    id: 'noiteSemestre',
    capitulo: 3,
    cenario: 'Quarto',
    falas: [
      { tipo: 'pensamento', texto: 'Se começar agora, talvez consiga evitar aquela confusão toda outra vez.' },
      { texto: 'Abres o computador e consultas as unidades curriculares do próximo semestre.' },
      { texto: 'Começas a criar pastas, a organizar documentos e a procurar materiais de estudo.' },
      { texto: 'Entretanto, recebes uma mensagem.' },
      { tipo: 'aviso', titulo: 'Tiago · Mensagem', texto: '«Finalmente de férias! O que andas a fazer?»' },
      { quem: 'protagonista', texto: 'Estou a organizar umas coisas para o próximo semestre.' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'Tu sabes que o primeiro acabou hoje, certo?' },
      { quem: 'protagonista', texto: 'Precisamente. Quero começar melhor desta vez.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Está bem, mas guarda pelo menos um dia de férias para ti.' },
      { texto: 'Voltas ao computador.' },
      { texto: 'Quando terminas de organizar tudo, já passa da meia-noite.' },
      { tipo: 'pensamento', texto: 'Pelo menos desta vez vou começar com tudo em ordem.' },
      { texto: 'Fechas o computador e voltas a encontrar a fotografia dos teus antigos amigos no telemóvel.' },
      { texto: 'Durante alguns segundos, ficas a olhar para ela.' },
    ],
    proximaCena: 'chamadaMae',
  },

  // Cena 6 · Só queremos o teu bem
  chamadaMae: {
    id: 'chamadaMae',
    capitulo: 3,
    cenario: 'Quarto',
    passagem: { momento: 'Na manhã seguinte…', local: 'Sábado · Quarto' },
    falas: [
      { texto: 'Acordas mais tarde do que o habitual. Pela primeira vez em várias semanas, não precisaste de programar o despertador.' },
      { texto: 'Enquanto tomas o pequeno-almoço, o telemóvel começa a tocar.' },
      { tipo: 'aviso', titulo: 'Chamada recebida', texto: 'Mãe' },
      { quem: 'protagonista', texto: 'Estou, mãe?' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Bom dia! Finalmente consigo falar contigo sem estares a estudar.' },
      { quem: 'protagonista', texto: 'Acabaram ontem os exames. Agora já tenho algum tempo livre.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Então e aquelas notas que já tinham saído? Ainda não me contaste como correu.' },
      { quem: 'protagonista', texto: 'Tive {notaFrequencia} na frequência e {notaTrabalho} no trabalho.' },
    ],
    proximaCena: { decisao: 'resultado', bons: 'maeBons', mistos: 'maeMistos', baixos: 'maeBaixos' },
  },

  // Cena 6 · As duas notas a partir de 14
  maeBons: {
    id: 'maeBons',
    capitulo: 3,
    cenario: 'Quarto',
    falas: [
      { tipo: 'fala', titulo: 'Mãe', texto: 'Muito bem! Sabia que conseguias.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Agora é manter isso no próximo semestre. Se conseguires subir mais um bocadinho, ainda melhor.' },
      { tipo: 'pensamento', texto: 'Ainda nem começaram as aulas e já tenho de melhorar.' },
    ],
    proximaCena: 'maePergunta',
  },

  // Cena 6 · Só uma nota a partir de 14
  maeMistos: {
    id: 'maeMistos',
    capitulo: 3,
    cenario: 'Quarto',
    falas: [
      { tipo: 'fala', titulo: 'Mãe', texto: 'Uma delas até foi bastante boa. O que aconteceu na outra?' },
      { quem: 'protagonista', texto: 'Foi uma semana complicada. Tivemos muita coisa para entregar ao mesmo tempo.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Tens de começar a organizar-te mais cedo. Tu sempre conseguiste tirar boas notas.' },
      { tipo: 'pensamento', texto: 'Estava à espera que perguntasse pela outra primeiro.' },
    ],
    proximaCena: 'maePergunta',
  },

  // Cena 6 · As duas notas abaixo de 14
  maeBaixos: {
    id: 'maeBaixos',
    capitulo: 3,
    cenario: 'Quarto',
    falas: [
      { texto: 'Do outro lado da chamada, há alguns segundos de silêncio.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Estava à espera de um bocadinho mais, para ser sincera.' },
      { quem: 'protagonista', texto: 'Eu também.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Sabes que estamos a fazer um esforço para conseguires estar aí. Só queremos que aproveites esta oportunidade.' },
      { tipo: 'pensamento', texto: 'Como se eu não pensasse nisso todos os dias.' },
    ],
    proximaCena: 'maePergunta',
  },

  // Cena 6 · Ponto de reencontro
  maePergunta: {
    id: 'maePergunta',
    capitulo: 3,
    cenario: 'Quarto',
    falas: [
      { tipo: 'fala', titulo: 'Mãe', texto: 'Mas pronto, já chega de falar da faculdade. O que tens feito desde que acabaram os exames?' },
      {
        quem: 'protagonista',
        texto: {
          decisao: 'noiteLivre',
          amigos: 'Voltei a falar com a malta do secundário. Até já combinámos um jantar.',
          desenhar: 'Encontrei aquele caderno antigo e voltei a desenhar.',
          semestre: 'Estive a organizar algumas coisas para o próximo semestre.',
        },
      },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Olha, já agora… Está tudo bem contigo?' },
      { quem: 'protagonista', texto: 'Como assim?' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Ultimamente, sempre que falamos, estás com pressa, tens trabalhos para fazer ou estás a estudar.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Às vezes fico com a sensação de que nem sei bem como estão a correr as coisas aí.' },
      { texto: 'Ficas alguns segundos em silêncio.' },
      { tipo: 'pensamento', texto: 'Há tanta coisa que podia contar…' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'contar',
        texto: 'Contar à tua mãe as dificuldades que sentiste ao longo do semestre.',
        proximaCena: 'maeContar',
        registo: 'chamadaMae',
        efeitos: { indicadores: { pressao: -8, apoio: 6 } },
      },
      {
        id: 'esconder',
        texto: 'Dizer que está tudo bem para evitar preocupá-la.',
        proximaCena: 'maeEsconder',
        registo: 'chamadaMae',
        efeitos: { indicadores: {} },
      },
      {
        id: 'expectativas',
        texto: 'Explicar que as expectativas em relação às notas também te fazem sentir pressão.',
        proximaCena: 'maeExpectativas',
        registo: 'chamadaMae',
        efeitos: { indicadores: { energia: -2, pressao: -6, apoio: 3 } },
      },
    ],
  },

  // Cena 6 · A · Partilhar as dificuldades
  maeContar: {
    id: 'maeContar',
    capitulo: 3,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Para dizer a verdade, não foi tão fácil como estava à espera.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Então? O que aconteceu?' },
      { quem: 'protagonista', texto: 'Não foi propriamente uma coisa. Foram várias ao mesmo tempo.' },
      { quem: 'protagonista', texto: 'As avaliações, os trabalhos, conhecer pessoas novas… Às vezes parecia que, por mais que fizesse, havia sempre alguma coisa a ficar para trás.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'E porque é que nunca me disseste nada?' },
      { quem: 'protagonista', texto: 'Porque não queria que ficasses preocupada. E também porque achei que conseguia resolver tudo.' },
      { texto: 'Do outro lado da chamada, ouves um pequeno suspiro.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Sabes, quando saíste de casa, a minha maior preocupação era que não te conseguisses adaptar.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Depois começaste a falar da Mariana, do Tiago, dos trabalhos… Parecia que estava tudo a correr bem.' },
      { quem: 'protagonista', texto: 'Houve muita coisa que correu bem. Só não foi tudo.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Não precisas de esperar que as coisas corram bem para me ligares.' },
      { texto: 'A conversa prolonga-se durante mais algum tempo. Pela primeira vez em meses, falam sobre a universidade sem consultar uma única classificação.' },
      { tipo: 'pensamento', texto: 'Se calhar já devia ter tido esta conversa há mais tempo.' },
    ],
    proximaCena: 'fimCapitulo3',
  },

  // Cena 6 · B · Evitar preocupar a mãe
  maeEsconder: {
    id: 'maeEsconder',
    capitulo: 3,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Sim, mãe. Está tudo bem. Foi só uma fase com mais trabalho.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Tens a certeza?' },
      { quem: 'protagonista', texto: 'Tenho. Agora já estou de férias, não te preocupes.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Está bem. Aproveita para descansar um bocadinho, então.' },
      { quem: 'protagonista', texto: 'Vou aproveitar.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'E vê lá se apareces cá em casa mais vezes. Até já me estou a esquecer da tua cara.' },
      { quem: 'protagonista', texto: 'Também não exageres.' },
      { texto: 'Despedem-se e a chamada termina.' },
      { texto: 'Ficas alguns segundos a olhar para o telemóvel.' },
      {
        tipo: 'pensamento',
        texto: {
          pressao: 'Nem sei porque disse que estava tudo bem.',
          energia: 'Hoje também não tinha energia para explicar tudo.',
          apoio: 'Talvez fale sobre isto com a Mariana ou com o Tiago.',
          equilibrado: 'Agora preciso é de aproveitar estes dias. Depois logo se vê.',
        },
      },
      { texto: 'Pousas o telemóvel e terminas o pequeno-almoço.' },
    ],
    aoSair: { pressao: 3 },
    proximaCena: 'fimCapitulo3',
  },

  // Cena 6 · C · Falar das expectativas
  maeExpectativas: {
    id: 'maeExpectativas',
    capitulo: 3,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Mãe, posso dizer-te uma coisa sem ficares chateada?' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Claro. Diz.' },
      { quem: 'protagonista', texto: 'Às vezes, quando falamos sobre as notas, fico com a sensação de que nunca é suficiente.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Como assim? Nós só queremos que tenhas um bom futuro.' },
      { quem: 'protagonista', texto: 'Eu sei. Mas já passo tanto tempo a preocupar-me com isso que, quando me perguntam pelas notas, parece que tenho de justificar tudo outra vez.' },
      {
        quem: 'protagonista',
        texto: {
          decisao: 'resultado',
          bons: 'Mesmo quando tenho boas notas, já estamos a falar em fazer melhor para o semestre seguinte.',
          mistos: 'Quando tenho uma nota boa e outra menos boa, acabamos sempre a falar da que correu pior.',
          baixos: 'Quando falas no esforço que fazem para eu estar aqui, fico a pensar que vos estou a desiludir.',
        },
      },
      { texto: 'Há alguns segundos de silêncio.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Não sabia que te sentias assim.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Acho que às vezes me esqueço de que já tens pressão suficiente aí.' },
      { quem: 'protagonista', texto: 'Só gostava que, de vez em quando, me perguntassem como estou antes de perguntarem quanto tive.' },
      { texto: 'A tua mãe demora alguns segundos a responder.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Está bem. Então deixa-me começar outra vez.' },
      { tipo: 'fala', titulo: 'Mãe', texto: 'Como estás?' },
      { tipo: 'pensamento', texto: 'Desta vez, talvez consiga responder a sério.' },
    ],
    proximaCena: 'fimCapitulo3',
  },

  // Fim do capítulo
  fimCapitulo3: {
    id: 'fimCapitulo3',
    capitulo: 3,
    cenario: 'Quarto',
    falas: [
      { tipo: 'aviso', titulo: 'Fim do Capítulo 3', texto: 'Está tudo bem?' },
    ],
    proximaCena: 'cincoMesesDepois',
  },
}

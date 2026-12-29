// Cenas do Capítulo 2. O formato está explicado em cenas.js.

// Efeitos que se repetem quando se sai de uma cena ("aoSair").
const noiteNormal = { energia: 15, pressao: -3 }
const noiteCurta = { energia: 5 }
const doisDias = { energia: 8 } // de segunda a quarta-feira
const pausaAlmoco = { energia: 10 } // depois da frequência
const frequenciaPartilhada = { pressao: 10 } // a turma recebe a frequência antiga

export const cenasCapitulo2 = {
  // Cena 1 · As primeiras avaliações
  primeirasAvaliacoes: {
    id: 'primeirasAvaliacoes',
    capitulo: 2,
    cenario: 'Sala_aula',
    passagem: { momento: 'Capítulo 2', local: 'Semana 4 · Sala de aula' },
    falas: [
      { texto: 'Já passou quase um mês desde o início das aulas. A novidade dos primeiros dias começa a desaparecer e a rotina universitária torna-se cada vez mais familiar.' },
      { texto: 'Entretanto, os professores começam a marcar as primeiras avaliações.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Antes de terminarmos a aula, aproveito para informar que a primeira frequência será na próxima sexta-feira. A matéria será toda a que abordámos até agora.' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'Toda?' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Toda.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Era só para confirmar…' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Ainda nem organizei os apontamentos das primeiras aulas.' },
      { tipo: 'pensamento', texto: 'Talvez devesse ter começado a estudar mais cedo.' },
    ],
    proximaCena: 'trabalhoPratico',
  },

  // Cena 2 · A entrega na véspera
  trabalhoPratico: {
    id: 'trabalhoPratico',
    capitulo: 2,
    cenario: 'Patio',
    passagem: { momento: 'No fim da aula', local: 'Exterior da universidade' },
    falas: [
      { texto: 'Enquanto sais da sala, recebes uma notificação da plataforma académica.' },
      { tipo: 'aviso', titulo: 'Novo trabalho publicado · Trabalho Prático 1', texto: '• Grupos de três elementos.\n• Entrega na quinta-feira da próxima semana.\n• Apresentação oral na semana seguinte.\n• Avaliação individual da participação na apresentação.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Esperem lá… A entrega é na véspera da frequência?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Começámos bem.' },
      { quem: 'protagonista', texto: 'E ainda temos as outras aulas todas pelo meio.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Ficamos os três outra vez?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Por mim, sim. Mas desta vez convinha começarmos cedo.' },
      { texto: 'Consultas o calendário. Pela primeira vez desde que entraste na universidade, tens duas avaliações importantes praticamente em simultâneo.' },
    ],
    proximaCena: 'porOndeComecar',
  },

  // Cena 3 · Por onde começar?
  porOndeComecar: {
    id: 'porOndeComecar',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Nessa mesma noite', local: 'Quarto' },
    falas: [
      { texto: 'São 20h30. Abres o computador e colocas os apontamentos em cima da secretária.' },
      { texto: 'Tens uma frequência para estudar, um trabalho para começar e várias aulas por rever.\nEntretanto, recebes uma mensagem.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Pessoal, querem fazer uma chamada agora para começarmos a dividir o trabalho?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Por mim pode ser, mas hoje não consigo ficar até muito tarde.' },
      { texto: 'Olhas para os apontamentos que acabaste de abrir. Tinhas planeado começar a estudar para a frequência esta noite.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'participar',
        texto: 'Participar na chamada e começar o trabalho de grupo.',
        proximaCena: 'chamadaParticipar',
        registo: 'chamada',
        efeitos: { indicadores: { energia: -14, pressao: 5, preparacao: 6, apoio: 5 } },
      },
      {
        id: 'estudar',
        texto: 'Dar prioridade ao estudo para a frequência.',
        proximaCena: 'chamadaEstudar',
        registo: 'chamada',
        efeitos: { indicadores: { energia: -10, pressao: 7, preparacao: 10 } },
      },
      {
        id: 'curta',
        texto: 'Propor uma chamada mais curta e dividir o tempo entre as duas tarefas.',
        proximaCena: 'chamadaCurta',
        registo: 'chamada',
        efeitos: { indicadores: { energia: -8, pressao: 3, preparacao: 6, apoio: 2 } },
      },
    ],
  },

  // Cena 4 · A · Participar na chamada
  chamadaParticipar: {
    id: 'chamadaParticipar',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Sim, podemos começar agora.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Perfeito! Já criei um documento para irmos colocando as ideias.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Isto hoje ainda fica encaminhado.' },
      { texto: 'A chamada começa. Entre a leitura do enunciado, a divisão das tarefas e algumas conversas pelo meio, acabas por perder a noção do tempo.' },
      { texto: 'Quando desligas a chamada, são 22h47.' },
      { tipo: 'pensamento', texto: 'Era suposto ter estudado hoje…' },
      { texto: 'Olhas para os apontamentos, mas o cansaço começa a fazer-se sentir. Decides deixar o estudo para amanhã.' },
    ],
    proximaCena: 'conviteSaida',
  },

  // Cena 4 · B · Dar prioridade ao estudo
  chamadaEstudar: {
    id: 'chamadaEstudar',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Hoje não consigo. Queria mesmo começar a estudar para a frequência. Depois digam-me o que decidiram.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Está bem, depois mandamos tudo para o grupo.' },
      { texto: 'Colocas o telemóvel em silêncio e começas a estudar. Consegues rever uma parte considerável da matéria.\nDuas horas depois, consultas o telemóvel.' },
      { tipo: 'aviso', titulo: '32 mensagens por ler' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Já dividimos as tarefas. Ficou a última parte para ti, pode ser?' },
      { texto: 'Abres o enunciado e percebes que te calhou precisamente a parte que menos percebes.' },
      { tipo: 'pensamento', texto: 'Se calhar devia ter participado na chamada…' },
    ],
    proximaCena: 'conviteSaida',
  },

  // Cena 4 · C · Chamada mais curta
  chamadaCurta: {
    id: 'chamadaCurta',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Podemos fazer uma chamada de meia hora? Queria aproveitar o resto da noite para estudar.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Por mim, tudo bem.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Até me dá jeito.' },
      { texto: 'Conseguem dividir as tarefas e definir uma data para voltar a reunir. No entanto, ficam algumas dúvidas por esclarecer.' },
      { texto: 'Depois da chamada, voltas aos apontamentos.' },
      { tipo: 'pensamento', texto: 'Vamos lá ver quanto é que ainda consigo fazer hoje.' },
      { texto: 'Consegues rever parte da matéria antes de te deitares.' },
    ],
    proximaCena: 'conviteSaida',
  },

  // Cena 5 · Um convite inesperado
  conviteSaida: {
    id: 'conviteSaida',
    capitulo: 2,
    cenario: 'Convivio',
    passagem: { momento: 'Três dias depois', local: 'Sala de convívio' },
    falas: [
      { texto: 'A semana tem sido preenchida entre aulas, trabalhos e momentos de estudo. Durante um intervalo, enquanto consultas o calendário, o Tiago aproxima-se.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Então, sexta-feira vamos sair, certo?' },
      { quem: 'protagonista', texto: 'Sexta-feira?' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Não viste no grupo da turma? Estão a organizar uma saída para o pessoal do curso.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Precisamos de espairecer um bocado. Ainda agora começaram as aulas e já só falamos de trabalhos.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Eu vou. Também ainda temos o fim de semana para estudar.' },
      { texto: 'Voltas a olhar para o calendário. Na próxima quinta-feira tens a entrega do trabalho e, no dia seguinte, a frequência.' },
      { texto: 'Já tinhas planeado aproveitar a noite de sexta-feira para adiantar algumas tarefas.' },
      { tipo: 'pensamento', texto: 'Até me apetecia ir… Mas também não queria ficar com tudo para a última hora.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'sair',
        texto: 'Aceitar o convite e sair com os colegas.',
        proximaCena: 'sairAceitar',
        registo: 'saidaSexta',
        efeitos: { indicadores: { energia: -25, pressao: -12, apoio: 15 } },
      },
      {
        id: 'ficar',
        texto: 'Recusar o convite e ficar em casa a trabalhar.',
        proximaCena: 'ficarRecusar',
        registo: 'saidaSexta',
        efeitos: { indicadores: { energia: -10, pressao: -5, preparacao: 20 } },
      },
      {
        id: 'jantar',
        texto: 'Ir jantar com os colegas e regressar mais cedo.',
        proximaCena: 'jantarAceitar',
        registo: 'saidaSexta',
        efeitos: { indicadores: { energia: -15, pressao: -7, preparacao: 5, apoio: 8 } },
      },
    ],
  },

  // Cena 6 · A · Aceitar o convite
  sairAceitar: {
    id: 'sairAceitar',
    capitulo: 2,
    registarSobrecarga: 'saidaSexta',
    cenario: 'Convivio',
    falas: [
      { quem: 'protagonista', texto: 'Está bem, contem comigo. Também preciso de sair um bocado.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Finalmente alguém que me compreende!' },
    ],
    proximaCena: 'sairNoite',
  },

  // Cena 6 · A · A noite com os colegas
  sairNoite: {
    id: 'sairNoite',
    capitulo: 2,
    cenario: 'Discoteca',
    passagem: { momento: 'Sexta-feira à noite', local: 'Saída com os colegas' },
    falas: [
      { texto: 'A noite acaba por ser bastante divertida. Conheces melhor alguns colegas de turma e, durante algumas horas, consegues esquecer as preocupações da universidade.' },
      { texto: 'Entre conversas e gargalhadas, acabas por ficar mais tempo do que tinhas planeado.' },
    ],
    proximaCena: 'sairQuarto',
  },

  // Cena 6 · A · O regresso a casa
  sairQuarto: {
    id: 'sairQuarto',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: '3h42', local: 'Quarto' },
    falas: [
      { texto: 'São 3h42 quando finalmente chegas a casa. Pousas o telemóvel na mesa de cabeceira e reparas no despertador programado para as nove da manhã.' },
      { tipo: 'pensamento', texto: 'Acho que amanhã o estudo vai começar um bocadinho mais tarde…' },
    ],
    aoSair: noiteCurta,
    proximaCena: 'sairManha',
  },

  // Cena 6 · B · Recusar o convite
  ficarRecusar: {
    id: 'ficarRecusar',
    capitulo: 2,
    registarSobrecarga: 'saidaSexta',
    cenario: 'Convivio',
    falas: [
      { quem: 'protagonista', texto: 'Acho que vou ficar por casa. Ainda tenho muita coisa para fazer.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Está bem, fica para uma próxima!' },
    ],
    proximaCena: 'ficarQuarto',
  },

  // Cena 6 · B · A noite em casa
  ficarQuarto: {
    id: 'ficarQuarto',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Sexta-feira à noite', local: 'Quarto' },
    falas: [
      { texto: 'Depois de jantar, ligas o computador e começas a trabalhar. Consegues adiantar uma parte considerável das tarefas que tinhas planeado.' },
      { texto: 'Durante uma pequena pausa, pegas no telemóvel.' },
      { tipo: 'aviso', titulo: 'Mariana publicou uma história.' },
      { texto: 'Abres a publicação. Reconheces vários colegas de turma, incluindo a Mariana e o Tiago. Parecem estar a divertir-se bastante.' },
      { tipo: 'pensamento', texto: 'Se calhar também podia ter ido…' },
      { texto: 'Pousas o telemóvel e voltas ao trabalho. Desta vez, tens alguma dificuldade em recuperar a concentração.' },
    ],
    aoSair: noiteNormal,
    proximaCena: 'ficarManha',
  },

  // Cena 6 · C · Aceitar só o jantar
  jantarAceitar: {
    id: 'jantarAceitar',
    capitulo: 2,
    registarSobrecarga: 'saidaSexta',
    cenario: 'Convivio',
    falas: [
      { quem: 'protagonista', texto: 'Vou jantar convosco, mas depois tenho de voltar para casa.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Isso é o que dizem todos.' },
      { quem: 'protagonista', texto: 'Desta vez estou mesmo a falar a sério.' },
    ],
    proximaCena: 'jantarFim',
  },

  // Cena 6 · C · O fim do jantar
  jantarFim: {
    id: 'jantarFim',
    capitulo: 2,
    cenario: 'Restaurante',
    passagem: { momento: 'Sexta-feira à noite', local: 'Fim do jantar' },
    falas: [
      { texto: 'São 22h45. Os teus colegas começam a organizar-se para continuar a noite.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Então, vens connosco?' },
      { quem: 'protagonista', texto: 'Hoje não. Amanhã quero acordar cedo para estudar.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Vá, só mais um bocadinho!' },
      { quem: 'protagonista', texto: 'Divirtam-se, depois contem-me como correu.' },
    ],
    proximaCena: 'jantarQuarto',
  },

  // Cena 6 · C · O regresso a casa
  jantarQuarto: {
    id: 'jantarQuarto',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Mais tarde', local: 'Quarto' },
    falas: [
      { texto: 'Chegas a casa ainda com algum tempo disponível. Consegues organizar os apontamentos e preparar aquilo que pretendes estudar no dia seguinte.' },
      { tipo: 'pensamento', texto: 'Agora é só conseguir levantar-me quando o despertador tocar.' },
    ],
    aoSair: noiteNormal,
    proximaCena: 'jantarManha',
  },

  // Cena 7 · A · Depois de sair à noite
  sairManha: {
    id: 'sairManha',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Sábado de manhã', local: 'Quarto' },
    falas: [
      { texto: 'O despertador toca às nove da manhã. Ainda de olhos fechados, estendes o braço e desligas o alarme.\nQuando voltas a acordar, são 12h37.' },
      { tipo: 'pensamento', texto: 'Era só mais cinco minutos…' },
      { texto: 'Pegas no telemóvel e encontras várias fotografias da noite anterior. Acabas por te rir ao recordar alguns momentos.' },
      { texto: 'Apesar de te teres divertido, perdeste praticamente toda a manhã que tinhas reservado para estudar.' },
    ],
    proximaCena: 'mensagensTurma',
  },

  // Cena 7 · B · Depois de ficar em casa
  ficarManha: {
    id: 'ficarManha',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Sábado de manhã', local: 'Quarto' },
    falas: [
      { texto: 'Acordas por volta das nove da manhã. Depois de tomares o pequeno-almoço, sentas-te à secretária.' },
      { texto: 'Graças ao trabalho que adiantaste ontem, tens menos tarefas pendentes para este fim de semana.' },
      { tipo: 'pensamento', texto: 'Pelo menos hoje já não tenho tanta coisa para fazer.' },
      { texto: 'Antes de começares a estudar, voltas a encontrar algumas publicações da noite anterior nas redes sociais.' },
      { tipo: 'pensamento', texto: 'Para a próxima também vou.' },
    ],
    proximaCena: 'mensagensTurma',
  },

  // Cena 7 · C · Depois do jantar
  jantarManha: {
    id: 'jantarManha',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Sábado de manhã', local: 'Quarto' },
    falas: [
      { texto: 'O despertador toca às nove da manhã. Desta vez, consegues levantar-te sem grande dificuldade.' },
      { texto: 'Os apontamentos que organizaste na noite anterior estão em cima da secretária, prontos para começares a estudar.' },
      { tipo: 'pensamento', texto: 'Ainda bem que não fiquei até mais tarde.' },
    ],
    proximaCena: 'mensagensTurma',
  },

  // Cena 8 · Afinal, já toda a gente começou?
  mensagensTurma: {
    id: 'mensagensTurma',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Sábado à tarde', local: 'Quarto' },
    falas: [
      { texto: 'São 15h30. Enquanto tentas resolver alguns exercícios para a frequência, recebes uma notificação do grupo da turma.' },
      { tipo: 'aviso', titulo: 'Grupo da turma — 14 mensagens por ler', texto: '«Alguém já acabou os exercícios todos?»\n«Eu já vou na segunda revisão da matéria.»\n«Se alguém precisar, tenho os resumos praticamente acabados.»\n«O nosso grupo já terminou o trabalho, agora é só estudar.»' },
      { texto: 'Olhas para os teus apontamentos e para o documento do trabalho de grupo, ainda incompleto.' },
      { tipo: 'pensamento', texto: 'Como é que já têm isso tudo feito? Será que estou assim tão atrás?' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Diz-me uma coisa… Já conseguiste estudar a matéria toda?' },
      { quem: 'protagonista', texto: 'Ainda não. Porquê?' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Estava a ver as mensagens do grupo e comecei a entrar em pânico. Ainda nem cheguei a metade.' },
      { quem: 'protagonista', texto: 'Por acaso estava a pensar exatamente no mesmo.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Ao menos não sou a única ahahah.' },
    ],
    proximaCena: 'pedidoTiago',
  },

  // Cena 9 · Mais uma responsabilidade
  pedidoTiago: {
    id: 'pedidoTiago',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { texto: 'Poucos minutos depois, o Tiago envia uma mensagem para o vosso grupo de trabalho.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Pessoal, temos um pequeno problema.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'O que aconteceu?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Estou a trabalhar num café ao fim de semana e pediram-me para substituir um colega amanhã.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Estava a contar acabar a minha parte do trabalho no domingo, mas agora não sei se vou conseguir.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Ainda te falta muita coisa?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'A parte mais complicada, basicamente.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Algum de vocês conseguia adiantar isso amanhã?' },
      { texto: 'Olhas para o calendário. Ainda tens a tua parte do trabalho para terminar e uma frequência para preparar.' },
      { tipo: 'pensamento', texto: 'Já tenho tanta coisa para fazer… Mas também não queria deixá-lo ficar mal.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'aceitar',
        texto: 'Aceitar fazer a parte do Tiago.',
        proximaCena: 'tiagoAceitar',
        registo: 'pedidoTiago',
        efeitos: { indicadores: { energia: -13, pressao: 9, apoio: 3 } },
      },
      {
        id: 'recusar',
        texto: 'Recusar e explicar que já tens demasiadas tarefas.',
        proximaCena: 'tiagoRecusar',
        registo: 'pedidoTiago',
        efeitos: { indicadores: { energia: -8, pressao: 4, preparacao: 10 } },
      },
      {
        id: 'dividir',
        texto: 'Propor uma nova divisão do trabalho entre os três.',
        proximaCena: 'tiagoDividir',
        registo: 'pedidoTiago',
        efeitos: { indicadores: { energia: -7, pressao: 2, preparacao: 5, apoio: 2 } },
      },
    ],
  },

  // Cena 10 · A · Fazer a parte do Tiago
  tiagoAceitar: {
    id: 'tiagoAceitar',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Eu posso tratar disso amanhã. Depois manda-me o que já tens feito.' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'A sério? Estás a salvar-me a vida!' },
      { quem: 'tiago', expressao: 'contente', texto: 'Fico-te a dever uma.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Mas consegues fazer isso tudo? Ainda temos a frequência.' },
      { quem: 'protagonista', texto: 'Sim, tranquilo. Depois arranjo tempo.' },
      { texto: 'Fechas a conversa e voltas a olhar para o calendário.' },
      { tipo: 'pensamento', texto: 'Agora é que não sei onde é que vou arranjar esse tempo…' },
    ],
    proximaCena: 'tiagoAceitarDomingo',
  },

  // Cena 10 · A · Domingo à noite
  tiagoAceitarDomingo: {
    id: 'tiagoAceitarDomingo',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Domingo à noite', local: 'Quarto' },
    falas: [
      { texto: 'São 23h18. Finalmente terminas a parte do Tiago e envias o documento para o grupo.' },
      { texto: 'Ainda tens os apontamentos da frequência abertos ao lado do computador. Praticamente não lhes tocaste durante todo o dia.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Acabei de sair do trabalho. Muito obrigado mesmo!' },
      { tipo: 'pensamento', texto: 'Pelo menos já está feito. Amanhã compenso o estudo.' },
    ],
    aoSair: noiteNormal,
    proximaCena: 'segundaFeira',
  },

  // Cena 10 · B · Recusar o pedido
  tiagoRecusar: {
    id: 'tiagoRecusar',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Desculpa, Tiago, mas acho que não vou conseguir. Ainda tenho a minha parte para acabar e quase não estudei para a frequência.' },
      { tipo: 'pensamento', texto: 'Se calhar devia ter aceitado…' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Tranquilo, eu percebo. Vou tentar adiantar alguma coisa quando chegar a casa.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Se precisares de ajuda com alguma dúvida, manda mensagem.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Obrigado, pessoal.' },
    ],
    proximaCena: 'tiagoRecusarDomingo',
  },

  // Cena 10 · B · Domingo à noite
  tiagoRecusarDomingo: {
    id: 'tiagoRecusarDomingo',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Domingo à noite', local: 'Quarto' },
    falas: [
      { texto: 'Conseguiste terminar a tua parte do trabalho e rever uma quantidade considerável de matéria.' },
      { texto: 'Antes de desligares o computador, decides consultar o documento partilhado.\nA parte do Tiago continua praticamente em branco.' },
      { tipo: 'pensamento', texto: 'Espero que ele consiga acabar aquilo a tempo…' },
    ],
    aoSair: noiteNormal,
    proximaCena: 'segundaFeira',
  },

  // Cena 10 · C · Dividir o que falta
  tiagoDividir: {
    id: 'tiagoDividir',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'E se dividíssemos o que falta pelos três? Assim ninguém fica com isso tudo.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Por mim pode ser, mas também preciso de estudar amanhã.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Eu consigo fazer alguma coisa quando sair do café.' },
      { quem: 'protagonista', texto: 'Então fazemos assim. Eu e a Mariana adiantamos uma parte e tu acabas o resto quando chegares.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Combinado. Obrigado aos dois!' },
      { quem: 'mariana', expressao: 'contente', texto: 'Para a próxima escolhemos um trabalho que se faça sozinho.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Ou uma frequência que se estude sozinha.' },
    ],
    proximaCena: 'tiagoDividirDomingo',
  },

  // Cena 10 · C · Domingo à noite
  tiagoDividirDomingo: {
    id: 'tiagoDividirDomingo',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Domingo à noite', local: 'Quarto' },
    falas: [
      { texto: 'Conseguiste adiantar a tua parte do trabalho, realizar algumas das tarefas do Tiago e estudar durante algum tempo.' },
      { texto: 'No entanto, a reorganização acabou por ocupar mais tempo do que esperavas.\nEntretanto, recebes uma mensagem da Mariana.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Já acabei a minha parte. Agora só me apetece dormir durante três dias.' },
      { quem: 'protagonista', texto: 'Somos dois.' },
    ],
    aoSair: noiteNormal,
    proximaCena: 'segundaFeira',
  },

  // Cena 11 · Já é segunda-feira?
  segundaFeira: {
    id: 'segundaFeira',
    capitulo: 2,
    cenario: 'Sala_aula',
    passagem: { momento: 'Segunda-feira de manhã', local: 'Semana 5 · Sala de aula' },
    falas: [
      { texto: 'O fim de semana passou mais depressa do que esperavas. Faltam três dias para a entrega do trabalho e quatro para a frequência.' },
      { texto: 'Entras na sala e encontras a Mariana e o Tiago nos lugares habituais.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Bom dia, sobreviventes.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Ainda estou a tentar perceber onde é que ficou o meu fim de semana.' },
      { quem: 'protagonista', texto: 'Se o encontrares, avisa.' },
      { texto: 'O professor entra na sala e começa a preparar a aula.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Antes de começarmos, como sabem, temos a frequência na sexta-feira. Hoje vamos aproveitar parte da aula para resolver alguns exercícios semelhantes aos que poderão encontrar na avaliação.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Finalmente uma boa notícia.' },
      { texto: 'O professor projeta o primeiro exercício.\nPassam alguns minutos.\nLês o enunciado uma vez. Depois outra. E mais uma.' },
      { texto: 'Olhas à tua volta e reparas que vários colegas já começaram a escrever.' },
      { tipo: 'pensamento', texto: 'Isto foi dado nas aulas?' },
      { texto: 'Olhas para a Mariana, que parece igualmente confusa.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Tu percebeste alguma coisa disto?' },
      { quem: 'protagonista', texto: 'Estava precisamente a pensar perguntar-te o mesmo.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Alguma dúvida até agora?' },
      { texto: 'A sala permanece em silêncio.' },
      { tipo: 'pensamento', texto: 'Se calhar sou eu que devia saber isto…' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'perguntar',
        texto: 'Levantar a mão e pedir ao professor que explique novamente.',
        proximaCena: 'duvidaPerguntar',
        registo: 'duvidaAula',
        efeitos: { indicadores: { energia: -3, pressao: -4, preparacao: 7 } },
      },
      {
        id: 'silencio',
        texto: 'Ficar em silêncio e tentar perceber em casa, por conta própria.',
        proximaCena: 'duvidaSilencio',
        registo: 'duvidaAula',
        efeitos: { indicadores: { energia: -10, pressao: 5, preparacao: 4 } },
      },
      {
        id: 'privado',
        texto: 'Perguntar ao professor no final da aula, em privado.',
        proximaCena: 'duvidaPrivado',
        registo: 'duvidaAula',
        efeitos: { indicadores: { energia: -4, pressao: -3, preparacao: 7 } },
      },
    ],
  },

  // Cena 12 · A · Perguntar na aula
  duvidaPerguntar: {
    id: 'duvidaPerguntar',
    capitulo: 2,
    cenario: 'Sala_aula',
    falas: [
      { texto: 'Hesitas durante alguns segundos, mas acabas por levantar a mão.' },
      { quem: 'protagonista', texto: 'Professor, podia explicar outra vez como se começa o exercício? Não consegui perceber muito bem.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Claro. Mais alguém teve dificuldades nesta parte?' },
      { texto: 'Para tua surpresa, várias pessoas levantam a mão. Entre elas, a Mariana e o Tiago.' },
      { tipo: 'pensamento', texto: 'Então, mas ninguém dizia nada?' },
      { texto: 'O professor volta a explicar o exercício, desta vez mais lentamente.\nAos poucos, tudo começa a fazer sentido.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Ainda bem que perguntaste. Já estava completamente perdida.' },
      { quem: 'protagonista', texto: 'Pensei que era só eu.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Eu ainda estava a copiar o enunciado.' },
    ],
    aoSair: doisDias,
    proximaCena: 'juntarPartes',
  },

  // Cena 12 · B · Ficar em silêncio
  duvidaSilencio: {
    id: 'duvidaSilencio',
    capitulo: 2,
    cenario: 'Sala_aula',
    falas: [
      { texto: 'Decides não levantar a mão. Talvez com mais tempo e alguma pesquisa consigas perceber a resolução.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Se ninguém tem dúvidas, vamos passar ao próximo exercício.' },
      { tipo: 'pensamento', texto: 'Já?' },
      { texto: 'O exercício seguinte depende precisamente da matéria que não conseguiste compreender.' },
      { texto: 'Durante o resto da aula, limitas-te a copiar as resoluções, na esperança de conseguires perceber tudo mais tarde.' },
    ],
    proximaCena: 'duvidaQuarto',
  },

  // Cena 12 · B · Tentar perceber em casa
  duvidaQuarto: {
    id: 'duvidaQuarto',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Nessa mesma noite', local: 'Quarto' },
    falas: [
      { texto: 'São 21h15. Tens os apontamentos abertos, três vídeos em separadores diferentes e um exercício ainda por resolver.' },
      { tipo: 'pensamento', texto: 'Este explica de uma maneira, o outro explica de outra…' },
      { texto: 'Depois de várias tentativas, consegues finalmente resolver o primeiro exercício.\nOlhas para o relógio.\nSão 22h36.' },
      { tipo: 'pensamento', texto: 'Boa. Agora só faltam os outros sete.' },
    ],
    aoSair: doisDias,
    proximaCena: 'juntarPartes',
  },

  // Cena 12 · C · Perguntar no fim da aula
  duvidaPrivado: {
    id: 'duvidaPrivado',
    capitulo: 2,
    cenario: 'Sala_aula',
    falas: [
      { texto: 'Decides esperar pelo fim da aula para esclarecer as tuas dúvidas.\nEnquanto os restantes colegas começam a arrumar as coisas, aproximas-te do professor.' },
      { quem: 'protagonista', texto: 'Professor, tem só um bocadinho? Fiquei com algumas dúvidas naquele primeiro exercício.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Claro, mostra-me onde tiveste dificuldades.' },
      { texto: 'Explicas aquilo que não conseguiste compreender.\nO professor pega numa folha e resolve contigo os primeiros passos do exercício.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Estás a ver? A partir daqui já consegues continuar?' },
      { quem: 'protagonista', texto: 'Ah, já percebi! Estava a complicar demasiado.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'É normal. Se voltares a ter dúvidas, podes sempre perguntar.' },
      { texto: 'Quando sais da sala, encontras a Mariana e o Tiago à tua espera.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Então, já percebeste aquilo?' },
      { quem: 'protagonista', texto: 'Acho que sim.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Excelente. Temos professor particular.' },
      { quem: 'protagonista', texto: 'Isso vai sair caro.' },
    ],
    aoSair: doisDias,
    proximaCena: 'juntarPartes',
  },

  // Cena 13 · Está quase, certo?
  juntarPartes: {
    id: 'juntarPartes',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Quarta-feira à noite', local: 'Quarto' },
    falas: [
      { texto: 'Os últimos dois dias passaram entre aulas, exercícios e tentativas de terminar o trabalho de grupo.' },
      { texto: 'A entrega é amanhã, até às 23h59, e a frequência realiza-se na sexta-feira de manhã.\nSão 21h42 quando recebes uma notificação.' },
      { tipo: 'aviso', titulo: 'Grupo de trabalho — 3 mensagens por ler', texto: 'Mariana — Pessoal, acabei de juntar as nossas partes todas.\nTiago — E então?\nMariana — Temos um problema.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Começo a não gostar dessa frase.' },
      { texto: 'Abres o documento partilhado.' },
      { texto: 'Apesar de todas as partes estarem concluídas, existem conteúdos repetidos, diferenças na formatação e uma secção que não corresponde exatamente ao que foi pedido no enunciado.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Acho que devíamos rever isto tudo antes de entregar.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Por mim pode ser. Mas amanhã também precisava de estudar para a frequência.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Pois… eu também.' },
      { texto: 'Olhas para os teus apontamentos. Ainda há matéria que gostarias de rever antes de sexta-feira.' },
      { tipo: 'pensamento', texto: 'Se calhar devíamos ter começado a juntar tudo mais cedo…' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'aperfeicoar',
        texto: 'Ficar a trabalhar até mais tarde para garantir que o trabalho fica o melhor possível.',
        proximaCena: 'aperfeicoar',
        registo: 'entregaTrabalho',
        efeitos: { indicadores: { energia: -14, pressao: -4, preparacao: 3 } },
      },
      {
        id: 'essencial',
        texto: 'Corrigir apenas os problemas mais importantes e aproveitar o resto da noite para estudar.',
        proximaCena: 'essencial',
        registo: 'entregaTrabalho',
        efeitos: { indicadores: { energia: -8, pressao: 3, preparacao: 6 } },
      },
      {
        id: 'descansar',
        texto: 'Propor que terminem o trabalho amanhã e aproveitar a noite para descansar.',
        proximaCena: 'descansar',
        registo: 'entregaTrabalho',
        efeitos: { indicadores: { pressao: 8, preparacao: 2 } },
      },
    ],
  },

  // Cena 14 · A · Aperfeiçoar o trabalho
  aperfeicoar: {
    id: 'aperfeicoar',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Acho que mais vale acabarmos isto hoje. Assim amanhã já podemos estudar descansados.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Também prefiro despachar isto.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Muito bem, venha o café.' },
      { texto: 'Começam uma chamada e dividem as correções entre os três.' },
      { texto: 'À medida que vão corrigindo os problemas, encontram pequenos detalhes que também poderiam melhorar.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Acho que esta parte já está boa.' },
      { quem: 'protagonista', texto: 'Espera, se calhar ainda conseguíamos melhorar a conclusão.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Já é a terceira conclusão que fazemos hoje…' },
    ],
    proximaCena: 'aperfeicoarNoite',
  },

  // Cena 14 · A · A entrega de madrugada
  aperfeicoarNoite: {
    id: 'aperfeicoarNoite',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: '02h17', local: 'Quarto' },
    falas: [
      { texto: 'São 02h17.\nFinalmente, o trabalho está terminado. Voltas a percorrer o documento e sentes que o resultado corresponde ao esforço que fizeram.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Pronto, está entregue!' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Boa noite. Ou bom dia, já nem sei.' },
      { texto: 'Desligas o computador e preparas-te para dormir.\nAntes de pousares o telemóvel, reparas numa notificação.' },
      { tipo: 'aviso', titulo: 'Alarme definido para daqui a 4 horas e 43 minutos.' },
      { tipo: 'pensamento', texto: 'Amanhã vai ser bonito…' },
    ],
    aoSair: noiteCurta,
    proximaCena: 'aperfeicoarVespera',
  },

  // Cena 14 · B · Corrigir o essencial
  essencial: {
    id: 'essencial',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'E se corrigíssemos só aquilo que pode mesmo prejudicar a nota? Amanhã ainda temos a frequência para preparar.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Sim, também não precisamos de fazer uma tese de doutoramento.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Finalmente alguém com bom senso.' },
      { texto: 'Dividem as correções mais importantes e começam a trabalhar.\nPor volta das 23h00, voltam a analisar o documento.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Ainda há algumas coisas que podíamos melhorar, mas acho que está aceitável.' },
      { quem: 'protagonista', texto: 'Também acho. Mais vale entregar.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Antes que alguém tenha outra ideia.' },
      { texto: 'Abres os apontamentos e começas a estudar para a frequência.' },
      { texto: 'Consegues rever alguns conteúdos, mas, durante o estudo, acabas por pensar novamente no trabalho.' },
      { tipo: 'pensamento', texto: 'Será que devíamos ter revisto melhor aquela parte?' },
      { texto: 'Abres novamente o documento.\nFicas alguns segundos a olhar para o ecrã.' },
      { tipo: 'pensamento', texto: 'Agora também já está.' },
      { texto: 'Fechas o documento e voltas aos apontamentos.' },
    ],
    aoSair: noiteNormal,
    proximaCena: 'essencialVespera',
  },

  // Cena 14 · C · Descansar primeiro
  descansar: {
    id: 'descansar',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Sinceramente, hoje já não estou a conseguir pensar direito. E se acabássemos isso amanhã depois das aulas?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Por mim, perfeito. Já estou há dez minutos a ler o mesmo parágrafo.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Está bem, mas amanhã temos mesmo de acabar isto.' },
      { quem: 'protagonista', texto: 'Combinado.' },
      { texto: 'Desligas o computador e decides aproveitar o resto da noite para descansar.\nPela primeira vez em vários dias, deitas-te antes das onze.' },
    ],
    aoSair: noiteNormal,
    proximaCena: 'descansarTarde',
  },

  // Cena 14 · C · Acabar o trabalho
  descansarTarde: {
    id: 'descansarTarde',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Quinta-feira à tarde', local: 'Quarto' },
    falas: [
      { texto: 'Acordaste com mais energia e conseguiste acompanhar as aulas sem grandes dificuldades.\nSão 16h32 quando recebes uma mensagem.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Então, vamos acabar o trabalho?' },
      { quem: 'tiago', expressao: 'contente', texto: 'Bora, quanto mais cedo melhor.' },
      { texto: 'Começam a rever o documento. No entanto, aquilo que parecia ser uma tarefa rápida acaba por ocupar grande parte da tarde.' },
    ],
    proximaCena: 'descansarEntrega',
  },

  // Cena 14 · C · A entrega
  descansarEntrega: {
    id: 'descansarEntrega',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: '20h46', local: 'Quarto' },
    falas: [
      { texto: 'São 20h46.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Finalmente entregue!' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Agora só falta aquela pequena coisa chamada frequência.' },
      { texto: 'Olhas para os apontamentos em cima da secretária.' },
      { tipo: 'pensamento', texto: 'Ainda bem que descansei ontem. Vou precisar.' },
    ],
    proximaCena: 'descansarVespera',
  },

  // Cena 15 · A · A véspera, depois de dormir pouco
  aperfeicoarVespera: {
    id: 'aperfeicoarVespera',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Quinta-feira, 21h30', local: 'Quarto' },
    falas: [
      { texto: 'Depois de uma noite em que dormiste pouco mais de quatro horas, estás finalmente em casa.' },
      { texto: 'Tiveste praticamente toda a tarde para estudar, mas manter a concentração revelou-se mais difícil do que esperavas.' },
      { texto: 'Lês o mesmo parágrafo pela terceira vez.' },
      { tipo: 'pensamento', texto: 'Acho que já li isto… Mas não faço ideia do que acabei de ler.' },
    ],
    aoSair: frequenciaPartilhada,
    proximaCena: 'frequenciaAntiga',
  },

  // Cena 15 · B · A véspera, depois de estudar
  essencialVespera: {
    id: 'essencialVespera',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Quinta-feira, 21h30', local: 'Quarto' },
    falas: [
      { texto: 'Conseguiste aproveitar grande parte do dia para estudar. Já reviste praticamente toda a matéria, embora ainda existam alguns exercícios que te deixam com dúvidas.' },
      { tipo: 'pensamento', texto: 'Acho que até estou a perceber isto. Agora falta saber se amanhã também vou perceber.' },
    ],
    aoSair: frequenciaPartilhada,
    proximaCena: 'frequenciaAntiga',
  },

  // Cena 15 · C · A véspera, depois de descansar
  descansarVespera: {
    id: 'descansarVespera',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Quinta-feira, 21h30', local: 'Quarto' },
    falas: [
      { texto: 'Apesar de te sentires com energia, o trabalho de grupo acabou por ocupar grande parte da tarde.' },
      { texto: 'Ainda tens alguns conteúdos importantes por rever e a frequência aproxima-se.' },
      { tipo: 'pensamento', texto: 'Tenho menos de doze horas para perceber isto tudo. E, supostamente, também tenho de dormir.' },
    ],
    aoSair: frequenciaPartilhada,
    proximaCena: 'frequenciaAntiga',
  },

  // Cena 15 · A frequência do ano passado
  frequenciaAntiga: {
    id: 'frequenciaAntiga',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { texto: 'Enquanto estás a estudar, recebes uma notificação.' },
      { tipo: 'aviso', titulo: 'Grupo da turma — Nova mensagem', texto: '«Pessoal, consegui arranjar a frequência do ano passado. Quem quiser, está aqui.»\nFrequência_2025.pdf' },
      { texto: 'Abres o documento por curiosidade.\nPrimeira pergunta. Reconheces a matéria.\nSegunda pergunta. Também parece acessível.\nTerceira pergunta.' },
      { texto: 'Ficas a olhar para o ecrã durante alguns segundos.' },
      {
        tipo: 'pensamento',
        texto: {
          pressao: 'Vou chumbar. Não há maneira de conseguir aprender isto até amanhã.',
          energia: 'Já nem consigo pensar. Se calhar mais vale desistir por hoje.',
          preparacao: 'Se consegui resolver os outros exercícios, também devo conseguir perceber este.',
          equilibrado: 'Calma. É só uma pergunta. Vamos tentar perceber isto por partes.',
        },
      },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Diz-me que também abriste a frequência do ano passado.' },
      { quem: 'protagonista', texto: 'Infelizmente.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Já viste a terceira pergunta?' },
      { quem: 'protagonista', texto: 'Estou há cinco minutos a tentar perceber o que estão a pedir.' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'Vocês chegaram à terceira?' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Não me digas que ainda estás na primeira.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Ainda estou a tentar abrir o PDF.' },
      { texto: 'Por breves momentos, acabas por te rir.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Querem fazer uma chamada para resolvermos isto juntos?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Por mim, pode ser. Mas amanhã às nove temos de estar na sala.' },
      { texto: 'Olhas para o relógio.\nSão 22h08.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'chamada',
        texto: 'Participar na chamada e resolver a frequência com a Mariana e o Tiago.',
        proximaCena: 'revisaoChamada',
        registo: 'vespera',
        efeitos: { indicadores: { energia: -10, pressao: -5, preparacao: 9, apoio: 3 } },
      },
      {
        id: 'sozinho',
        texto: 'Continuar a estudar individualmente até sentires que já dominas a matéria.',
        proximaCena: 'revisaoSozinho',
        registo: 'vespera',
        efeitos: { indicadores: { energia: -15, pressao: 6, preparacao: 11 } },
      },
      {
        id: 'dormir',
        texto: 'Fazer uma última revisão rápida e ir dormir.',
        proximaCena: 'revisaoDormir',
        registo: 'vespera',
        efeitos: { indicadores: { energia: -3, pressao: 3, preparacao: 4 } },
      },
    ],
  },

  // Cena 16 · A · Estudar em chamada
  revisaoChamada: {
    id: 'revisaoChamada',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Bora, mas tentamos não ficar até muito tarde.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Sim, uma horinha chega.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Vou buscar qualquer coisa para comer e já entro.' },
      { texto: 'Começam a resolver a frequência em conjunto. Cada um parece compreender melhor uma parte diferente da matéria.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Esperem, acho que já percebi como se faz a terceira.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Estou oficialmente a confiar o meu futuro académico em ti.' },
      { texto: 'Depois de algumas explicações e tentativas, conseguem finalmente chegar à resposta correta.' },
      { quem: 'protagonista', texto: 'Afinal, até fazia sentido.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Era só perceber o que estavam a pedir.' },
      { texto: 'Entre exercícios, conversas e algumas distrações, acabam por perder a noção do tempo.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Malta…' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'O quê?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Aquela horinha já vai em duas e meia.' },
      { texto: 'São 00h41.\nDespedem-se e desligas o computador.' },
      {
        tipo: 'pensamento',
        texto: {
          energia: 'Já nem sei se vou conseguir acordar amanhã.',
          apoio: 'Ainda bem que tenho estes dois. Sem eles não tinha percebido metade disto.',
          equilibrado: 'Acho que valeu a pena. Agora preciso é de dormir.',
        },
      },
    ],
    aoSair: noiteCurta,
    proximaCena: 'grandeDia',
  },

  // Cena 16 · B · Estudar sozinho
  revisaoSozinho: {
    id: 'revisaoSozinho',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Hoje acho que vou estudar por minha conta. Ainda tenho algumas coisas para rever ao meu ritmo.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Está bem, qualquer coisa manda mensagem.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Boa sorte nessa missão.' },
      { texto: 'Colocas o telemóvel em silêncio e voltas à frequência do ano anterior.\nDepois de várias tentativas, consegues resolver a terceira pergunta.' },
      { tipo: 'pensamento', texto: 'Finalmente!' },
      { texto: 'Sentes que estás a fazer progressos e decides continuar.' },
    ],
    proximaCena: 'revisaoMaisUm',
  },

  // Cena 16 · B · Só mais um
  revisaoMaisUm: {
    id: 'revisaoMaisUm',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: '00h23', local: 'Quarto' },
    falas: [
      { texto: 'São 00h23.' },
      { texto: 'Já terminaste a frequência e reviste grande parte da matéria. Estás prestes a desligar o computador quando reparas num conjunto de exercícios que ainda não resolveste.' },
      { tipo: 'pensamento', texto: 'Vou só fazer mais um.' },
    ],
    proximaCena: 'revisaoUltimo',
  },

  // Cena 16 · B · O último
  revisaoUltimo: {
    id: 'revisaoUltimo',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: '01h16', local: 'Quarto' },
    falas: [
      { texto: '01h16.' },
      { tipo: 'pensamento', texto: 'Agora é mesmo o último.' },
    ],
    proximaCena: 'revisaoFim',
  },

  // Cena 16 · B · Fechar o computador
  revisaoFim: {
    id: 'revisaoFim',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: '02h04', local: 'Quarto' },
    falas: [
      { texto: '02h04.\nOlhas para o relógio e fechas imediatamente o computador.' },
      {
        tipo: 'pensamento',
        texto: {
          pressao: 'Estudei isto tudo e continuo com a sensação de que não sei nada.',
          energia: 'Acho que já nem me lembro do que estudei há dez minutos.',
          preparacao: 'Se isto correr mal, pelo menos não foi por falta de estudo.',
          equilibrado: 'Por hoje chega. Amanhã logo vejo se valeu a pena ficar acordado até agora.',
        },
      },
    ],
    aoSair: noiteCurta,
    proximaCena: 'grandeDia',
  },

  // Cena 16 · C · Rever e dormir
  revisaoDormir: {
    id: 'revisaoDormir',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { quem: 'protagonista', texto: 'Acho que vou rever só mais umas coisas e dormir. Amanhã quero conseguir manter os olhos abertos.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Fazes bem. Nós depois mandamos a resolução da terceira pergunta.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Isto se entretanto descobrirmos como se faz.' },
      { texto: 'Fazes uma última leitura dos apontamentos e organizas o material para o dia seguinte.\nColocas duas canetas na mochila.' },
      { tipo: 'pensamento', texto: 'Uma para mim e outra para o Tiago, provavelmente.' },
      { texto: 'São 22h54 quando te deitas.\nPouco depois, o telemóvel vibra.' },
      { tipo: 'aviso', titulo: 'Mariana enviou uma fotografia.', texto: 'Tiago enviou uma mensagem.\nGrupo da turma — 23 mensagens por ler.' },
      { texto: 'Por momentos, sentes vontade de voltar a pegar no telemóvel.\nAcabas por colocá-lo virado para baixo e fechas os olhos.' },
      {
        tipo: 'pensamento',
        texto: {
          pressao: 'Espero não estar a cometer um erro ao ir dormir tão cedo.',
          energia: 'Era mesmo disto que precisava.',
          preparacao: 'Já fiz aquilo que podia. Amanhã logo se vê.',
          equilibrado: 'Ainda dava para rever mais qualquer coisa… Mas também preciso de dormir.',
        },
      },
    ],
    aoSair: noiteNormal,
    proximaCena: 'grandeDia',
  },

  // Cena 17 · O grande dia
  grandeDia: {
    id: 'grandeDia',
    capitulo: 2,
    cenario: 'Patio',
    passagem: { momento: 'Sexta-feira, 08h43', local: 'Exterior da universidade' },
    falas: [
      { texto: 'Chegas à universidade dezassete minutos antes da frequência.' },
      { texto: 'À entrada do edifício, vários estudantes estão reunidos em pequenos grupos, alguns com apontamentos nas mãos, outros a discutir possíveis perguntas.' },
      { texto: 'Encontras a Mariana e o Tiago.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Então, preparados?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Fisicamente, estou presente.' },
      { quem: 'protagonista', texto: 'Já é um começo.' },
      { texto: 'Um colega passa por vocês enquanto conversa com outra pessoa.' },
      { tipo: 'fala', titulo: 'Colega', texto: 'Ainda bem que ontem revi aquela matéria da última aula. O professor disse que era quase garantido sair.' },
      { texto: 'O colega afasta-se.\nFicas em silêncio durante alguns segundos.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Que matéria da última aula?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Não façam isso. Estava tão bem até agora.' },
      { texto: 'Olhas para o relógio.\n08h47.\nFaltam treze minutos para começar a frequência.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'rever',
        texto: 'Abrir os apontamentos e tentar rever a matéria mencionada.',
        proximaCena: 'antesRever',
        registo: 'antesFrequencia',
        efeitos: { indicadores: { energia: -2, pressao: 5, preparacao: 3 } },
      },
      {
        id: 'colaborar',
        texto: 'Perguntar à Mariana e ao Tiago se sabem a que matéria o colega se referia e tentar perceber em conjunto.',
        proximaCena: 'antesColaborar',
        registo: 'antesFrequencia',
        efeitos: { indicadores: { energia: -2, pressao: -2, preparacao: 1, apoio: 1 } },
      },
      {
        id: 'acalmar',
        texto: 'Afastar-te um pouco da confusão e tentar acalmar antes de entrar na sala.',
        proximaCena: 'antesAcalmar',
        registo: 'antesFrequencia',
        efeitos: { indicadores: { pressao: -6 } },
      },
    ],
  },

  // Cena 17 · A · Rever à última hora
  antesRever: {
    id: 'antesRever',
    capitulo: 2,
    cenario: 'Patio',
    falas: [
      { quem: 'protagonista', texto: 'Esperem, vou só confirmar uma coisa nos apontamentos.' },
      { texto: 'Abres a mochila e procuras os conteúdos da última aula.\nEncontras algumas páginas que já não recordavas tão bem.' },
      { tipo: 'pensamento', texto: 'Ah, era isto. Ainda bem que fui ver.' },
      { texto: 'Começas a ler rapidamente, tentando memorizar os conceitos mais importantes.' },
      { texto: 'Entretanto, outros colegas aproximam-se da entrada da sala e começam a discutir diferentes respostas.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Faltam cinco minutos. Vamos entrando?' },
      { quem: 'protagonista', texto: 'Sim, sim, só mais um segundo.' },
      { texto: 'Continuas a ler enquanto caminhas em direção à sala.\nQuando fechas os apontamentos, tentas recordar aquilo que acabaste de rever.' },
      { tipo: 'pensamento', texto: 'Espera… como é que era mesmo?' },
    ],
    proximaCena: 'depoisFrequencia',
  },

  // Cena 17 · B · Perceber em conjunto
  antesColaborar: {
    id: 'antesColaborar',
    capitulo: 2,
    cenario: 'Patio',
    falas: [
      { quem: 'protagonista', texto: 'Vocês sabem de que matéria é que ele estava a falar?' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Acho que é aquela parte que demos mesmo no fim da aula.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Aquela em que já estava toda a gente a arrumar as coisas?' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Precisamente.' },
      { texto: 'A Mariana abre os apontamentos e mostra-vos algumas anotações.' },
      { quem: 'protagonista', texto: 'Ah, espera. Isto não é parecido com aquele exercício que fizemos na segunda-feira?' },
      { quem: 'mariana', expressao: 'contente', texto: 'É isso!' },
      { texto: 'Durante alguns minutos, tentam recordar em conjunto aquilo que o professor explicou.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Então, se sair isto, fazemos como naquele exercício?' },
      { quem: 'protagonista', texto: 'Em princípio, sim.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Adoro a confiança desse «em princípio».' },
      { texto: 'Acabam por se rir.\nOlhas para o relógio. São 08h56.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Pronto, agora seja o que Deus quiser.' },
      { texto: 'Entram os três na sala.' },
    ],
    proximaCena: 'depoisFrequencia',
  },

  // Cena 17 · C · Tentar acalmar
  antesAcalmar: {
    id: 'antesAcalmar',
    capitulo: 2,
    cenario: 'Patio',
    falas: [
      { quem: 'protagonista', texto: 'Vou ali apanhar um bocadinho de ar. Já volto.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Está bem, nós guardamos-te um lugar.' },
      { texto: 'Afastas-te da entrada do edifício e sentas-te num banco do pátio.' },
      { texto: 'À tua volta, alguns estudantes passam apressados. Outros conversam tranquilamente, provavelmente sem qualquer avaliação marcada para aquela manhã.' },
      { tipo: 'pensamento', texto: 'Quem me dera estar a ir só para uma aula normal.' },
      { texto: 'Pegas no telemóvel.' },
      { tipo: 'aviso', titulo: 'Grupo da turma — 37 mensagens por ler.' },
      { texto: 'Por momentos, pensas em abrir a conversa.\nAcabas por bloquear o telemóvel e guardá-lo no bolso.\nRespiras fundo e permaneces ali durante alguns minutos.' },
      {
        tipo: 'pensamento',
        texto: {
          pressao: 'Não consigo deixar de pensar naquilo que ainda não sei.',
          energia: 'Só precisava de mais umas horas de sono.',
          preparacao: 'Estudei para isto. Tenho de confiar um bocadinho mais em mim.',
          equilibrado: 'Agora é entrar e fazer o melhor que conseguir.',
        },
      },
      { texto: 'São 08h56 quando decides regressar.' },
    ],
    proximaCena: 'antesAcalmarSala',
  },

  // Cena 17 · C · O lugar guardado
  antesAcalmarSala: {
    id: 'antesAcalmarSala',
    capitulo: 2,
    cenario: 'Sala_aula',
    passagem: { momento: '08h56', local: 'Sala de aula' },
    falas: [
      { texto: 'Ao entrares na sala, a Mariana faz-te sinal.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Aqui!' },
      { texto: 'Aproximas-te do lugar que te guardaram.' },
    ],
    proximaCena: 'depoisFrequencia',
  },

  // Cena 18 · Já está
  depoisFrequencia: {
    id: 'depoisFrequencia',
    capitulo: 2,
    registarSobrecarga: 'frequencia',
    cenario: 'Patio',
    passagem: { momento: 'Sexta-feira, 10h37', local: 'Exterior da universidade' },
    guardarProva: true,
    falas: [
      { texto: 'Sais da sala e respiras fundo.' },
      { texto: 'Depois de vários dias de preparação, noites mal dormidas e preocupações, a primeira frequência da universidade está finalmente feita.' },
      { texto: 'Encontras a Mariana encostada à parede, a mexer no telemóvel.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Então? Como correu?' },
      {
        quem: 'protagonista',
        texto: {
          pressao: 'Não sei. Já estou a pensar em tudo o que posso ter feito mal.',
          energia: 'Sinceramente? A meio já só queria sair dali.',
          preparacao: 'Até correu melhor do que estava à espera.',
          equilibrado: 'Acho que correu razoavelmente bem. Agora é esperar.',
        },
      },
      { texto: 'Entretanto, o Tiago sai da sala.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Bem, pessoal, foi um prazer conhecer-vos.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Correu assim tão mal?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Ainda estou a tentar perceber.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'O que é que vocês responderam na última pergunta?' },
      { quem: 'tiago', expressao: 'surpresa', texto: 'Havia uma última pergunta?' },
      { texto: 'A Mariana olha para ele, incrédula.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Estou a brincar, calma.' },
      { texto: 'Começam a comparar algumas respostas.' },
      { texto: 'À medida que a conversa avança, apercebes-te de que respondeste de forma diferente da Mariana e do Tiago a uma das perguntas.' },
      { tipo: 'pensamento', texto: 'Espera… mas eu tinha a certeza de que aquilo estava certo.' },
      { texto: 'Entretanto, recebes uma notificação.' },
      { tipo: 'aviso', titulo: 'Grupo da turma — 46 mensagens por ler', texto: '«Alguém tem as resoluções?»\n«A terceira era a B, certo?»\n«O professor disse alguma coisa sobre quando saem as notas?»' },
      { quem: 'mariana', expressao: 'contente', texto: 'Vamos à cantina? Estou cheia de fome.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Finalmente uma pergunta à qual sei responder.' },
      { quem: 'protagonista', texto: 'Bora. Mas com uma condição.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Qual?' },
      { quem: 'protagonista', texto: 'Não se fala mais da frequência.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Aprovo.' },
    ],
    proximaCena: 'almocoFrequencia',
  },

  // Cena 18 · O almoço
  almocoFrequencia: {
    id: 'almocoFrequencia',
    capitulo: 2,
    cenario: 'Cantina',
    passagem: { momento: 'Hora de almoço', local: 'Cantina' },
    falas: [
      { texto: 'Pela primeira vez em vários dias, conseguem conversar sem estarem constantemente preocupados com prazos ou avaliações.' },
      { texto: 'Durante algum tempo, até te esqueces de que ainda tens responsabilidades académicas pendentes.\nAté que o telemóvel vibra.' },
      { tipo: 'aviso', titulo: 'Calendário académico', texto: 'Apresentação do Trabalho Prático 1\nFaltam 4 dias.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Durou pouco.' },
    ],
    aoSair: pausaAlmoco,
    proximaCena: 'outraApresentacao',
  },

  // Cena 19 · Outra vez à frente da turma
  outraApresentacao: {
    id: 'outraApresentacao',
    capitulo: 2,
    cenario: 'Cantina',
    falas: [
      { quem: 'mariana', expressao: 'neutra', texto: 'Já agora, temos de começar a pensar em como vamos apresentar o trabalho.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Podemos simplesmente enviar um vídeo e fingir que estamos doentes?' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Podes experimentar perguntar ao professor.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Retiro o que disse.' },
      { texto: 'A Mariana abre o enunciado do trabalho no telemóvel.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Está aqui a dizer que a participação na apresentação é avaliada individualmente.' },
      { quem: 'protagonista', texto: 'Individualmente?' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Sim. Cada um tem de explicar uma parte do trabalho e responder às perguntas do professor.' },
      { texto: 'Ficas a pensar na primeira apresentação que fizeram juntos, durante a primeira semana de aulas.' },
      {
        tipo: 'pensamento',
        texto: {
          decisao: 'primeiraApresentacao',
          apresentar: 'Da última vez até correu bem. Mas desta vez conta para a nota.',
          pedirMariana: 'Da última vez consegui evitar isto. Agora já não vai ser tão simples.',
          preparar: 'Se preparar novamente alguns tópicos, talvez consiga controlar melhor os nervos.',
        },
      },
      { quem: 'mariana', expressao: 'neutra', texto: 'Podíamos aproveitar o fim de semana para preparar isto.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Desde que não seja outro fim de semana inteiro à frente do computador…' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Então, como é que preferem fazer?' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'ensaioConjunto',
        texto: 'Propor um ensaio da apresentação com a Mariana e o Tiago.',
        proximaCena: 'ensaioConjunto',
        registo: 'preparacaoOral',
        efeitos: { indicadores: { energia: -9, pressao: -5, preparacao: 5, apoio: 3 } },
      },
      {
        id: 'ensaioIndividual',
        texto: 'Preparar a tua parte individualmente e ensaiar em casa.',
        proximaCena: 'ensaioIndividual',
        registo: 'preparacaoOral',
        efeitos: { indicadores: { energia: -7, pressao: -2, preparacao: 5 } },
      },
      {
        id: 'improvisar',
        texto: 'Confiar no conhecimento que tens do trabalho e improvisar no dia.',
        proximaCena: 'improvisar',
        registo: 'preparacaoOral',
        efeitos: { indicadores: { energia: 10, pressao: -3 } },
      },
    ],
  },

  // Cena 19 · A · Combinar o ensaio
  ensaioConjunto: {
    id: 'ensaioConjunto',
    capitulo: 2,
    cenario: 'Cantina',
    falas: [
      { quem: 'protagonista', texto: 'E se fizéssemos uma chamada no domingo para ensaiar a apresentação?' },
      { quem: 'mariana', expressao: 'contente', texto: 'Por mim, perfeito. Assim também conseguimos perceber quanto tempo demoramos.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Domingo à noite? Durante a tarde estou a trabalhar.' },
      { quem: 'protagonista', texto: 'Pode ser às nove?' },
      { quem: 'tiago', expressao: 'contente', texto: 'Combinado.' },
    ],
    proximaCena: 'ensaioConjuntoDomingo',
  },

  // Cena 19 · A · O ensaio em chamada
  ensaioConjuntoDomingo: {
    id: 'ensaioConjuntoDomingo',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Domingo, 21h00', local: 'Quarto' },
    falas: [
      { texto: 'A chamada começa e cada um apresenta a sua parte do trabalho.' },
      { texto: 'Quando chega a tua vez, começas a explicar aquilo que desenvolveste. A meio da explicação, perdes o raciocínio.' },
      { quem: 'protagonista', texto: 'Esperem… já nem sei o que ia dizer.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Estavas a explicar aquela parte que alterámos na quarta-feira.' },
      { quem: 'protagonista', texto: 'Ah, já sei! Era isso mesmo.' },
      { texto: 'Terminam o primeiro ensaio.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Temos um pequeno problema.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'Outra vez?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Temos quinze minutos para apresentar. Demorámos vinte e três.' },
      { texto: 'Depois de algumas alterações, conseguem reduzir a duração da apresentação e ensaiar novamente.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Agora sim, acho que estamos prontos.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Se o professor não fizer perguntas, até tiramos vinte.' },
      { texto: 'Terminas a chamada com uma ideia mais clara daquilo que tens de dizer e dos aspetos que ainda podes melhorar.' },
    ],
    proximaCena: 'ordemApresentacoes',
  },

  // Cena 19 · B · Preparar em casa
  ensaioIndividual: {
    id: 'ensaioIndividual',
    capitulo: 2,
    cenario: 'Cantina',
    falas: [
      { quem: 'protagonista', texto: 'Acho que prefiro preparar a minha parte em casa. Assim consigo repetir as vezes que precisar.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Está bem, depois manda mensagem se tiveres alguma dúvida.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Eu provavelmente vou fazer o mesmo.' },
    ],
    proximaCena: 'ensaioIndividualDomingo',
  },

  // Cena 19 · B · O ensaio em casa
  ensaioIndividualDomingo: {
    id: 'ensaioIndividualDomingo',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Domingo à tarde', local: 'Quarto' },
    falas: [
      { texto: 'Abres o trabalho no computador e começas a preparar aquilo que pretendes dizer.' },
      { texto: 'Escreves algumas frases, organizas os tópicos e levantas-te da cadeira para simular a apresentação.' },
      { quem: 'protagonista', texto: 'Boa tarde, nós somos o grupo…' },
      { texto: 'Paras.' },
      { tipo: 'pensamento', texto: 'Porque é que isto soa tão estranho quando digo em voz alta?' },
      { texto: 'Decides gravar uma tentativa com o telemóvel.' },
      { texto: 'Quando reproduzes a gravação, reparas que falas demasiado depressa e repetes várias vezes as mesmas expressões.' },
      { tipo: 'pensamento', texto: 'Eu digo assim tantos «basicamente»?' },
      { texto: 'Repites a apresentação mais algumas vezes, corrigindo aquilo que identificaste.' },
      { texto: 'Ao final da tarde, já consegues explicar a tua parte sem consultar constantemente os apontamentos.' },
      { tipo: 'pensamento', texto: 'Aqui até corre bem. Vamos ver como é à frente da turma.' },
    ],
    proximaCena: 'ordemApresentacoes',
  },

  // Cena 19 · C · Improvisar no dia
  improvisar: {
    id: 'improvisar',
    capitulo: 2,
    cenario: 'Cantina',
    falas: [
      { quem: 'protagonista', texto: 'Fomos nós que fizemos o trabalho. Acho que conseguimos explicar aquilo sem grandes ensaios.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Gosto dessa confiança.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Desde que saibamos todos o que temos de dizer…' },
      { quem: 'protagonista', texto: 'Sim, claro. Depois dou uma vista de olhos antes da apresentação.' },
    ],
    proximaCena: 'improvisarDomingo',
  },

  // Cena 19 · C · O fim de semana de descanso
  improvisarDomingo: {
    id: 'improvisarDomingo',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Domingo à tarde', local: 'Quarto' },
    falas: [
      { texto: 'Depois de uma semana particularmente exigente, decides aproveitar o fim de semana para fazer algumas coisas que tinhas deixado de lado.' },
      { texto: 'Vês uma série, ouves música e aproveitas para descansar.\nJá durante a noite, recebes uma mensagem.' },
      { tipo: 'aviso', titulo: 'Grupo de trabalho', texto: 'Mariana — Já ensaiei a minha parte. Demoro mais ou menos cinco minutos. E vocês?\nTiago — Ainda estou a acabar de preparar a minha.' },
      { texto: 'Olhas para a mensagem durante alguns segundos.' },
      { quem: 'protagonista', texto: 'A minha deve andar por aí também.' },
      { texto: 'Abres a apresentação e percorres rapidamente os diapositivos.' },
      { texto: 'Reconheces os conteúdos e recordas-te das decisões que tomaram durante o desenvolvimento do trabalho.\nFechas o computador.' },
      {
        tipo: 'pensamento',
        texto: {
          pressao: 'Se calhar devia ter ensaiado pelo menos uma vez…',
          energia: 'Precisava mesmo deste fim de semana para descansar.',
          preparacao: 'Sei perfeitamente o que fiz. É só explicar.',
          equilibrado: 'Acho que me consigo desenrascar.',
        },
      },
    ],
    proximaCena: 'ordemApresentacoes',
  },

  // Cena 20 · Todos os olhos em mim
  ordemApresentacoes: {
    id: 'ordemApresentacoes',
    capitulo: 2,
    cenario: 'Sala_aula',
    passagem: { momento: 'Terça-feira', local: 'Semana 6 · Sala de aula' },
    falas: [
      { texto: 'Chegas à sala alguns minutos antes do início da aula.\nAlguns colegas estão a rever os diapositivos, outros ensaiam discretamente as suas intervenções.' },
      { texto: 'A Mariana está sentada ao lado do Tiago, com o computador aberto.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Já viste a ordem das apresentações?' },
      { quem: 'protagonista', texto: 'Não. Somos o quê? Terceiros? Quartos?' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Primeiros.' },
      { quem: 'protagonista', texto: 'Estás a brincar?' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Quem me dera.' },
    ],
    aoSair: { pressao: 8 },
    proximaCena: 'inicioApresentacao',
  },

  // Cena 20 · O primeiro grupo
  inicioApresentacao: {
    id: 'inicioApresentacao',
    capitulo: 2,
    cenario: 'Sala_aula',
    falas: [
      { texto: 'O professor entra na sala e começa a ligar o projetor.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Bom dia. Hoje vamos dar início às apresentações dos trabalhos práticos. Relembro que cada grupo dispõe de quinze minutos, seguidos de algumas questões.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'A participação de cada elemento será considerada na classificação individual, tal como indicado no enunciado.' },
      { texto: 'Começas a sentir o coração a bater mais depressa.\nOlhas para os restantes colegas, todos sentados e virados para a frente da sala.' },
      { texto: 'Por momentos, recordas-te da primeira apresentação que fizeram juntos.' },
      {
        tipo: 'pensamento',
        texto: {
          decisao: 'primeiraApresentacao',
          apresentar: 'Já fiz isto uma vez. Consigo voltar a fazer.',
          pedirMariana: 'Da última vez foi a Mariana que falou por mim. E se voltar a acontecer?',
          preparar: 'Da última vez, ter alguns tópicos à minha frente ajudou bastante.',
        },
      },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Está tudo bem?' },
      { quem: 'protagonista', texto: 'Sim… acho que sim.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Podemos começar pelo primeiro grupo.' },
      { texto: 'Os três levantam-se e dirigem-se para a frente da sala.\nEnquanto a Mariana abre a apresentação, o Tiago aproxima-se de ti.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Se te esqueceres de alguma coisa, diz. Estamos aqui os três.' },
      { texto: 'A Mariana começa a introdução do trabalho.\nEnquanto ela fala, tentas organizar mentalmente aquilo que vais dizer.' },
      {
        tipo: 'pensamento',
        texto: {
          decisao: 'preparacaoOral',
          ensaioConjunto: 'É só fazer como fizemos no domingo.',
          ensaioIndividual: 'Devagar. Não preciso de dizer tudo de uma vez.',
          improvisar: 'Sei o que fiz. Só tenho de conseguir explicar.',
        },
      },
      { texto: 'A Mariana termina a sua intervenção e muda de diapositivo.\nOlha para ti.\nChegou a tua vez.' },
      { tipo: 'escolha', titulo: 'O que fazes?' },
    ],
    opcoes: [
      {
        id: 'autonomia',
        texto: 'Avançar e apresentar a tua parte autonomamente.',
        proximaCena: 'apresentarAutonomia',
        registo: 'apresentacaoTrabalho',
        efeitos: { indicadores: { energia: -5, pressao: -6, preparacao: 3 } },
      },
      {
        id: 'mariana',
        texto: 'Pedir discretamente à Mariana que apresente a tua parte.',
        proximaCena: 'apresentarMariana',
        registo: 'apresentacaoTrabalho',
        efeitos: { indicadores: { energia: -1, pressao: 3 } },
      },
      {
        id: 'topicos',
        texto: 'Consultar os tópicos do diapositivo e apresentar ao teu ritmo.',
        proximaCena: 'apresentarTopicos',
        registo: 'apresentacaoTrabalho',
        efeitos: { indicadores: { energia: -3, pressao: -4, preparacao: 2, apoio: 1 } },
      },
    ],
  },

  // Cena 20 · A · Apresentar
  apresentarAutonomia: {
    id: 'apresentarAutonomia',
    capitulo: 2,
    cenario: 'Sala_aula',
    falas: [
      { texto: 'Respiras fundo e dás um pequeno passo em frente.' },
      { quem: 'protagonista', texto: 'Relativamente a esta parte do trabalho, começámos por…' },
      { texto: 'Nos primeiros segundos, sentes a voz ligeiramente trémula.' },
      { texto: 'Evitas olhar diretamente para os colegas, mas, à medida que vais explicando aquilo que desenvolveste, começas a sentir-te mais confortável.' },
      { texto: 'A meio da apresentação, esqueces-te momentaneamente do que ias dizer.' },
      {
        texto: {
          decisao: 'preparacaoOral',
          ensaioConjunto: 'O Tiago aponta discretamente para o próximo tópico, ajudando-te a recuperar o raciocínio.',
          ensaioIndividual: 'Recordas-te da sequência que repetiste em casa e consegues continuar.',
          improvisar: 'Paras durante alguns segundos, consultas o diapositivo e reorganizas o discurso.',
        },
      },
      { texto: 'Consegues terminar a tua intervenção.' },
      { quem: 'protagonista', texto: 'E, relativamente a esta parte, é tudo. Passo agora a palavra ao Tiago.' },
      { texto: 'Enquanto regressas ao lugar, sentes um enorme alívio.' },
      { tipo: 'pensamento', texto: 'Afinal, consegui.' },
    ],
    proximaCena: 'resultados',
  },

  // Cena 20 · B · Pedir à Mariana
  apresentarMariana: {
    id: 'apresentarMariana',
    capitulo: 2,
    cenario: 'Sala_aula',
    falas: [
      { texto: 'Aproximas-te discretamente da Mariana.' },
      { quem: 'protagonista', texto: 'Mariana… consegues fazer esta parte por mim? Não estou a conseguir.' },
      { texto: 'Ela olha para ti durante alguns segundos.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Está bem, eu tento.' },
      { texto: 'A Mariana volta a dirigir-se à turma e começa a explicar a tua parte do trabalho.' },
      { texto: 'Sentes um alívio imediato. No entanto, enquanto a ouves, apercebes-te de que está com dificuldades em explicar algumas das decisões que tomaste durante o desenvolvimento do projeto.' },
      { texto: 'Quando a apresentação termina, o professor consulta as suas anotações.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Reparei que não participaste na apresentação. Aconteceu alguma coisa?' },
      { quem: 'protagonista', texto: 'Fiquei com muitos nervos e acabei por não conseguir apresentar.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Compreendo. No entanto, como expliquei anteriormente, existe uma componente de avaliação individual que tenho de considerar.' },
      { texto: 'Acenas com a cabeça e regressas ao teu lugar.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Estás melhor?' },
      { quem: 'protagonista', texto: 'Sim. Desculpa ter-te passado aquilo em cima da hora.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Está tudo bem.' },
      {
        tipo: 'pensamento',
        texto: {
          decisao: 'primeiraApresentacao',
          pedirMariana: 'Outra vez… Pensei que desta vez ia conseguir.',
          apresentar: 'Da última vez consegui. Porque é que hoje foi tão diferente?',
          preparar: 'Da última vez consegui. Porque é que hoje foi tão diferente?',
        },
      },
    ],
    proximaCena: 'resultados',
  },

  // Cena 20 · C · Apresentar com tópicos
  apresentarTopicos: {
    id: 'apresentarTopicos',
    capitulo: 2,
    cenario: 'Sala_aula',
    falas: [
      { texto: 'Olhas para o diapositivo e concentras-te no primeiro tópico.' },
      { tipo: 'pensamento', texto: 'Uma coisa de cada vez.' },
      { quem: 'protagonista', texto: 'Começando por este primeiro ponto…' },
      { texto: 'Vais consultando os tópicos à medida que desenvolves a tua explicação.\nEm alguns momentos, precisas de parar para organizar as ideias.' },
      { quem: 'protagonista', texto: 'Desculpem, perdi-me um bocadinho.' },
      { texto: 'Voltas a olhar para o diapositivo.' },
      { tipo: 'fala', titulo: 'Professor', texto: 'Está à vontade. Podes continuar.' },
      { texto: 'Retomas a explicação e consegues abordar todos os conteúdos que tinhas planeado.\nQuando terminas, a Mariana sorri discretamente.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Vês? Conseguiste.' },
      { tipo: 'pensamento', texto: 'Ainda bem que tinha aquilo à minha frente.' },
    ],
    proximaCena: 'resultados',
  },

  // Cena 22 · Os resultados
  resultados: {
    id: 'resultados',
    capitulo: 2,
    cenario: 'Quarto',
    passagem: { momento: 'Sexta-feira', local: 'Semana 7 · Quarto' },
    falas: [
      { texto: 'Passou pouco mais de uma semana desde a apresentação do trabalho.\nEntretanto, as aulas continuaram e, aos poucos, regressaste à rotina habitual.' },
      { texto: 'Estás no quarto a mexer no telemóvel quando recebes uma notificação.' },
      { tipo: 'aviso', titulo: 'Plataforma académica', texto: 'Foram publicadas novas classificações.' },
      { texto: 'Ficas alguns segundos a olhar para o ecrã.' },
      { tipo: 'pensamento', texto: 'Pronto. É agora.' },
      { texto: 'Antes de conseguires abrir a notificação, recebes duas mensagens.' },
      { quem: 'mariana', expressao: 'surpresa', texto: 'JÁ SAÍRAM AS NOTAS!' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Não tenho coragem de abrir.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Também ainda não abri.' },
      { quem: 'protagonista', texto: 'Estamos os três na mesma situação, então.' },
      { texto: 'Respiras fundo e acedes à plataforma académica.' },
      { tipo: 'aviso', titulo: 'Classificações disponíveis', texto: 'Frequência 1: — / 20\nTrabalho Prático 1: — / 20' },
    ],
    opcoes: [
      {
        id: 'consultar',
        texto: 'Consultar classificações',
        proximaCena: 'notas',
      },
    ],
  },

  // Cena 22 · As notas
  notas: {
    id: 'notas',
    capitulo: 2,
    cenario: 'Quarto',
    calcularNotas: true,
    falas: [
      { tipo: 'aviso', titulo: 'Classificações disponíveis', texto: 'Frequência 1: {notaFrequencia} / 20\nTrabalho Prático 1: {notaTrabalho} / 20' },
    ],
    proximaCena: { decisao: 'resultado', bons: 'resultadoBons', mistos: 'resultadoMistos', baixos: 'resultadoBaixos' },
  },

  // Cena 22 · A · As duas notas a partir de 14
  resultadoBons: {
    id: 'resultadoBons',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { texto: 'Olhas para as classificações durante alguns segundos, quase para confirmar que não te enganaste.' },
      { tipo: 'pensamento', texto: 'Até correu melhor do que estava à espera!' },
      { texto: 'Sentes um enorme alívio.\nTodas aquelas horas de estudo, as chamadas e as preocupações das últimas semanas passam-te pela cabeça.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Então? Como correu?' },
      { quem: 'protagonista', texto: 'Correu bem! Estava à espera de pior.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Podemos oficialmente voltar a dormir?' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Até à próxima frequência.' },
      { quem: 'tiago', expressao: 'pensativa', texto: 'Não estragues o momento.' },
    ],
    aoSair: { pressao: -8 },
    proximaCena: 'fimCapitulo2',
  },

  // Cena 22 · B · Só uma nota a partir de 14
  resultadoMistos: {
    id: 'resultadoMistos',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { texto: 'Uma das notas corresponde ao que esperavas. A outra fica aquém.\nVoltas a consultar a pauta.' },
      { tipo: 'pensamento', texto: 'Podia ter corrido melhor…' },
      {
        tipo: 'pensamento',
        texto: {
          decisao: 'notaBaixa',
          frequencia: 'Se calhar devia ter organizado melhor o tempo que tive para estudar.',
          trabalho: 'Afinal, aquela parte da apresentação fez mesmo diferença na nota.',
        },
      },
      { quem: 'mariana', expressao: 'neutra', texto: 'Então, já viste?' },
      { quem: 'protagonista', texto: 'Sim. Uma correu melhor do que a outra.' },
      { quem: 'tiago', expressao: 'neutra', texto: 'Bem-vindo ao clube.' },
      { quem: 'mariana', expressao: 'neutra', texto: 'Ainda temos o resto do semestre pela frente.' },
      { texto: 'Pousas o telemóvel e ficas a pensar naquilo que poderias fazer de forma diferente da próxima vez.' },
    ],
    aoSair: { pressao: 3, apoio: 1 },
    proximaCena: 'fimCapitulo2',
  },

  // Cena 22 · C · As duas notas abaixo de 14
  resultadoBaixos: {
    id: 'resultadoBaixos',
    capitulo: 2,
    cenario: 'Quarto',
    falas: [
      { texto: 'Ficas a olhar para o ecrã.\nAtualizas a página, apesar de saberes que os números dificilmente vão mudar.' },
      { tipo: 'pensamento', texto: 'A sério?' },
      { texto: 'Durante alguns segundos, não sabes bem o que sentir.' },
      { texto: 'Lembras-te da semana em que tiveste de entregar o trabalho e fazer a frequência em dois dias seguidos.' },
      { tipo: 'pensamento', texto: 'E se eu não tiver capacidade para isto?' },
      { texto: 'O telemóvel volta a vibrar.' },
      { quem: 'mariana', expressao: 'pensativa', texto: 'Então? Está tudo bem?' },
      { texto: 'Hesitas antes de responder.' },
      { quem: 'protagonista', texto: 'Não correu muito bem.' },
      { quem: 'tiago', expressao: 'desanimo', texto: 'A mim também não correu como queria.' },
      { quem: 'mariana', expressao: 'contente', texto: 'Se quiserem, para a próxima começamos a estudar juntos mais cedo.' },
      { quem: 'tiago', expressao: 'contente', texto: 'Mas desta vez começamos mesmo mais cedo.' },
      { texto: 'Acabas por sorrir ligeiramente.\nAs classificações continuam a incomodar-te, mas pelo menos sabes que tens com quem contar.' },
    ],
    aoSair: { pressao: 10, apoio: 3 },
    proximaCena: 'fimCapitulo2',
  },

  // Cena 22 · Encerramento
  fimCapitulo2: {
    id: 'fimCapitulo2',
    capitulo: 2,
    registarSobrecarga: 'notas',
    guardarApoio: true,
    cenario: 'Quarto',
    falas: [
      { texto: 'Há algumas semanas, a tua maior preocupação era encontrar um lugar numa sala de aula onde não conhecias ninguém.' },
      { texto: 'Agora já tens colegas com quem contar, trabalhos entregues, uma frequência realizada e as primeiras classificações.' },
      { texto: 'Ainda estás a tentar perceber como conciliar tudo isto.\nE o semestre ainda vai a meio.' },
      { tipo: 'aviso', titulo: 'Fim do Capítulo 2', texto: 'Quando tudo começa a acumular' },
    ],
    proximaCena: 'doisMesesDepois',
  },
}

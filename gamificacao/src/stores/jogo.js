import { defineStore } from 'pinia'
import {
  calcularFrequencia,
  calcularPontosAcademicos,
  calcularTrabalho,
  escolherFinal,
} from '../data/avaliacao'
import { cenas } from '../data/cenas'
import { valoresIniciais } from '../data/indicadores'
import { useHexadStore } from './hexad'

export const useJogoStore = defineStore('jogo', {
  state: () => ({
    iniciado: false,
    ecra: 'menu',
    jogador: { nome: '' },
    capitulo: 1,
    cenaAtual: 'primeiroDia',
    falaAtual: 0, // posição na lista de falas da cena
    // Ficam a 0 até a partida começar: os valores vêm do perfil dominante.
    indicadores: { energia: 0, pressao: 0, preparacao: 0, apoio: 0 },
    decisoes: {},
    indicadoresProva: null, // cópia dos indicadores à entrada da frequência
    apoioAntesFerias: 0,
    sobrecarga: {}, // um registo (true ou false) por cada momento
    notas: null, // { frequencia, trabalho }, depois de publicadas
    relacoes: { mariana: 0, tiago: 0 },
    mensagem: '', // a que o jogador escreve no fim, se quiser
    mensagensLidas: [],
  }),
  getters: {
    // A store guarda só o id da cena; os dados estão em cenas.js.
    cena: (state) => cenas[state.cenaAtual],

    // Só as falas que contam nesta partida: as que têm "se" dependem de uma decisão.
    falas(state) {
      return this.cena.falas.filter(
        ({ se }) => !se || state.decisoes[se.decisao] === se.opcao,
      )
    },

    fala(state) {
      return this.falas[state.falaAtual]
    },

    naUltimaFala(state) {
      return state.falaAtual === this.falas.length - 1
    },

    // O id da cena que vem a seguir. Pode ser sempre a mesma ou depender
    // de uma decisão anterior.
    proximaCena(state) {
      const proxima = this.cena.proximaCena
      if (typeof proxima === 'object') return proxima[state.decisoes[proxima.decisao]]
      return proxima
    },

    // O texto da fala. Pode ser sempre o mesmo, depender de uma decisão
    // anterior ou do estado do protagonista.
    texto(state) {
      const texto = this.fala.texto || ''
      if (typeof texto === 'string') return texto
      if (Array.isArray(texto)) {
        const { decisoes } = state
        return texto.find((item) => !item.decisao || decisoes[item.decisao] === item.opcao).texto
      }
      if (texto.decisao) return texto[state.decisoes[texto.decisao]]

      // Conta a primeira condição que se verifique e que tenha texto nesta cena.
      const { energia, pressao, preparacao, apoio } = state.indicadores
      if (pressao >= 50 && texto.pressao) return texto.pressao
      if (energia <= 45 && texto.energia) return texto.energia
      if (apoio >= 70 && texto.apoioMuitoAlto) return texto.apoioMuitoAlto
      if (apoio >= 55 && texto.apoio) return texto.apoio
      if (preparacao >= 75 && texto.preparacao) return texto.preparacao
      return texto.equilibrado
    },

    // Getter que devolve uma função, para receber a opção que queremos verificar.
    estaBloqueada: (state) => (opcao) => state.apoioAntesFerias < (opcao.apoioMinimo || 0),

    // Há mais falas nesta cena, ou uma cena a seguir sem ser preciso escolher.
    podeAvancar() {
      return !this.naUltimaFala || Boolean(this.proximaCena)
    },
  },
  actions: {
    comecar(dados) {
      // Os valores iniciais dependem do perfil: primeiro, o questionário.
      const hexad = useHexadStore()
      if (!hexad.concluido) return

      this.$reset()
      this.jogador.nome = dados.nome.trim()
      // Copiamos os valores para não alterar a tabela original.
      this.indicadores = { ...valoresIniciais[hexad.perfilDominante.id] }
      this.iniciado = true
      this.ecra = 'jogo'
    },
    continuar() {
      if (this.iniciado) this.ecra = 'jogo'
    },
    guardarMensagem(texto) {
      this.mensagem = texto.trim().slice(0, 200)
    },
    voltarAoMenu() {
      this.ecra = 'menu'
    },
    aplicarEfeitos(efeitos) {
      for (const [nome, diferenca] of Object.entries(efeitos)) {
        if (!(nome in this.indicadores)) continue

        const antes = this.indicadores[nome]
        let mudanca = diferenca
        // A partir de 85 de preparação, o estudo rende só metade (arredondada para cima).
        if (nome === 'preparacao' && antes >= 85 && diferenca > 0) {
          mudanca = Math.ceil(diferenca / 2)
        }

        // Cada indicador fica sempre entre 0 e 100.
        this.indicadores[nome] = Math.max(0, Math.min(100, antes + mudanca))
      }
    },
    avancar() {
      if (!this.naUltimaFala) this.falaAtual++
      else if (this.proximaCena) {
        const proxima = this.proximaCena
        this.aplicarEfeitos(this.cena.aoSair || {})
        this.mudarCena(proxima)
      }
    },
    mudarCena(id) {
      this.cenaAtual = id
      this.falaAtual = 0
      this.capitulo = this.cena.capitulo

      // A nota da frequência usa os indicadores deste momento, não os seguintes.
      if (this.cena.guardarProva) this.indicadoresProva = { ...this.indicadores }
      if (this.cena.calcularNotas) this.calcularNotas()
      if (this.cena.fazerBalanco) this.fazerBalanco()
      if (this.cena.guardarApoio) this.apoioAntesFerias = this.indicadores.apoio

      const momento = this.cena.registarSobrecarga
      if (momento) {
        const { energia, pressao } = this.indicadores
        this.sobrecarga[momento] = energia <= 45 || pressao >= 50
      }
    },
    calcularNotas() {
      const frequencia = calcularFrequencia(this.indicadoresProva)
      const trabalho = calcularTrabalho(this.decisoes)
      this.notas = { frequencia, trabalho }

      // Guardamos o resultado como uma decisão, para a história seguir por ele.
      if (frequencia >= 14 && trabalho >= 14) this.decisoes.resultado = 'bons'
      else if (frequencia < 14 && trabalho < 14) this.decisoes.resultado = 'baixos'
      else {
        this.decisoes.resultado = 'mistos'
        this.decisoes.notaBaixa = frequencia < 14 ? 'frequencia' : 'trabalho'
      }
    },
    // Olha para o fim do ano e guarda o resultado como decisões, tal como nas notas.
    fazerBalanco() {
      const { energia, pressao, preparacao, apoio } = this.indicadores
      const pontos = calcularPontosAcademicos(this.notas, preparacao)
      const cansado = energia <= 45
      const pressionado = pressao >= 50

      if (pontos === 3) this.decisoes.percursoAcademico = 'elevado'
      else if (pontos > 0) this.decisoes.percursoAcademico = 'intermedio'
      else this.decisoes.percursoAcademico = 'baixo'

      if (cansado && pressionado) this.decisoes.bemEstar = 'cansaco'
      else if (cansado || pressionado) this.decisoes.bemEstar = 'altosEBaixos'
      else this.decisoes.bemEstar = 'equilibrio'

      this.decisoes.amizades = apoio >= 55 ? 'proximas' : 'distantes'

      // Conta em quantos dos quatro momentos o protagonista estava em sobrecarga.
      const vezesEmSobrecarga = Object.values(this.sobrecarga).filter(Boolean).length
      this.decisoes.final = escolherFinal(pontos, this.indicadores, vezesEmSobrecarga)
    },
    escolher(opcao) {
      // Só aceitamos uma escolha válida da cena atual, depois de lidas as falas.
      if (!this.naUltimaFala) return
      const escolha = this.cena.opcoes?.find((item) => item.id === opcao?.id)
      if (!escolha || !cenas[escolha.proximaCena] || this.estaBloqueada(escolha)) return

      this.aplicarEfeitos(escolha.efeitos?.indicadores || {})

      const relacoes = escolha.efeitos?.relacoes || {}
      for (const [nome, diferenca] of Object.entries(relacoes)) {
        if (nome in this.relacoes) this.relacoes[nome] += diferenca
      }

      if (escolha.registo) this.decisoes[escolha.registo] = escolha.id
      this.mudarCena(escolha.proximaCena)
    },
  },
  persist: true,
})

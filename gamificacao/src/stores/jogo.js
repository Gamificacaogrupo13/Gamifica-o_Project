import { defineStore } from 'pinia'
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
    relacoes: { mariana: 0, tiago: 0 },
    mensagensLidas: [],
  }),
  getters: {
    // A store guarda só o id da cena; os dados estão em cenas.js.
    cena: (state) => cenas[state.cenaAtual],

    fala(state) {
      return this.cena.falas[state.falaAtual]
    },

    naUltimaFala(state) {
      return state.falaAtual === this.cena.falas.length - 1
    },

    // O id da cena que vem a seguir. Pode ser sempre a mesma ou depender
    // do que o jogador escolheu no primeiro dia.
    proximaCena(state) {
      const proxima = this.cena.proximaCena
      if (typeof proxima === 'object') return proxima[state.decisoes.primeiraEscolha]
      return proxima
    },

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
      else if (this.proximaCena) this.mudarCena(this.proximaCena)
    },
    mudarCena(id) {
      this.cenaAtual = id
      this.falaAtual = 0
      this.capitulo = this.cena.capitulo
    },
    escolher(opcao) {
      // Só aceitamos uma escolha válida da cena atual, depois de lidas as falas.
      if (!this.naUltimaFala) return
      const escolha = this.cena.opcoes?.find((item) => item.id === opcao?.id)
      if (!escolha || !cenas[escolha.proximaCena]) return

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

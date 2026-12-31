<template>
  <Quadro class="mural">
    <h1>Uma mensagem para o passado</h1>
    <p v-if="mensagens.length">Mensagens escritas pela equipa do jogo. Carrega num envelope para ler.</p>

    <ul class="envelopes">
      <li v-for="envelope in envelopes" :key="envelope.id">
        <button type="button" :aria-label="envelope.titulo" @click="abrir(envelope)">
          <img :src="`${pasta}${envelope.imagem}`" alt="" />
          <span v-if="envelope.doJogador">{{ envelope.titulo }}</span>
        </button>
      </li>
    </ul>

    <button class="terminar" type="button" @click="terminar">Terminar</button>
  </Quadro>

  <!-- Mensagem aberta, por cima do mural. Fecha no botão, fora da caixa ou com Escape. -->
  <div v-if="aberto" class="fundo" @click.self="fechar" @keydown.esc="fechar">
    <Quadro class="modal" role="dialog" aria-modal="true" :aria-label="aberto.titulo">
      <div class="cabecalho">
        <h2>{{ aberto.titulo }}</h2>
        <button ref="fechar" type="button" aria-label="Fechar" @click="fechar">
          <img :src="`${pasta}fechar.svg`" alt="" />
        </button>
      </div>
      <p class="texto">{{ aberto.texto }}</p>
    </Quadro>
  </div>
</template>

<script>
import Quadro from '@/components/Quadro.vue'

export default {
  name: 'Mural',
  components: { Quadro },
  props: {
    mensagens: { type: Array, default: () => [] }, // escritas pelo grupo
    mensagemJogador: { type: String, default: '' }, // vazia se não escreveu
  },
  emits: ['terminar'],
  data() {
    return {
      aberto: null, // envelope que está a ser lido
    }
  },
  computed: {
    pasta() {
      return `${import.meta.env.BASE_URL}assets/ui/`
    },
    envelopes() {
      const lista = this.mensagens.map((texto, indice) => ({
        id: indice,
        titulo: 'Mensagem da equipa do jogo',
        imagem: 'envelope_equipa.svg',
        texto,
      }))

      // O envelope do jogador fica a meio dos outros. Sem mensagem, não aparece.
      if (this.mensagemJogador) {
        lista.splice(Math.floor(lista.length / 2), 0, {
          id: 'jogador',
          titulo: 'A tua mensagem',
          imagem: 'envelope_jogador.svg',
          texto: this.mensagemJogador,
          doJogador: true,
        })
      }
      return lista
    },
  },
  methods: {
    abrir(envelope) {
      this.aberto = envelope
      // O modal só existe depois de o Vue atualizar a página. Aí, passamos o foco
      // para o botão de fechar, para também funcionar com o teclado.
      this.$nextTick(() => this.$refs.fechar.focus())
    },
    fechar() {
      this.aberto = null
    },
    terminar() {
      this.$emit('terminar')
    },
  },
}
</script>

<style scoped>
.mural,
.modal {
  color: #F5E6D3;
  font-family: 'Pixelify Sans', system-ui, sans-serif;
}

h1,
h2 {
  margin: 0;
  color: #F09467;
  font-size: 1.35rem;
  font-weight: 600;
}

p {
  margin: 10px 0 0;
  font-size: 1.1rem;
}

.envelopes {
  min-height: 200px;
  margin: 28px 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;
  align-items: flex-start;
  gap: 24px 48px;
}

/* Envelopes a alturas diferentes, para parecerem espalhados pelo mural. */
.envelopes li:nth-child(even) {
  margin-top: 32px;
}

.envelopes li:nth-child(3n) {
  margin-top: 16px;
}

button {
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.envelopes button {
  min-width: 108px;
  padding: 6px;
}

.envelopes img {
  display: block;
  width: 90px;
  margin: 0 auto;
}

.envelopes span {
  display: block;
  margin-top: 8px;
}

.envelopes button:hover img,
.envelopes button:focus-visible img {
  outline: 4px solid #F09467;
  outline-offset: 2px;
}

.terminar {
  display: block;
  margin-left: auto;
  padding: 12px 18px;
  border: 2px solid #1B0835;
  background: #F09467;
  color: #1B0835;
  font-size: 1.1rem;
}

.terminar:hover,
.terminar:focus-visible {
  border-color: #F5E6D3;
}

.fundo {
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(27, 8, 53, .6);
}

.modal {
  width: 100%;
  max-width: 640px;
  box-sizing: border-box;
}

.cabecalho {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.cabecalho button {
  padding: 8px;
}

.cabecalho button:hover,
.cabecalho button:focus-visible {
  background: #1B0835;
}

.cabecalho img {
  display: block;
  width: 20px;
}

.texto {
  min-height: 72px;
  font-size: 1.25rem;
  line-height: 1.5;
  /* Uma palavra muito comprida passa para a linha seguinte. */
  overflow-wrap: anywhere;
}

/* No telemóvel, envelopes mais pequenos para caberem dois por linha. */
@media (max-width: 600px) {
  .envelopes {
    gap: 12px 8px;
  }

  .envelopes button {
    min-width: 0;
    max-width: 110px;
  }

  .envelopes img {
    width: 64px;
  }
}
</style>

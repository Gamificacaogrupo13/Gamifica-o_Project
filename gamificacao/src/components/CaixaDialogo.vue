<template>
  <section class="dialogo" aria-label="Diálogo narrativo">
    <img v-if="personagem" class="avatar" :src="avatar" alt="" />

    <Quadro class="caixa">
      <strong v-if="personagem" class="nome">{{ personagem.nome }}</strong>
      <p class="fala">{{ texto }}</p>

      <div v-if="opcoes.length" class="opcoes">
        <button
          v-for="opcao in opcoes"
          :key="opcao.id"
          type="button"
          @click="escolher(opcao)"
        >
          {{ opcao.texto }}
        </button>
      </div>
      <p v-else class="fim">Continuação do capítulo em desenvolvimento.</p>
    </Quadro>
  </section>
</template>

<script>
import Quadro from '@/components/Quadro.vue'

export default {
  name: 'CaixaDialogo',
  components: { Quadro },
  props: {
    personagem: { type: Object, default: null },
    expressao: { type: String, default: 'neutra' },
    texto: { type: String, required: true },
    opcoes: { type: Array, default: () => [] },
  },
  emits: ['escolher'],
  computed: {
    // Exemplo: assets/avatares/mariana_contente.png
    avatar() {
      return `${import.meta.env.BASE_URL}assets/avatares/${this.personagem.id}_${this.expressao}.png`
    },
  },
  methods: {
    // Avisa o componente pai de qual foi a opção escolhida.
    escolher(opcao) {
      this.$emit('escolher', opcao)
    },
  },
}
</script>

<style scoped>
.dialogo {
  font-family: 'Pixelify Sans', system-ui, sans-serif;
}

/* O avatar fica atrás da caixa, que lhe tapa a parte de baixo. */
.avatar {
  display: block;
  width: 312px;
  max-width: 60%;
  margin: 0 0 -12px 24px;
  image-rendering: pixelated;
}

.caixa {
  position: relative;
  color: #F5E6D3;
}

.nome {
  color: #F09467;
  font-size: 1.35rem;
}

.fala {
  margin: 4px 0 18px;
  font-size: 1.25rem;
  line-height: 1.5;
}

.opcoes {
  display: grid;
  gap: 10px;
}

.opcoes button {
  padding: 12px 14px;
  border: 2px solid #1B0835;
  border-radius: 0;
  background: #1B0835;
  color: #F5E6D3;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.opcoes button:hover,
.opcoes button:focus-visible {
  background: #F09467;
  color: #1B0835;
}

.fim {
  margin: 0;
  font-style: italic;
  opacity: .8;
}
</style>

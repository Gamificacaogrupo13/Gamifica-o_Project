<template>
  <section class="dialogo" aria-label="Diálogo narrativo">
    <img v-if="personagem" class="avatar" :src="avatar" alt="" />

    <Quadro class="caixa" :class="tipo">
      <div class="conteudo" aria-live="polite">
        <strong v-if="titulo" class="titulo">{{ titulo }}</strong>
        <p v-if="texto" class="texto">{{ texto }}</p>
      </div>

      <div v-if="opcoes.length" class="opcoes">
        <button
          v-for="opcao in opcoes"
          :key="opcao.id"
          type="button"
          :class="{ bloqueada: opcao.bloqueada }"
          :style="opcao.bloqueada ? { backgroundImage: `url(${cadeado})` } : null"
          :disabled="opcao.bloqueada"
          @click="escolher(opcao)"
        >
          <span class="texto-opcao">{{ opcao.texto }}</span>
          <span v-if="opcao.bloqueada" class="bloqueio">{{ opcao.bloqueio }}</span>
        </button>
      </div>
      <button v-else-if="podeAvancar" class="continuar" type="button" @click="avancar">Continuar ▸</button>
      <p v-else class="fim">Continuação da história em desenvolvimento.</p>
    </Quadro>
  </section>
</template>

<script>
import Quadro from '@/components/Quadro.vue'

export default {
  name: 'CaixaDialogo',
  components: { Quadro },
  props: {
    // 'fala', 'situacao', 'pensamento', 'aviso' ou 'escolha': muda o aspeto da caixa.
    tipo: { type: String, default: 'fala' },
    // Só a Mariana e o Tiago têm avatar.
    personagem: { type: Object, default: null },
    expressao: { type: String, default: 'neutra' },
    titulo: { type: String, default: '' },
    texto: { type: String, default: '' },
    opcoes: { type: Array, default: () => [] },
    podeAvancar: { type: Boolean, default: false },
  },
  emits: ['escolher', 'avancar'],
  computed: {
    // Exemplo: assets/avatares/mariana_contente.png
    avatar() {
      return `${import.meta.env.BASE_URL}assets/avatares/${this.personagem.id}_${this.expressao}.png`
    },
    cadeado() {
      return `${import.meta.env.BASE_URL}assets/ui/cadeado.svg`
    },
  },
  methods: {
    // Avisa o componente pai de qual foi a opção escolhida.
    escolher(opcao) {
      this.$emit('escolher', opcao)
    },
    avancar() {
      this.$emit('avancar')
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

/* Situação e pensamento trocam a moldura por um contorno.
   6px de borda + 36px de espaço = os 42px da moldura. */
.situacao,
.pensamento {
  padding: 36px;
  border: 6px dashed #F09467;
  border-image: none;
  border-radius: 24px;
  background: #50364F;
}

.pensamento {
  border-style: solid;
  border-radius: 36px;
  /* Espaço por baixo da caixa para as bolinhas. */
  margin-bottom: 78px;
}

/* As duas bolinhas do balão de pensamento: uma grande e uma pequena. */
.pensamento::before,
.pensamento::after {
  content: '';
  position: absolute;
  box-sizing: border-box;
  border: 6px solid #F09467;
  border-radius: 50%;
  background: #50364F;
}

.pensamento::before {
  left: 90px;
  bottom: -60px;
  width: 60px;
  height: 48px;
}

.pensamento::after {
  left: 42px;
  bottom: -84px;
  width: 36px;
  height: 30px;
}

/* Altura mínima para a caixa não mudar de tamanho em cada fala. */
.conteudo {
  min-height: 96px;
}

.escolha .conteudo {
  min-height: 0;
  margin-bottom: 14px;
}

.titulo {
  color: #F09467;
  font-size: 1.35rem;
}

.texto {
  margin: 4px 0 0;
  font-size: 1.25rem;
  line-height: 1.5;
  /* Respeita as mudanças de linha (\n) do texto. */
  white-space: pre-line;
}

.continuar {
  display: block;
  margin: 12px 0 0 auto;
  padding: 6px 10px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 1.1rem;
  cursor: pointer;
}

.continuar:hover,
.continuar:focus-visible {
  background: #F09467;
  color: #1B0835;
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

/* Opção que se vê mas ainda não se pode escolher: cadeado e explicação. */
.opcoes .bloqueada {
  padding-left: 52px;
  background-color: transparent;
  background-repeat: no-repeat;
  background-position: 16px center;
  background-size: 20px;
  cursor: default;
}

.bloqueada .texto-opcao {
  opacity: .7;
}

.bloqueio {
  display: block;
  margin-top: 4px;
  font-size: .85em;
}

.opcoes button:enabled:hover,
.opcoes button:enabled:focus-visible {
  background: #F09467;
  color: #1B0835;
}

.fim {
  margin: 12px 0 0;
  font-style: italic;
  opacity: .8;
}
</style>

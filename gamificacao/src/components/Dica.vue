<template>
  <!-- Fechada é só um botão. Aberta, mostra a pergunta numa caixa separada das opções. -->
  <Quadro v-if="aberta" class="dica">
    <div class="conteudo">
      <img :src="`${pasta}lampada.svg`" alt="" />
      <p aria-live="polite">{{ texto }}</p>
      <button type="button" aria-label="Fechar a dica" @click="alternar">
        <img :src="`${pasta}fechar.svg`" alt="" />
      </button>
    </div>
  </Quadro>
  <button v-else class="abrir" type="button" @click="alternar">
    <img :src="`${pasta}lampada.svg`" alt="" />
    Dica
  </button>
</template>

<script>
import Quadro from '@/components/Quadro.vue'

export default {
  name: 'Dica',
  components: { Quadro },
  props: {
    texto: { type: String, required: true },
  },
  data() {
    return {
      aberta: false,
    }
  },
  computed: {
    pasta() {
      return `${import.meta.env.BASE_URL}assets/ui/`
    },
  },
  methods: {
    alternar() {
      this.aberta = !this.aberta
    },
  },
}
</script>

<style scoped>
.dica,
.abrir {
  margin-bottom: 12px;
  color: #F5E6D3;
  font-family: 'Pixelify Sans', system-ui, sans-serif;
  font-size: 1.25rem;
}

/* A moldura tem 42px de lado: a margem negativa deixa a caixa mais baixa. */
.conteudo {
  margin: -18px 0;
  display: flex;
  align-items: center;
  gap: 16px;
}

.conteudo p {
  flex: 1;
  margin: 0;
  line-height: 1.4;
}

img {
  display: block;
  width: 24px;
}

button {
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.conteudo button {
  padding: 8px;
}

.conteudo button img {
  width: 20px;
}

.conteudo button:hover,
.conteudo button:focus-visible {
  background: #1B0835;
}

.abrir {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
  padding: 10px 16px;
  border: 2px solid #F09467;
  background: #50364F;
}

.abrir:hover,
.abrir:focus-visible {
  border-color: #F5E6D3;
}

/* No telemóvel, o texto precisa da largura toda. */
@media (max-width: 600px) {
  .conteudo {
    gap: 6px;
  }

  .conteudo > img {
    display: none;
  }

  .conteudo p {
    font-size: 1.1rem;
  }
}
</style>

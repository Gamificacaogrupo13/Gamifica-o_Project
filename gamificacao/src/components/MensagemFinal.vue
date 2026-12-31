<template>
  <Quadro class="mensagem">
    <form @submit.prevent="guardar">
      <label for="mensagem">
        Se pudesses voltar ao teu primeiro dia de universidade, sabendo aquilo que sabes hoje,
        que mensagem deixarias a quem eras naquela altura?
      </label>
      <textarea
        id="mensagem"
        v-model.trim="texto"
        :maxlength="limite"
        rows="5"
        placeholder="Escreve aqui a tua mensagem..."
      ></textarea>
      <p class="contador">{{ texto.length }}/{{ limite }}</p>

      <div class="botoes">
        <button type="button" class="secundario" @click="passar">Ver as outras mensagens</button>
        <button type="submit" :disabled="!texto">Guardar mensagem</button>
      </div>
    </form>
  </Quadro>
</template>

<script>
import Quadro from '@/components/Quadro.vue'

export default {
  name: 'MensagemFinal',
  components: { Quadro },
  emits: ['guardar', 'passar'],
  data() {
    return {
      texto: '',
      limite: 200,
    }
  },
  methods: {
    guardar() {
      this.$emit('guardar', this.texto)
    },
    // Quem não quer escrever segue para o mural e nada fica guardado.
    passar() {
      this.$emit('passar')
    },
  },
}
</script>

<style scoped>
.mensagem {
  color: #F5E6D3;
  font-family: 'Pixelify Sans', system-ui, sans-serif;
}

label {
  display: block;
  margin-bottom: 14px;
  color: #F09467;
  font-size: 1.35rem;
  line-height: 1.4;
}

textarea {
  display: block;
  width: 100%;
  box-sizing: border-box;
  padding: 14px 16px;
  border: 2px solid #1B0835;
  background: #1B0835;
  color: #F5E6D3;
  font: inherit;
  font-size: 1.25rem;
  line-height: 1.5;
  resize: none;
}

textarea::placeholder {
  color: #F5E6D3;
  opacity: .7;
}

.contador {
  margin: 6px 0 12px;
  text-align: right;
}

.botoes {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 12px;
}

button {
  padding: 12px 18px;
  border: 2px solid #1B0835;
  background: #F09467;
  color: #1B0835;
  font: inherit;
  font-size: 1.1rem;
  cursor: pointer;
}

.secundario {
  border-color: #F09467;
  background: transparent;
  color: #F5E6D3;
}

button:enabled:hover,
button:enabled:focus-visible {
  border-color: #F5E6D3;
}

button:disabled {
  opacity: .5;
  cursor: default;
}
</style>

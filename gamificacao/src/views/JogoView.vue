<template>
  <!-- Partida a decorrer: mostra a cena guardada na store. -->
  <Background v-if="jogo.iniciado" :cenario="cena.cenario">
    <main class="pagina">
      <BarraSuperior :capitulo="jogo.capitulo" :indicadores="jogo.indicadores" />
      <CaixaDialogo
        :personagem="personagem"
        :expressao="cena.expressao"
        :texto="texto"
        :opcoes="cena.opcoes"
        @escolher="jogo.escolher"
      />
    </main>
  </Background>

  <!-- Ainda não há partida: pede o nome e começa. -->
  <Background v-else cenario="Sala_aula" escurecer>
    <main class="pagina inicio">
      <Quadro class="cartao">
        <form @submit.prevent="comecar">
          <label for="nome">Como te chamas?</label>
          <input id="nome" v-model.trim="nome" type="text" maxlength="20" autocomplete="off" required />
          <button type="submit" :disabled="!nome">Começar jogo</button>
        </form>
        <RouterLink :to="{ name: 'menu' }">Voltar ao menu</RouterLink>
      </Quadro>
    </main>
  </Background>
</template>

<script>
import { cenas } from '@/data/cenas'
import { personagens } from '@/data/personagens'
import { useJogoStore } from '@/stores/jogo'
import Background from '@/components/Background.vue'
import BarraSuperior from '@/components/BarraSuperior.vue'
import CaixaDialogo from '@/components/CaixaDialogo.vue'
import Quadro from '@/components/Quadro.vue'

export default {
  name: 'JogoView',
  components: { Background, BarraSuperior, CaixaDialogo, Quadro },
  data() {
    return {
      jogo: useJogoStore(),
      nome: '',
    }
  },
  computed: {
    // A store guarda só o id da cena; os dados estão em cenas.js.
    cena() {
      return cenas[this.jogo.cenaAtual]
    },
    // null quando ninguém está a falar (texto de situação).
    personagem() {
      return personagens[this.cena.personagem] || null
    },
    // Algumas cenas têm um texto diferente conforme a primeira escolha.
    texto() {
      const dialogo = this.cena.dialogo
      if (typeof dialogo === 'string') return dialogo
      return dialogo[this.jogo.decisoes.primeiraEscolha] || dialogo.default
    },
  },
  methods: {
    comecar() {
      this.jogo.comecar({ nome: this.nome })
    },
  },
}
</script>

<style scoped>
.pagina {
  max-width: 1100px;
  min-height: 100vh;
  box-sizing: border-box;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
}

.inicio {
  max-width: 520px;
  justify-content: center;
}

.cartao {
  color: #F5E6D3;
  font-family: 'Pixelify Sans', system-ui, sans-serif;
}

form {
  display: grid;
  gap: 14px;
  margin-bottom: 18px;
}

label {
  color: #F09467;
  font-size: 1.35rem;
  font-weight: 600;
}

input,
button {
  padding: 12px 14px;
  border: 2px solid #F5E6D3;
  border-radius: 0;
  font: inherit;
}

input {
  background: #1B0835;
  color: #F5E6D3;
}

button {
  background: #F09467;
  border-color: #F09467;
  color: #1B0835;
  cursor: pointer;
}

button:disabled {
  opacity: .5;
  cursor: default;
}

a {
  color: inherit;
}
</style>

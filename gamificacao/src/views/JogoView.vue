<template>
  <!-- Partida a decorrer: mostra a cena guardada na store. -->
  <Background
    v-if="jogo.iniciado"
    :cenario="jogo.cena.cenario"
    :escurecer="['pensamento', 'mensagem', 'mural'].includes(tipo)"
    :entardecer="Boolean(jogo.cena.calendario)"
  >
    <!-- Os dois ecrãs do fim não têm a barra superior: a história já acabou. -->
    <main v-if="tipo === 'mensagem'" class="pagina final">
      <MensagemFinal @guardar="guardarMensagem" @passar="avancar" />
    </main>
    <main v-else-if="tipo === 'mural'" class="pagina final">
      <Mural
        :mensagens="mensagensEquipa"
        :mensagem-jogador="jogo.mensagem"
        @terminar="terminar"
      />
    </main>

    <main v-else class="pagina">
      <BarraSuperior :capitulo="jogo.capitulo" :indicadores="jogo.indicadores" />
      <Calendario v-if="jogo.cena.calendario" :mes="jogo.cena.calendario" />
      <div>
        <!-- Com a "key", a dica volta a aparecer fechada em cada cena. -->
        <Dica v-if="dica" :key="jogo.cenaAtual" :texto="dica" />
        <CaixaDialogo
          :tipo="tipo"
          :personagem="personagem"
          :expressao="jogo.fala.expressao"
          :titulo="titulo"
          :texto="texto"
          :opcoes="opcoes"
          :pode-avancar="jogo.podeAvancar"
          @escolher="escolher"
          @avancar="avancar"
        />
      </div>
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

  <!-- Fica por cima de tudo quando se muda de local ou passa tempo. -->
  <Transicao :visivel="aMudar" :momento="passagem.momento" :local="passagem.local" />
</template>

<script>
import { cenas } from '@/data/cenas'
import { dicas } from '@/data/dicas'
import { mensagensEquipa } from '@/data/mensagensMural'
import { personagens } from '@/data/personagens'
import { useHexadStore } from '@/stores/hexad'
import { useJogoStore } from '@/stores/jogo'
import Background from '@/components/Background.vue'
import BarraSuperior from '@/components/BarraSuperior.vue'
import Calendario from '@/components/Calendario.vue'
import CaixaDialogo from '@/components/CaixaDialogo.vue'
import Dica from '@/components/Dica.vue'
import MensagemFinal from '@/components/MensagemFinal.vue'
import Mural from '@/components/Mural.vue'
import Quadro from '@/components/Quadro.vue'
import Transicao from '@/components/Transicao.vue'

export default {
  name: 'JogoView',
  components: {
    Background,
    BarraSuperior,
    Calendario,
    CaixaDialogo,
    Dica,
    MensagemFinal,
    Mural,
    Quadro,
    Transicao,
  },
  data() {
    return {
      hexad: useHexadStore(),
      jogo: useJogoStore(),
      mensagensEquipa,
      nome: '',
      aMudar: false, // a transição está à frente da cena
      passagem: {}, // momento e local mostrados na transição
      temporizador: null,
    }
  },
  computed: {
    // Sem "tipo" nos dados, é uma fala (se alguém fala) ou uma situação.
    tipo() {
      const { tipo, quem } = this.jogo.fala
      return tipo || (quem ? 'fala' : 'situacao')
    },
    // null no protagonista e nos textos de situação: não têm avatar.
    personagem() {
      return personagens[this.jogo.fala.quem] || null
    },
    // Quem está a falar, ou o título do aviso ou da escolha.
    titulo() {
      if (this.jogo.fala.quem === 'protagonista') return this.jogo.jogador.nome
      return this.personagem?.nome || this.jogo.fala.titulo
    },
    texto() {
      return this.jogo.texto
        .replace('{nome}', this.jogo.jogador.nome)
        .replace('{notaFrequencia}', this.jogo.notas?.frequencia)
        .replace('{notaTrabalho}', this.jogo.notas?.trabalho)
    },
    // As opções só aparecem na última fala da cena.
    opcoes() {
      if (!this.jogo.naUltimaFala || !this.jogo.cena.opcoes) return []
      // Juntamos a cada opção se está bloqueada, para a caixa a desenhar.
      return this.jogo.cena.opcoes.map((opcao) => ({
        ...opcao,
        bloqueada: this.jogo.estaBloqueada(opcao),
      }))
    },
    // A pergunta do perfil dominante, só enquanto há opções e nas cenas que têm dica.
    dica() {
      if (!this.opcoes.length) return ''
      return dicas[this.jogo.cenaAtual]?.[this.hexad.perfilDominante?.id] || ''
    },
  },
  methods: {
    comecar() {
      this.mudarPara('primeiroDia', () => this.jogo.comecar({ nome: this.nome }))
    },
    avancar() {
      // Só há mudança de cena depois da última fala.
      const proxima = this.jogo.naUltimaFala ? this.jogo.proximaCena : null
      this.mudarPara(proxima, () => this.jogo.avancar())
    },
    escolher(opcao) {
      this.mudarPara(opcao.proximaCena, () => this.jogo.escolher(opcao))
    },
    guardarMensagem(texto) {
      this.jogo.guardarMensagem(texto)
      this.avancar()
    },
    terminar() {
      this.$router.push({ name: 'menu' })
    },
    // Se a cena seguinte tiver "passagem", escurece o ecrã, faz a mudança
    // enquanto está escuro e volta a mostrar. Se não tiver, muda logo.
    mudarPara(idCena, mudanca) {
      if (this.aMudar) return

      const passagem = cenas[idCena]?.passagem
      const mesmoLocal = cenas[idCena]?.cenario === this.jogo.cena.cenario
      if (!passagem || (passagem.soSeMudarLocal && mesmoLocal)) {
        mudanca()
        return
      }

      this.passagem = passagem
      this.aMudar = true
      // 500 ms é o tempo que o ecrã demora a escurecer (Transicao.vue).
      this.temporizador = setTimeout(() => {
        mudanca()
        this.temporizador = setTimeout(() => {
          this.aMudar = false
        }, 1600)
      }, 500)
    },
  },
  // Se sairmos da página a meio, a mudança já não acontece.
  beforeUnmount() {
    clearTimeout(this.temporizador)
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

.final {
  justify-content: center;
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

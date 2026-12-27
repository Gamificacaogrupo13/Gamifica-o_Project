<template>
  <Quadro class="barra">
    <div class="conteudo">
      <strong class="capitulo">Capítulo {{ capitulo }}</strong>

      <ul class="indicadores">
        <li v-for="item in lista" :key="item.id">
          <span>{{ item.nome }} {{ item.valor }}</span>
          <progress :value="item.valor" max="100" :aria-label="item.nome" />
        </li>
      </ul>

      <RouterLink :to="{ name: 'menu' }">Menu</RouterLink>
    </div>
  </Quadro>
</template>

<script>
import { nomesIndicadores } from '@/data/indicadores'
import Quadro from '@/components/Quadro.vue'

export default {
  name: 'BarraSuperior',
  components: { Quadro },
  props: {
    capitulo: { type: Number, required: true },
    indicadores: { type: Object, required: true },
  },
  computed: {
    // Junta o nome que se mostra ao valor que vem da store.
    lista() {
      return Object.keys(nomesIndicadores).map((id) => ({
        id,
        nome: nomesIndicadores[id],
        valor: this.indicadores[id],
      }))
    },
  },
}
</script>

<style scoped>
.barra {
  color: #F5E6D3;
  font-family: 'Pixelify Sans', system-ui, sans-serif;
}

/* A moldura tem 42px de lado: a margem negativa deixa a barra mais baixa. */
.conteudo {
  margin: -18px 0;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 32px;
  align-items: center;
}

.capitulo {
  color: #F09467;
  font-size: 1.35rem;
}

.indicadores {
  flex: 1;
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 10px 24px;
}

.indicadores span {
  display: block;
  margin-bottom: 4px;
}

progress {
  display: block;
  width: 100%;
  height: 14px;
  border: 3px solid #1B0835;
  box-sizing: border-box;
  appearance: none;
  background: #1B0835;
}

progress::-webkit-progress-bar {
  background: #1B0835;
}

progress::-webkit-progress-value {
  background: #F09467;
  transition: width .4s ease;
}

progress::-moz-progress-bar {
  background: #F09467;
}

a {
  color: inherit;
}

@media (prefers-reduced-motion: reduce) {
  progress::-webkit-progress-value {
    transition: none;
  }
}
</style>

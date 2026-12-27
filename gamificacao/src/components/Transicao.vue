<template>
  <!-- Está sempre na página; a classe "visivel" é que a mostra e esconde. -->
  <div class="transicao" :class="{ visivel }" role="status">
    <p v-if="momento" class="momento">{{ momento }}</p>
    <p class="local">{{ local }}</p>
  </div>
</template>

<script>
export default {
  name: 'Transicao',
  props: {
    visivel: { type: Boolean, default: false },
    momento: { type: String, default: '' },
    local: { type: String, default: '' },
  },
}
</script>

<style scoped>
.transicao {
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 20px;
  background: #1B0835;
  color: #F5E6D3;
  font-family: 'Pixelify Sans', system-ui, sans-serif;
  text-align: center;
  opacity: 0;
  visibility: hidden;
  /* steps(6): escurece em 6 saltos, como num jogo antigo, em vez de ser contínuo. */
  transition: opacity .5s steps(6), visibility .5s;
}

.transicao.visivel {
  opacity: 1;
  visibility: visible;
}

p {
  margin: 0;
}

.momento {
  font-size: 2.5rem;
  font-weight: 600;
}

.local {
  color: #F09467;
  font-size: 1.5rem;
}

@media (prefers-reduced-motion: reduce) {
  .transicao {
    transition: none;
  }
}
</style>

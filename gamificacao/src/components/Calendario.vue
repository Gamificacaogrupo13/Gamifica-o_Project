<template>
  <!-- Três folhas que aparecem uma a uma: duas já passadas e a atual, com o mês. -->
  <div class="calendario">
    <img class="folha" :src="`${pasta}folha_passada.png`" alt="" />
    <img class="folha" :src="`${pasta}folha_passada.png`" alt="" />
    <div class="folha">
      <img :src="`${pasta}folha_atual.png`" alt="" />
      <span class="mes">{{ mes }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Calendario',
  props: {
    mes: { type: String, required: true },
  },
  computed: {
    pasta() {
      return `${import.meta.env.BASE_URL}assets/ui/`
    },
  },
}
</script>

<style scoped>
.calendario {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 6%;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
}

/* Cada folha é maior e aparece mais tarde do que a anterior. */
.folha {
  position: relative;
  width: 20%;
  image-rendering: pixelated;
  animation: aparecer .4s steps(4) backwards;
}

.folha:nth-child(2) {
  width: 27%;
  animation-delay: .7s;
}

.folha:nth-child(3) {
  width: 40%;
  animation-delay: 1.4s;
}

.folha img {
  display: block;
  width: 100%;
}

.mes {
  position: absolute;
  top: 12%;
  left: 0;
  right: 0;
  color: #1B0835;
  font-family: 'Pixelify Sans', system-ui, sans-serif;
  font-size: min(24px, 5vw);
  line-height: 1.2;
  text-align: center;
}

@keyframes aparecer {
  from {
    opacity: 0;
    transform: translateY(-16px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .folha {
    animation: none;
  }
}
</style>

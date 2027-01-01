<template>
  <RouterView />
</template>

<script>
export default {
  name: 'App',
}
</script>

<!-- Sem "scoped", porque o body está fora dos componentes. -->
<style>
/* Os browsers põem uma margem à volta da página, que deixava uma faixa branca. */
body {
  margin: 0;
}
</style>

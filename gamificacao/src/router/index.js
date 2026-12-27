import { createRouter, createWebHistory } from 'vue-router'
import { useHexadStore } from '../stores/hexad'
import MenuView from '../views/MenuView.vue'
import HexadView from '../views/HexadView.vue'
import HexadResultadoView from '../views/HexadResultadoView.vue'
import JogoView from '../views/JogoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'menu', component: MenuView },
    { path: '/hexad', name: 'hexad', component: HexadView },
    {
      path: '/hexad/resultado',
      name: 'hexad-resultado',
      component: HexadResultadoView,
      // Sem o questionário terminado não há resultado para mostrar.
      beforeEnter: (to, from, next) => {
        if (useHexadStore().concluido) next()
        else next({ name: 'hexad' })
      },
    },
    {
      path: '/jogo',
      name: 'jogo',
      component: JogoView,
      // Os valores iniciais dependem do perfil: primeiro, o questionário.
      beforeEnter: (to, from, next) => {
        if (useHexadStore().concluido) next()
        else next({ name: 'hexad' })
      },
    },
  ],
})

export default router

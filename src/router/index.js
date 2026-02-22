import { createRouter, createWebHistory } from 'vue-router'
import FormularioView from '../views/FormularioView.vue'
import ListadoView from '../views/ListadoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'formulario',
      component: FormularioView
    },
    {
      path: '/listado',
      name: 'listado',
      component: ListadoView
    }
  ]
})

export default router
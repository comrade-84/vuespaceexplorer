import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/crew',
      name: 'crew',
      component: () => import('../views/Crew.vue'),
    },
     {
      path: '/destination',
      name: 'destination',
      component: () => import('../views/Destination.vue'),
    },
     {
      path: '/tech',
      name: 'tech',
      component: () => import('../views/Tech.vue'),
    },
  ],
})

export default router

import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import DishesPage from '../views/DishesPage.vue'
import RestaurantsPage from '../views/RestaurantsPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage
    },
    {
      path: '/dishes',
      name: 'dishes',
      component: DishesPage
    },
    {
      path: '/restaurants',
      name: 'restaurants',
      component: RestaurantsPage,
    }
  ]
})

export default router

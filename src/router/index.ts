import { createRouter, createWebHistory } from 'vue-router'
import Tasks from '../pages/tasks.vue'
import Login from '../pages/login.vue'
import Register from '../pages/register.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Tasks',
      component: Tasks,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/login',
      name: 'Login',
      component: Login,
    },
    {
      path: '/register',
      name: 'Register',
      component: Register,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    }
  ],
})
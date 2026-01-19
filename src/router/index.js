import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },

    {
      path: '/profile',
      name: 'profile',
      component: () => import('../views/Profile.vue'),
    },

    {
      path: '/create',
      name: 'create',
      component: () => import('../views/CreatePost.vue'),
    },

    {
      path: '/explore',
      name: 'explore',
      component: () => import('../views/Explore.vue'),
    },

    {
      path: '/leaderboard',
      name: 'leaderboard',
      component: () => import('../views/Leaderboard.vue'),
    },

    {
      path: '/post/:id',
      name: 'post',
      component: () => import('../views/PostDetail.vue'),
    },
  ],
})

export default router

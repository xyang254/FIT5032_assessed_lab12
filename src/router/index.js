import {
  createRouter,
  createWebHistory
} from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import LoginView from '../views/LoginView.vue'
import AccessDeniedView from '../views/AccessDeniedView.vue'
import { isAuthenticated } from '../auth'
import AddBookView from '../views/AddBookView.vue'
import WeatherView from '../views/WeatherView.vue'
import CountBookAPI from '../views/CountBookAPI.vue'
import GetAllBookAPI from '../views/GetAllBookAPI.vue'

const routes = [
  {
  path: '/GetAllBookAPI',
  name: 'GetAllBookAPI',
  component: GetAllBookAPI
},
  {
  path: '/CountBookAPI',
  name: 'CountBookAPI',
  component: CountBookAPI
},
  {
  path: '/WeatherCheck',
  name: 'WeatherCheck',
  component: WeatherView
},
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path:'/addbook',
    name:'AddBook',
    component:AddBookView
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView,
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView
  },
  {
    path: '/access-denied',
    name: 'AccessDenied',
    component: AccessDeniedView
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to) => {
  if (
    to.meta.requiresAuth &&
    !isAuthenticated.value
  ) {
    return {
      name: 'AccessDenied'
    }
  }
})

export default router
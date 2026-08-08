<template>
  <header>
    <ul class="nav nav-pills justify-content-center">

      <li class="nav-item">
        <router-link
          to="/"
          class="nav-link"
          active-class="active"
        >
          Home (Week 7)
        </router-link>
      </li>

      <li class="nav-item">
        <router-link
          to="/about"
          class="nav-link"
          active-class="active"
        >
          About
        </router-link>
      </li>

      <li class="nav-item">
        <router-link
          to="/WeatherCheck"
          class="nav-link"
          active-class="active"
        >
          Get Weather
        </router-link>
      </li>

      <li class="nav-item">
        <router-link
          to="/CountBookAPI"
          class="nav-link"
          active-class="active"
        >
          Count Book API
        </router-link>
      </li>
      <li class="nav-item">
        <router-link
        to="/GetAllBookAPI"
        class="nav-link"
        active-class="active"
        >
        GetAllBookAPI
      </router-link>
      </li>
      <li
        v-if="!isAuthenticated"
        class="nav-item"
      >
        <router-link
          to="/login"
          class="nav-link"
          active-class="active"
        >
          Login
        </router-link>
      </li>

      <li
        v-else
        class="nav-item"
      >
        <button
          type="button"
          class="nav-link"
          @click="handleLogout"
        >
          Logout
        </button>
      </li>

      <li class="nav-item">
        <router-link
          to="/addbook"
          class="nav-link"
          active-class="active"
        >
          Add Book
        </router-link>
      </li>

    </ul>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { isAuthenticated, logout } from '../auth.js'

const router = useRouter()

const handleLogout = () => {
  logout()
  router.push('/login')
}
</script>
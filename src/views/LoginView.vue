<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../auth'

const username = ref('')
const password = ref('')
const errorMessage = ref('')

const router = useRouter()

const handleLogin = () => {
  const success = login(
    username.value,
    password.value
  )

  if (success) {
    errorMessage.value = ''
    router.push('/about')
  } else {
    errorMessage.value =
      'Invalid username or password.'
  }
}
</script>

<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-md-6 offset-md-3">
        <h1 class="text-center mb-4">
          Member Login
        </h1>

        <form @submit.prevent="handleLogin">
          <div class="mb-3">
            <label
              for="login-username"
              class="form-label"
            >
              Username
            </label>

            <input
              id="login-username"
              v-model="username"
              type="text"
              class="form-control"
              required
            />
          </div>

          <div class="mb-3">
            <label
              for="login-password"
              class="form-label"
            >
              Password
            </label>

            <input
              id="login-password"
              v-model="password"
              type="password"
              class="form-control"
              required
            />
          </div>

          <div
            v-if="errorMessage"
            class="alert alert-danger"
          >
            {{ errorMessage }}
          </div>

          <div class="text-center">
            <button
              type="submit"
              class="btn btn-primary"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
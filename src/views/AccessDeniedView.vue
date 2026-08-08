<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-md-6 offset-md-3 text-center">
        <h1>Access Denied</h1>

        <p class="mt-3">
          You must log in before accessing the members area.
        </p>

        <router-link
          to="/login"
          class="btn btn-primary mt-2"
        >
          Go to Login
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style>
</style>
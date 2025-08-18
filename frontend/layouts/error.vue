<template>
  <div class="error-page">
    <h1 v-if="error.statusCode === 404">Oops! Page not found</h1>
    <h1 v-else>An error occurred: {{ error.statusCode }}</h1>
    <p>{{ error.message }}</p>
    <nuxt-link to="/">Go back to Home</nuxt-link>
  </div>
</template>

<script>
export default {
  props: ['error']
}
</script>

<style>
.error-page {
  text-align: center;
  padding: 50px;
}
</style>

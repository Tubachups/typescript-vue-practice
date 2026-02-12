<script setup lang="ts">
import TheNavbar from './components/TheNavbar.vue'
import TheFooter from './components/TheFooter.vue'

</script>

<template>
  <TheNavbar :tagline="'Your Tagline Here'"/>
  <RouterView />
  <TheFooter />
</template>

<style></style>

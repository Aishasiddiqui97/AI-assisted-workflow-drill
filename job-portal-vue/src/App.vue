<template>
  <Navbar />
  <main class="mx-auto max-w-5xl px-4 py-6">
    <router-view />
  </main>
</template>

<script setup lang="ts">
import Navbar from './components/Navbar.vue'
</script>

<template>
  <SkipLink />
  <Navbar />
  <main id="main-content" class="mx-auto max-w-5xl px-4 py-6">
    <router-view @toast="addToast" />
  </main>
  <ToastNotification v-model:toasts="toasts" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SkipLink from './components/SkipLink.vue'
import Navbar from './components/Navbar.vue'
import ToastNotification from './components/ToastNotification.vue'

interface Toast { id: number; message: string; type: 'success' | 'error' }

const toasts = ref<Toast[]>([])

function addToast(message: string, type: 'success' | 'error') {
  const id = Date.now()
  toasts.value.push({ id, message, type })
  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }, 4000)
}
</script>

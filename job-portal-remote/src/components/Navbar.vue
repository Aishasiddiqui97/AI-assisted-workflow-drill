<template>
  <nav class="bg-indigo-950 text-white" role="navigation" aria-label="Main navigation">
    <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
      <router-link to="/" class="flex items-center gap-2 text-xl font-bold tracking-tight">
        <span class="rounded-lg bg-indigo-500 px-2 py-0.5 text-sm">RD</span>
        RemoteDev Jobs
      </router-link>

      <button
        type="button"
        class="rounded-lg p-2 sm:hidden"
        :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <svg v-if="!menuOpen" class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
        <svg v-else class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>

      <ul
        class="absolute left-0 right-0 top-14 flex-col gap-1 bg-indigo-950 px-4 pb-4 pt-2 shadow-lg sm:static sm:flex sm:flex-row sm:gap-6 sm:bg-transparent sm:px-0 sm:pb-0 sm:pt-0 sm:shadow-none"
        :class="menuOpen ? 'flex' : 'hidden sm:flex'"
      >
        <li>
          <router-link
            to="/"
            class="block rounded-lg px-3 py-2 text-indigo-200 transition hover:text-white sm:px-0 sm:py-0"
            :class="{ '!text-white font-semibold': $route.path === '/' }"
            @click="menuOpen = false"
          >
            Browse Jobs
          </router-link>
        </li>
        <li>
          <router-link
            to="/post-job"
            class="block rounded-lg px-3 py-2 text-indigo-200 transition hover:text-white sm:px-0 sm:py-0"
            :class="{ '!text-white font-semibold': $route.path === '/post-job' }"
            @click="menuOpen = false"
          >
            Post a Job
          </router-link>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const menuOpen = ref(false)
</script>

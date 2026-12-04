<template>
  <section class="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-10 text-white shadow-lg sm:px-10 sm:py-14">
    <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">
      Find your next remote developer role
    </h1>
    <p class="mt-2 max-w-2xl text-indigo-100">
      Browse curated remote software engineering jobs from top companies. All roles are 100% remote.
    </p>

    <div class="mt-6">
      <label for="hero-search" class="sr-only">Search jobs by keyword</label>
      <div class="relative">
        <svg
          class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-indigo-300"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <input
          id="hero-search"
          v-model="model"
          type="text"
          placeholder="Search by title, company, or skill..."
          class="w-full rounded-xl border-0 bg-white/10 py-3.5 pl-12 pr-4 text-white placeholder-indigo-200 backdrop-blur-sm focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
        />
      </div>
    </div>

    <div class="mt-5 flex flex-wrap gap-3 text-sm">
      <span class="rounded-full bg-white/10 px-3 py-1 text-indigo-100">
        10 roles
      </span>
      <span class="rounded-full bg-white/10 px-3 py-1 text-indigo-100">
        Remote worldwide
      </span>
      <span class="rounded-full bg-white/10 px-3 py-1 text-indigo-100">
        React &middot; Rust &middot; Go &middot; Python
      </span>
    </div>
  </section>
</template>

<script setup lang="ts">
const model = defineModel<string>('search', { required: true })
</script>

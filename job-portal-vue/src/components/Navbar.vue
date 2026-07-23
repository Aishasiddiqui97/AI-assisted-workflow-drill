<template>
  <nav class="bg-slate-900 text-white" role="navigation" aria-label="Main navigation">
    <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
      <router-link to="/" class="text-xl font-bold tracking-tight">
        JobPortal
      </router-link>
      <ul class="flex gap-6">
        <li>
          <router-link
            to="/"
            class="text-slate-300 transition hover:text-white"
            :class="{ '!text-white font-semibold': $route.path === '/' }"
          >
            Browse Jobs
          </router-link>
        </li>
        <li>
          <router-link
            to="/post-job"
            class="text-slate-300 transition hover:text-white"
            :class="{ '!text-white font-semibold': $route.path === '/post-job' }"
          >
            Post a Job
          </router-link>
        </li>
      </ul>
    </div>
  </nav>
</template>

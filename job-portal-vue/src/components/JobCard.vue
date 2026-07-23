<template>
  <article
    class="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
    :aria-labelledby="`job-title-${job.id}`"
  >
    <div class="mb-2 flex items-baseline gap-3">
      <h2 class="text-lg font-semibold">
        <router-link :to="`/jobs/${job.id}`" class="text-slate-900 hover:text-rose-600">
          {{ job.title }}
        </router-link>
      </h2>
      <span class="text-sm text-slate-500">{{ job.company }}</span>
    </div>

    <div class="mb-3 flex flex-wrap gap-4 text-sm text-slate-600">
      <span>{{ job.location }}</span>
      <span>{{ job.salary }}</span>
      <span
        class="rounded-full px-2.5 py-0.5 text-xs font-semibold"
        :class="badgeClass"
      >
        {{ job.type }}
      </span>
    </div>

    <p class="mb-3 line-clamp-2 text-slate-700">{{ job.description }}</p>

    <div class="flex items-center justify-between">
      <span class="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
        {{ job.category }}
      </span>
      <span class="text-xs text-slate-400">Posted: {{ job.postedDate }}</span>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Job } from '../types'

const props = defineProps<{ job: Job }>()

const badgeClass = computed(() => {
  const map: Record<string, string> = {
    'Full-Time': 'bg-green-100 text-green-800',
    'Part-Time': 'bg-yellow-100 text-yellow-800',
    Contract: 'bg-red-100 text-red-800',
    Remote: 'bg-blue-100 text-blue-800',
  }
  return map[props.job.type] || ''
})
</script>

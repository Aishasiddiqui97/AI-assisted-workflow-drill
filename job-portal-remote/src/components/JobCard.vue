<template>
  <article
    class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
    :aria-labelledby="`job-title-${job.id}`"
  >
    <div class="mb-2 flex items-start justify-between gap-3">
      <div>
        <h2 class="text-lg font-semibold">
          <router-link :to="`/jobs/${job.id}`" class="text-slate-900 hover:text-indigo-600">
            {{ job.title }}
          </router-link>
        </h2>
        <span class="text-sm text-slate-500">{{ job.company }}</span>
      </div>
      <span
        class="shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold"
        :class="levelBadge"
      >
        {{ job.experienceLevel }}
      </span>
    </div>

    <div class="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
      <span class="flex items-center gap-1">
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"/></svg>
        Remote
      </span>
      <span>{{ job.salary }}</span>
      <span
        class="rounded-full px-2 py-0.5 text-xs font-medium"
        :class="typeBadge"
      >
        {{ job.type }}
      </span>
    </div>

    <p class="mb-3 line-clamp-2 text-sm text-slate-700">{{ job.description }}</p>

    <div class="mb-3 flex flex-wrap gap-1.5">
      <span
        v-for="skill in job.skills"
        :key="skill"
        class="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600"
      >
        {{ skill }}
      </span>
    </div>

    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="rounded bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700">
          {{ job.category }}
        </span>
        <span class="text-xs text-slate-400">{{ job.postedDate }}</span>
      </div>
      <div class="flex gap-2">
        <router-link
          :to="`/jobs/${job.id}`"
          class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
        >
          Details
        </router-link>
        <button
          type="button"
          class="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-700"
          @click="$emit('quickApply', job)"
        >
          Quick Apply
        </button>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Job } from '../types'

const props = defineProps<{ job: Job }>()
defineEmits<{ quickApply: [job: Job] }>()

const levelBadge = computed(() => {
  const map: Record<string, string> = {
    Junior: 'bg-emerald-100 text-emerald-800',
    Mid: 'bg-blue-100 text-blue-800',
    Senior: 'bg-amber-100 text-amber-800',
    Lead: 'bg-purple-100 text-purple-800',
  }
  return map[props.job.experienceLevel] || ''
})

const typeBadge = computed(() => {
  const map: Record<string, string> = {
    'Full-Time': 'bg-green-100 text-green-800',
    'Part-Time': 'bg-yellow-100 text-yellow-800',
    Contract: 'bg-red-100 text-red-800',
  }
  return map[props.job.type] || ''
})
</script>

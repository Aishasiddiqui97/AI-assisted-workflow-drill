<template>
  <section v-if="job" :aria-label="`Details for ${job.title}`">
    <nav aria-label="Breadcrumb" class="mb-4">
      <router-link to="/" class="text-sm font-medium text-rose-600 hover:underline">
        &larr; Back to Jobs
      </router-link>
    </nav>

    <h1 class="text-3xl font-bold text-slate-900">{{ job.title }}</h1>
    <p class="mt-1 text-lg text-slate-500">{{ job.company }}</p>

    <div class="mt-3 mb-6 flex flex-wrap gap-4 text-sm text-slate-600">
      <span>{{ job.location }}</span>
      <span>{{ job.salary }}</span>
      <span
        class="rounded-full px-2.5 py-0.5 text-xs font-semibold"
        :class="badgeClass"
      >
        {{ job.type }}
      </span>
      <span class="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
        {{ job.category }}
      </span>
    </div>

    <section aria-label="Job description" class="mb-6">
      <h2 class="mb-2 text-xl font-semibold text-slate-800">Description</h2>
      <p class="text-slate-700 leading-relaxed">{{ job.description }}</p>
    </section>

    <section aria-label="Requirements" class="mb-8">
      <h2 class="mb-2 text-xl font-semibold text-slate-800">Requirements</h2>
      <ul class="list-inside list-disc space-y-1 text-slate-700">
        <li v-for="(req, i) in job.requirements" :key="i">{{ req }}</li>
      </ul>
    </section>

    <router-link
      :to="`/jobs/${job.id}/apply`"
      class="inline-block rounded-lg bg-rose-600 px-6 py-3 font-semibold text-white transition hover:bg-rose-700"
    >
      Apply Now
    </router-link>
  </section>

  <section v-else aria-label="Job not found">
    <h1 class="text-3xl font-bold text-slate-900">Job Not Found</h1>
    <p role="alert" class="my-4 rounded bg-red-100 px-4 py-3 text-red-800">
      The job you are looking for does not exist.
    </p>
    <router-link to="/" class="text-rose-600 hover:underline">Browse all jobs</router-link>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { jobs } from '../data'

const route = useRoute()
const job = computed(() => jobs.find(j => j.id === route.params.id))

const badgeClass = computed(() => {
  if (!job.value) return ''
  const map: Record<string, string> = {
    'Full-Time': 'bg-green-100 text-green-800',
    'Part-Time': 'bg-yellow-100 text-yellow-800',
    Contract: 'bg-red-100 text-red-800',
    Remote: 'bg-blue-100 text-blue-800',
  }
  return map[job.value.type] || ''
})
</script>

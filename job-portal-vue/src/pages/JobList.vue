<template>
  <section aria-label="Job listings">
    <h1 class="mb-6 text-3xl font-bold text-slate-900">Browse Jobs</h1>

    <form
      class="mb-8 flex flex-wrap gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
      role="search"
      aria-label="Filter jobs"
    >
      <div class="min-w-[200px] flex-1">
        <label for="search" class="mb-1 block text-xs font-semibold text-slate-500">Search</label>
        <input
          id="search"
          v-model="search"
          type="text"
          placeholder="Search by title, company, or location..."
          class="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
        />
      </div>
      <div class="min-w-[160px] flex-1">
        <label for="category" class="mb-1 block text-xs font-semibold text-slate-500">Category</label>
        <select
          id="category"
          v-model="selectedCategory"
          class="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
        >
          <option value="">All Categories</option>
          <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
        </select>
      </div>
      <div class="min-w-[140px] flex-1">
        <label for="type" class="mb-1 block text-xs font-semibold text-slate-500">Job Type</label>
        <select
          id="type"
          v-model="selectedType"
          class="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
        >
          <option value="">All Types</option>
          <option v-for="t in jobTypes" :key="t" :value="t">{{ t }}</option>
        </select>
      </div>
    </form>

    <div v-if="filtered.length === 0" role="alert" class="mb-4 rounded bg-red-100 px-4 py-3 text-red-800">
      No jobs match your filters.
    </div>

    <div v-else class="flex flex-col gap-4">
      <JobCard v-for="job in filtered" :key="job.id" :job="job" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { jobs, categories, jobTypes } from '../data'
import JobCard from '../components/JobCard.vue'

const search = ref('')
const selectedCategory = ref('')
const selectedType = ref('')

const filtered = computed(() =>
  jobs.filter(job => {
    const q = search.value.toLowerCase()
    const matchSearch =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.location.toLowerCase().includes(q)
    const matchCategory = !selectedCategory.value || job.category === selectedCategory.value
    const matchType = !selectedType.value || job.type === selectedType.value
    return matchSearch && matchCategory && matchType
  }),
)
</script>

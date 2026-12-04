<template>
  <div>
    <HeroSearch v-model:search="search" />

    <Transition name="fade">
      <div v-if="justCleared" class="mt-4 rounded-lg bg-indigo-50 px-4 py-2 text-center text-sm text-indigo-700">
        Filters cleared. Showing all {{ jobs.length }} roles.
      </div>
    </Transition>

    <div class="mt-6">
      <FilterBar
        v-model:category="selectedCategory"
        v-model:level="selectedLevel"
        v-model:type="selectedType"
        v-model:skills="selectedSkills"
      />
    </div>

    <div class="mt-5 mb-3 flex items-center justify-between">
      <p class="text-sm text-slate-500">
        <span class="font-semibold text-slate-800">{{ filtered.length }}</span>
        {{ filtered.length === 1 ? 'role' : 'roles' }} found
      </p>
      <button
        v-if="hasActiveFilters"
        type="button"
        class="text-sm font-medium text-indigo-600 transition hover:text-indigo-800"
        @click="clearFilters"
      >
        Clear all filters
      </button>
    </div>

    <TransitionGroup
      v-if="filtered.length > 0"
      tag="div"
      class="flex flex-col gap-4"
      name="list"
    >
      <JobCard
        v-for="job in filtered"
        :key="job.id"
        :job="job"
        @quick-apply="openApply(job)"
      />
    </TransitionGroup>

    <div v-else role="alert" class="rounded-xl bg-amber-50 px-5 py-10 text-center text-amber-800">
      <svg class="mx-auto mb-2 h-10 w-10 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
      <p class="font-semibold">No jobs match your filters</p>
      <p class="mt-1 text-sm">Try adjusting your search or selecting different skills.</p>
    </div>

    <ApplyModal
      :visible="applyModalVisible"
      :job="applyJob"
      @close="applyModalVisible = false"
      @applied="onApplied"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { jobs } from '../data'
import type { Job } from '../types'
import HeroSearch from '../components/HeroSearch.vue'
import FilterBar from '../components/FilterBar.vue'
import JobCard from '../components/JobCard.vue'
import ApplyModal from '../components/ApplyModal.vue'

const emit = defineEmits(['toast'])

const search = ref('')
const selectedCategory = ref('')
const selectedLevel = ref('')
const selectedType = ref('')
const selectedSkills = ref<string[]>([])
const justCleared = ref(false)

const applyModalVisible = ref(false)
const applyJob = ref<Job | null>(null)

function openApply(job: Job) {
  applyJob.value = job
  applyModalVisible.value = true
}

function onApplied(title: string) {
  emit('toast', `Applied to ${title}!`, 'success')
}

const hasActiveFilters = computed(() =>
  !!search.value || !!selectedCategory.value || !!selectedLevel.value ||
  !!selectedType.value || selectedSkills.value.length > 0
)

function clearFilters() {
  search.value = ''
  selectedCategory.value = ''
  selectedLevel.value = ''
  selectedType.value = ''
  selectedSkills.value = []
  justCleared.value = true
  setTimeout(() => justCleared.value = false, 2000)
}

const filtered = computed(() =>
  jobs.filter(job => {
    const q = search.value.toLowerCase()
    const matchSearch =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.skills.some(s => s.toLowerCase().includes(q))
    const matchCategory = !selectedCategory.value || job.category === selectedCategory.value
    const matchLevel = !selectedLevel.value || job.experienceLevel === selectedLevel.value
    const matchType = !selectedType.value || job.type === selectedType.value
    const matchSkills =
      selectedSkills.value.length === 0 ||
      selectedSkills.value.every(s => job.skills.includes(s))
    return matchSearch && matchCategory && matchLevel && matchType && matchSkills
  }),
)
</script>

<style scoped>
.list-enter-active { transition: all 0.3s ease-out; }
.list-leave-active { transition: all 0.2s ease-in; }
.list-enter-from { opacity: 0; transform: translateY(10px); }
.list-leave-to { opacity: 0; transform: translateX(-20px); }
.list-move { transition: transform 0.3s ease; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>

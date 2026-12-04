<template>
  <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div class="mb-4 grid gap-4 sm:grid-cols-3">
      <div>
        <label for="fb-category" class="mb-1 block text-xs font-semibold text-slate-500">Category</label>
        <select
          id="fb-category"
          v-model="category"
          class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
        >
          <option value="">All Categories</option>
          <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
        </select>
      </div>
      <div>
        <label for="fb-level" class="mb-1 block text-xs font-semibold text-slate-500">Experience</label>
        <select
          id="fb-level"
          v-model="level"
          class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
        >
          <option value="">All Levels</option>
          <option v-for="l in allLevels" :key="l" :value="l">{{ l }}</option>
        </select>
      </div>
      <div>
        <label for="fb-type" class="mb-1 block text-xs font-semibold text-slate-500">Employment</label>
        <select
          id="fb-type"
          v-model="type"
          class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
        >
          <option value="">All Types</option>
          <option v-for="t in jobTypes" :key="t" :value="t">{{ t }}</option>
        </select>
      </div>
    </div>

    <div>
      <p class="mb-2 text-xs font-semibold text-slate-500">Filter by skills</p>
      <div class="flex flex-wrap gap-1.5">
        <SkillTag
          v-for="s in allSkills"
          :key="s"
          :skill="s"
          :active="skills.includes(s)"
          @toggle="toggle(s)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { allSkills, allLevels, jobs } from '../data'
import SkillTag from './SkillTag.vue'

const category = defineModel<string>('category', { default: '' })
const level = defineModel<string>('level', { default: '' })
const type = defineModel<string>('type', { default: '' })
const skills = defineModel<string[]>('skills', { default: () => [] })

const categories = computed(() => [...new Set(jobs.map(j => j.category))])
const jobTypes = computed(() => [...new Set(jobs.map(j => j.type))])

function toggle(skill: string) {
  const i = skills.value.indexOf(skill)
  if (i >= 0) skills.value.splice(i, 1)
  else skills.value.push(skill)
}
</script>

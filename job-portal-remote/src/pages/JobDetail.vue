<template>
  <section v-if="job" :aria-label="`Details for ${job.title}`">
    <nav aria-label="Breadcrumb" class="mb-4">
      <router-link to="/" class="text-sm font-medium text-indigo-600 hover:underline">
        &larr; Back to Jobs
      </router-link>
    </nav>

    <div class="mb-2 flex items-start justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-slate-900">{{ job.title }}</h1>
        <p class="mt-1 text-lg text-slate-500">{{ job.company }}</p>
      </div>
      <span class="shrink-0 rounded-full px-3 py-1 text-xs font-semibold" :class="levelBadge">
        {{ job.experienceLevel }}
      </span>
    </div>

    <div class="mb-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
      <span class="flex items-center gap-1">
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"/></svg>
        Remote
      </span>
      <span>{{ job.salary }}</span>
      <span class="rounded-full px-2.5 py-0.5 text-xs font-medium" :class="typeBadge">{{ job.type }}</span>
      <span class="rounded bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700">{{ job.category }}</span>
    </div>

    <div class="mb-6 flex flex-wrap gap-1.5">
      <span v-for="skill in job.skills" :key="skill"
        class="rounded-md bg-slate-100 px-2.5 py-1 text-sm font-medium text-slate-700"
      >{{ skill }}</span>
    </div>

    <section aria-label="Job description" class="mb-6">
      <h2 class="mb-2 text-xl font-semibold text-slate-800">Description</h2>
      <p class="text-slate-700 leading-relaxed">{{ job.description }}</p>
    </section>

    <section aria-label="Requirements" class="mb-8">
      <h2 class="mb-2 text-xl font-semibold text-slate-800">Requirements</h2>
      <ul class="list-inside list-disc space-y-1.5 text-slate-700">
        <li v-for="(req, i) in job.requirements" :key="i">{{ req }}</li>
      </ul>
    </section>

    <section aria-label="Apply for this job" class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 class="mb-4 text-xl font-semibold text-slate-800">Apply for this position</h2>

      <form v-if="!submitted" @submit.prevent="onSubmit" novalidate>
        <div class="mb-3 sm:flex sm:gap-4">
          <div class="mb-3 sm:mb-0 sm:flex-1">
            <AppInput v-model="form.fullName" input-id="jd-name" label="Full Name" :error="errors.fullName" />
          </div>
          <div class="sm:flex-1">
            <AppInput v-model="form.email" input-id="jd-email" label="Email" type="email" :error="errors.email" />
          </div>
        </div>

        <div class="mb-3 sm:flex sm:gap-4">
          <div class="mb-3 sm:mb-0 sm:flex-1">
            <AppInput v-model="form.phone" input-id="jd-phone" label="Phone" type="tel" :error="errors.phone" />
          </div>
          <div class="sm:flex-1">
            <AppInput v-model="form.portfolioUrl" input-id="jd-portfolio" label="Portfolio / GitHub" optional type="url" placeholder="https://github.com/yourhandle" />
          </div>
        </div>

        <div class="mb-4">
          <label for="jd-cover" class="mb-1 block text-sm font-medium" :class="errors.coverLetter ? 'text-red-700' : 'text-slate-700'">Cover Letter</label>
          <textarea id="jd-cover" v-model="form.coverLetter" rows="4"
            :aria-invalid="!!errors.coverLetter"
            class="w-full rounded-lg border px-3 py-2 text-sm transition focus:outline-none focus:ring-2"
            :class="errors.coverLetter ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : 'border-slate-300 focus:border-indigo-400 focus:ring-indigo-100'"
            placeholder="Tell us why you are a great fit..."
          ></textarea>
          <p v-if="errors.coverLetter" class="mt-1 text-xs text-red-600" role="alert">{{ errors.coverLetter }}</p>
        </div>

        <button type="submit" :disabled="submitting"
          class="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {{ submitting ? 'Submitting...' : 'Submit Application' }}
        </button>
      </form>

      <Transition name="fade">
        <p v-if="submitted" class="rounded-lg bg-emerald-50 px-4 py-3 text-center text-sm font-medium text-emerald-700" role="alert">
          Application submitted for {{ job.title }} at {{ job.company }}!
        </p>
      </Transition>
    </section>
  </section>

  <section v-else aria-label="Job not found">
    <h1 class="text-3xl font-bold text-slate-900">Job Not Found</h1>
    <p role="alert" class="my-4 rounded-lg bg-red-50 px-4 py-3 text-red-800">
      The job you are looking for does not exist.
    </p>
    <router-link to="/" class="font-medium text-indigo-600 hover:underline">Browse all jobs</router-link>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { jobs } from '../data'
import type { Application } from '../types'
import { useFormValidation } from '../composables/useFormValidation'
import AppInput from '../components/AppInput.vue'

const route = useRoute()
const job = computed(() => jobs.find(j => j.id === route.params.id))
const { errors, validate } = useFormValidation()

const form = reactive({ fullName: '', email: '', phone: '', portfolioUrl: '', coverLetter: '' })
const submitting = ref(false)
const submitted = ref(false)

const levelBadge = computed(() => {
  if (!job.value) return ''
  const map: Record<string, string> = {
    Junior: 'bg-emerald-100 text-emerald-800', Mid: 'bg-blue-100 text-blue-800',
    Senior: 'bg-amber-100 text-amber-800', Lead: 'bg-purple-100 text-purple-800',
  }
  return map[job.value.experienceLevel] || ''
})

const typeBadge = computed(() => {
  if (!job.value) return ''
  const map: Record<string, string> = {
    'Full-Time': 'bg-green-100 text-green-800', 'Part-Time': 'bg-yellow-100 text-yellow-800',
    Contract: 'bg-red-100 text-red-800',
  }
  return map[job.value.type] || ''
})

function onSubmit() {
  if (!job.value) return
  const rules = {
    fullName: [{ test: () => form.fullName.length >= 2, message: 'Name must be at least 2 characters' }],
    email: [{ test: () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email), message: 'Please enter a valid email' }],
    phone: [{ test: () => form.phone.length >= 10 && /^[\d\s\-()]+$/.test(form.phone), message: 'Phone must be at least 10 digits' }],
    coverLetter: [{ test: () => form.coverLetter.length >= 20, message: 'Cover letter must be at least 20 characters' }],
  }
  if (!validate(rules)) return
  submitting.value = true
  const app: Application = { jobId: job.value.id, ...form, referrer: '' }
  const existing: Application[] = JSON.parse(localStorage.getItem('applications') || '[]')
  existing.push(app)
  localStorage.setItem('applications', JSON.stringify(existing))
  submitting.value = false
  submitted.value = true
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>

<template>
  <section v-if="job" aria-label="Job application form">
    <nav aria-label="Breadcrumb" class="mb-4">
      <router-link :to="`/jobs/${job.id}`" class="text-sm font-medium text-rose-600 hover:underline">
        &larr; Back to {{ job.title }}
      </router-link>
    </nav>

    <h1 class="mb-1 text-3xl font-bold text-slate-900">Apply for {{ job.title }}</h1>
    <p class="mb-6 text-slate-500">{{ job.company }}</p>

    <form
      @submit.prevent="onSubmit"
      class="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
      novalidate
    >
      <div class="mb-4">
        <label for="fullName" class="mb-1 block font-medium text-slate-700">Full Name</label>
        <input
          id="fullName"
          v-model="form.fullName"
          type="text"
          :aria-invalid="!!errors.fullName"
          :aria-describedby="errors.fullName ? 'fullName-error' : undefined"
          class="w-full rounded border px-3 py-2 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
          :class="{ 'border-red-400': errors.fullName }"
        />
        <p v-if="errors.fullName" :id="'fullName-error'" class="mt-1 text-sm text-red-600" role="alert">
          {{ errors.fullName }}
        </p>
      </div>

      <div class="mb-4">
        <label for="email" class="mb-1 block font-medium text-slate-700">Email</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          :aria-invalid="!!errors.email"
          :aria-describedby="errors.email ? 'email-error' : undefined"
          class="w-full rounded border px-3 py-2 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
          :class="{ 'border-red-400': errors.email }"
        />
        <p v-if="errors.email" :id="'email-error'" class="mt-1 text-sm text-red-600" role="alert">
          {{ errors.email }}
        </p>
      </div>

      <div class="mb-4">
        <label for="phone" class="mb-1 block font-medium text-slate-700">Phone</label>
        <input
          id="phone"
          v-model="form.phone"
          type="tel"
          :aria-invalid="!!errors.phone"
          :aria-describedby="errors.phone ? 'phone-error' : undefined"
          class="w-full rounded border px-3 py-2 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
          :class="{ 'border-red-400': errors.phone }"
        />
        <p v-if="errors.phone" :id="'phone-error'" class="mt-1 text-sm text-red-600" role="alert">
          {{ errors.phone }}
        </p>
      </div>

      <div class="mb-6">
        <label for="coverLetter" class="mb-1 block font-medium text-slate-700">Cover Letter</label>
        <textarea
          id="coverLetter"
          v-model="form.coverLetter"
          rows="6"
          :aria-invalid="!!errors.coverLetter"
          :aria-describedby="errors.coverLetter ? 'coverLetter-error' : undefined"
          class="w-full rounded border px-3 py-2 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
          :class="{ 'border-red-400': errors.coverLetter }"
        ></textarea>
        <p v-if="errors.coverLetter" :id="'coverLetter-error'" class="mt-1 text-sm text-red-600" role="alert">
          {{ errors.coverLetter }}
        </p>
      </div>

      <button
        type="submit"
        :disabled="submitting"
        class="rounded-lg bg-rose-600 px-6 py-3 font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{ submitting ? 'Submitting...' : 'Submit Application' }}
      </button>
    </form>
  </section>

  <section v-else aria-label="Job not found">
    <h1 class="text-3xl font-bold text-slate-900">Job Not Found</h1>
    <p role="alert" class="my-4 rounded bg-red-100 px-4 py-3 text-red-800">
      The job you are applying to does not exist.
    </p>
    <router-link to="/" class="text-rose-600 hover:underline">Browse all jobs</router-link>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { jobs } from '../data'
import type { Application } from '../types'

const route = useRoute()
const router = useRouter()
const job = computed(() => jobs.find(j => j.id === route.params.id))

interface FormData {
  fullName: string
  email: string
  phone: string
  coverLetter: string
}

const form = reactive<FormData>({
  fullName: '',
  email: '',
  phone: '',
  coverLetter: '',
})

const errors = reactive<Record<string, string>>({})
const submitting = ref(false)

function validate(): boolean {
  Object.keys(errors).forEach(k => delete errors[k])

  if (form.fullName.length < 2) errors.fullName = 'Name must be at least 2 characters'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Please enter a valid email'
  if (form.phone.length < 10 || !/^[\d\s\-()]+$/.test(form.phone))
    errors.phone = 'Phone must be at least 10 digits'
  if (form.coverLetter.length < 20) errors.coverLetter = 'Cover letter must be at least 20 characters'

  return Object.keys(errors).length === 0
}

function onSubmit() {
  if (!validate() || !job.value) return
  submitting.value = true

  const application: Application = { jobId: job.value.id, ...form }
  const existing: Application[] = JSON.parse(localStorage.getItem('applications') || '[]')
  existing.push(application)
  localStorage.setItem('applications', JSON.stringify(existing))

  router.push(`/jobs/${job.value.id}`)
}
</script>

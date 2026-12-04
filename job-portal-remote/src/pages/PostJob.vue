<template>
  <section aria-label="Post a remote developer job">
    <nav aria-label="Breadcrumb" class="mb-4">
      <router-link to="/" class="text-sm font-medium text-indigo-600 hover:underline">
        &larr; Back to Jobs
      </router-link>
    </nav>

    <h1 class="mb-1 text-3xl font-bold text-slate-900">Post a Remote Developer Job</h1>
    <p class="mb-6 text-slate-500">
      Reach thousands of remote developers worldwide. List your role for free.
    </p>

    <form
      @submit.prevent="onSubmit"
      class="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
      novalidate
    >
      <div class="mb-4">
        <label for="title" class="mb-1 block font-medium text-slate-700">Job Title</label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          placeholder="e.g. Senior React Engineer"
          :aria-invalid="!!errors.title"
          :aria-describedby="errors.title ? 'title-error' : undefined"
          class="w-full rounded-lg border px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          :class="{ 'border-red-400': errors.title }"
        />
        <p v-if="errors.title" id="title-error" class="mt-1 text-sm text-red-600" role="alert">{{ errors.title }}</p>
      </div>

      <div class="mb-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label for="company" class="mb-1 block font-medium text-slate-700">Company</label>
          <input
            id="company"
            v-model="form.company"
            type="text"
            :aria-invalid="!!errors.company"
            :aria-describedby="errors.company ? 'company-error' : undefined"
            class="w-full rounded-lg border px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            :class="{ 'border-red-400': errors.company }"
          />
          <p v-if="errors.company" id="company-error" class="mt-1 text-sm text-red-600" role="alert">{{ errors.company }}</p>
        </div>
        <div>
          <label for="salary" class="mb-1 block font-medium text-slate-700">Salary Range</label>
          <input
            id="salary"
            v-model="form.salary"
            type="text"
            placeholder="e.g. $120k – $160k"
            :aria-invalid="!!errors.salary"
            :aria-describedby="errors.salary ? 'salary-error' : undefined"
            class="w-full rounded-lg border px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            :class="{ 'border-red-400': errors.salary }"
          />
          <p v-if="errors.salary" id="salary-error" class="mt-1 text-sm text-red-600" role="alert">{{ errors.salary }}</p>
        </div>
      </div>

      <div class="mb-4 grid gap-4 sm:grid-cols-3">
        <div>
          <label for="type" class="mb-1 block font-medium text-slate-700">Employment Type</label>
          <select
            id="type"
            v-model="form.type"
            class="w-full rounded-lg border px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          >
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Contract">Contract</option>
          </select>
        </div>
        <div>
          <label for="category" class="mb-1 block font-medium text-slate-700">Category</label>
          <select
            id="category"
            v-model="form.category"
            class="w-full rounded-lg border px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          >
            <option value="">Select category</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Full-Stack">Full-Stack</option>
            <option value="Mobile">Mobile</option>
            <option value="DevTools">DevTools</option>
            <option value="AI/ML">AI/ML</option>
          </select>
        </div>
        <div>
          <label for="level" class="mb-1 block font-medium text-slate-700">Experience Level</label>
          <select
            id="level"
            v-model="form.experienceLevel"
            class="w-full rounded-lg border px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          >
            <option value="Junior">Junior</option>
            <option value="Mid">Mid</option>
            <option value="Senior">Senior</option>
            <option value="Lead">Lead</option>
          </select>
        </div>
      </div>

      <div class="mb-4">
        <label for="skills" class="mb-1 block font-medium text-slate-700">Required Skills (comma-separated)</label>
        <input
          id="skills"
          v-model="form.skillsInput"
          type="text"
          placeholder="e.g. React, TypeScript, Node.js"
          :aria-invalid="!!errors.skills"
          :aria-describedby="errors.skills ? 'skills-error' : undefined"
          class="w-full rounded-lg border px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          :class="{ 'border-red-400': errors.skills }"
        />
        <p v-if="errors.skills" id="skills-error" class="mt-1 text-sm text-red-600" role="alert">{{ errors.skills }}</p>
      </div>

      <div class="mb-4">
        <label for="description" class="mb-1 block font-medium text-slate-700">Job Description</label>
        <textarea
          id="description"
          v-model="form.description"
          rows="6"
          :aria-invalid="!!errors.description"
          :aria-describedby="errors.description ? 'description-error' : undefined"
          class="w-full rounded-lg border px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          :class="{ 'border-red-400': errors.description }"
        ></textarea>
        <p v-if="errors.description" id="description-error" class="mt-1 text-sm text-red-600" role="alert">{{ errors.description }}</p>
      </div>

      <div class="mb-6">
        <label for="requirements" class="mb-1 block font-medium text-slate-700">Requirements (one per line)</label>
        <textarea
          id="requirements"
          v-model="form.requirements"
          rows="4"
          :aria-invalid="!!errors.requirements"
          :aria-describedby="errors.requirements ? 'requirements-error' : undefined"
          class="w-full rounded-lg border px-3 py-2 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          :class="{ 'border-red-400': errors.requirements }"
        ></textarea>
        <p v-if="errors.requirements" id="requirements-error" class="mt-1 text-sm text-red-600" role="alert">{{ errors.requirements }}</p>
      </div>

      <button
        type="submit"
        :disabled="submitting"
        class="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{ submitting ? 'Posting...' : 'Post Job' }}
      </button>
    </form>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  title: '',
  company: '',
  salary: '',
  type: 'Full-Time',
  category: '',
  experienceLevel: 'Mid',
  skillsInput: '',
  description: '',
  requirements: '',
})

const errors = reactive<Record<string, string>>({})
const submitting = ref(false)

function validate(): boolean {
  Object.keys(errors).forEach(k => delete errors[k])
  if (form.title.length < 5) errors.title = 'Title must be at least 5 characters'
  if (form.company.length < 2) errors.company = 'Company name must be at least 2 characters'
  if (!form.salary) errors.salary = 'Salary is required'
  if (!form.category) errors.category = 'Category is required'
  if (!form.skillsInput.trim()) errors.skills = 'At least one skill is required'
  if (form.description.length < 50) errors.description = 'Description must be at least 50 characters'
  if (form.requirements.length < 20) errors.requirements = 'Requirements must be at least 20 characters'
  return Object.keys(errors).length === 0
}

function onSubmit() {
  if (!validate()) return
  submitting.value = true

  const newJob = {
    id: String(Date.now()),
    title: form.title,
    company: form.company,
    salary: form.salary,
    type: form.type,
    category: form.category,
    experienceLevel: form.experienceLevel,
    skills: form.skillsInput.split(',').map(s => s.trim()).filter(Boolean),
    description: form.description,
    requirements: form.requirements.split('\n').filter(r => r.trim()),
    postedDate: new Date().toISOString().split('T')[0],
  }

  console.log('Job posted:', newJob)
  router.push('/')
}
</script>

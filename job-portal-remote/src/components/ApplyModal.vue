<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="visible"
        ref="backdropRef"
        class="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 px-4 py-10 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-label="`Quick apply for ${job?.title}`"
        @click.self="$emit('close')"
        @keydown.esc="$emit('close')"
      >
        <div ref="panelRef" class="w-full max-w-lg rounded-xl bg-white shadow-2xl">
          <div class="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <div>
              <h2 class="text-lg font-bold text-slate-900">Quick Apply</h2>
              <p v-if="job" class="text-sm text-slate-500">{{ job.title }} &middot; {{ job.company }}</p>
            </div>
            <button
              ref="closeBtnRef"
              type="button"
              class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              aria-label="Close dialog"
              @click="$emit('close')"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <form @submit.prevent="onSubmit" novalidate class="px-6 py-4">
            <AppInput
              v-model="form.fullName"
              input-id="qa-name"
              label="Full Name"
              :error="errors.fullName"
            />
            <AppInput
              v-model="form.email"
              input-id="qa-email"
              label="Email"
              type="email"
              :error="errors.email"
            />
            <AppInput
              v-model="form.phone"
              input-id="qa-phone"
              label="Phone"
              type="tel"
              :error="errors.phone"
            />
            <AppInput
              v-model="form.portfolioUrl"
              input-id="qa-portfolio"
              label="Portfolio / GitHub"
              optional
              type="url"
              placeholder="https://github.com/yourhandle"
            />

            <div class="mb-4">
              <label for="qa-cover" class="mb-1 block text-sm font-medium" :class="errors.coverLetter ? 'text-red-700' : 'text-slate-700'">
                Cover Letter
              </label>
              <textarea
                id="qa-cover"
                :value="form.coverLetter"
                @input="form.coverLetter = ($event.target as HTMLTextAreaElement).value"
                rows="4"
                :aria-invalid="!!errors.coverLetter"
                :aria-describedby="errors.coverLetter ? 'qa-cover-error' : undefined"
                class="w-full rounded-lg border px-3 py-2 text-sm transition focus:outline-none focus:ring-2"
                :class="errors.coverLetter
                  ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
                  : 'border-slate-300 focus:border-indigo-400 focus:ring-indigo-100'"
                placeholder="Briefly tell us why you are a fit..."
              ></textarea>
              <p v-if="errors.coverLetter" id="qa-cover-error" class="mt-1 text-xs text-red-600" role="alert">
                {{ errors.coverLetter }}
              </p>
            </div>

            <button
              type="submit"
              :disabled="submitting"
              class="w-full rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {{ submitted ? 'Applied!' : submitting ? 'Submitting...' : 'Submit Application' }}
            </button>

            <p v-if="submitted" class="mt-3 text-center text-sm font-medium text-emerald-600">
              Application submitted successfully!
            </p>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { reactive, ref, watch, nextTick } from 'vue'
import type { Job, Application } from '../types'
import { useFormValidation } from '../composables/useFormValidation'
import AppInput from './AppInput.vue'

const props = defineProps<{ visible: boolean; job: Job | null }>()
const emit = defineEmits<{ close: []; applied: [title: string] }>()

const { errors, validate } = useFormValidation()

const form = reactive({ fullName: '', email: '', phone: '', portfolioUrl: '', coverLetter: '' })
const submitting = ref(false)
const submitted = ref(false)

const backdropRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const closeBtnRef = ref<HTMLElement | null>(null)

watch(() => props.visible, async (v) => {
  if (v) {
    form.fullName = ''; form.email = ''; form.phone = ''; form.portfolioUrl = ''; form.coverLetter = ''
    submitting.value = false; submitted.value = false
    await nextTick()
    closeBtnRef.value?.focus()
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

function onKeydown(e: KeyboardEvent) {
  if (e.key !== 'Tab' || !panelRef.value) return
  const focusable = panelRef.value.querySelectorAll<HTMLElement>(
    'button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
  )
  if (focusable.length === 0) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault(); last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault(); first.focus()
  }
}

watch(() => props.visible, (v) => {
  if (v) document.addEventListener('keydown', onKeydown)
  else document.removeEventListener('keydown', onKeydown)
})

function onSubmit() {
  const rules = {
    fullName: [{ test: () => form.fullName.length >= 2, message: 'Name must be at least 2 characters' }],
    email: [{ test: () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email), message: 'Please enter a valid email' }],
    phone: [{ test: () => form.phone.length >= 10 && /^[\d\s\-()]+$/.test(form.phone), message: 'Phone must be at least 10 digits' }],
    coverLetter: [{ test: () => form.coverLetter.length >= 20, message: 'Cover letter must be at least 20 characters' }],
  }
  if (!validate(rules) || !props.job) return
  submitting.value = true
  const app: Application = { jobId: props.job.id, ...form, referrer: '' }
  const existing: Application[] = JSON.parse(localStorage.getItem('applications') || '[]')
  existing.push(app)
  localStorage.setItem('applications', JSON.stringify(existing))
  submitting.value = false
  submitted.value = true
  emit('applied', props.job.title)
  setTimeout(() => emit('close'), 1400)
}
</script>

<style scoped>
.modal-enter-active { transition: all 0.2s ease-out; }
.modal-leave-active { transition: all 0.15s ease-in; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.modal-enter-from > div, .modal-leave-to > div { transform: scale(0.95); }
</style>

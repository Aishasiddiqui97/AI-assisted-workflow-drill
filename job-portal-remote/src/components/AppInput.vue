<template>
  <div class="mb-3">
    <label
      v-if="label"
      :for="inputId"
      class="mb-1 block text-sm font-medium"
      :class="error ? 'text-red-700' : 'text-slate-700'"
    >
      {{ label }}
      <span v-if="optional" class="font-normal text-slate-400">(optional)</span>
    </label>
    <input
      :id="inputId"
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      v-bind="$attrs"
      :aria-invalid="!!error"
      :aria-describedby="error ? `${inputId}-error` : undefined"
      class="w-full rounded-lg border px-3 py-2 text-sm transition focus:outline-none focus:ring-2"
      :class="error
        ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
        : 'border-slate-300 focus:border-indigo-400 focus:ring-indigo-100'"
    />
    <p v-if="error" :id="`${inputId}-error`" class="mt-1 text-xs text-red-600" role="alert">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string
  inputId: string
  label?: string
  error?: string
  optional?: boolean
}>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

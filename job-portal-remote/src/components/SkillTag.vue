<template>
  <button
    type="button"
    :aria-pressed="active"
    class="rounded-full px-3 py-1 text-xs font-medium transition"
    :class="active
      ? 'bg-indigo-600 text-white shadow-sm'
      : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'"
    @click="$emit('toggle')"
  >
    {{ skill }}
  </button>
</template>

<script setup lang="ts">
defineProps<{ skill: string; active: boolean }>()
defineEmits<{ toggle: [] }>()
</script>

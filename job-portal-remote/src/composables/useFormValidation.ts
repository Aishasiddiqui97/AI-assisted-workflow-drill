import { reactive } from 'vue'

interface Errors {
  [key: string]: string
}

export function useFormValidation() {
  const errors = reactive<Errors>({})

  function clear() {
    Object.keys(errors).forEach(k => delete errors[k])
  }

  function validate(rules: Record<string, { test: () => boolean; message: string }[]>): boolean {
    clear()
    let valid = true
    for (const [field, fieldRules] of Object.entries(rules)) {
      for (const rule of fieldRules) {
        if (!rule.test()) {
          errors[field] = rule.message
          valid = false
          break
        }
      }
    }
    return valid
  }

  return { errors, validate, clear }
}

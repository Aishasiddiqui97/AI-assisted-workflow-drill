# Workflow Comparison

## Round 1

The first iteration used a weak, underspecified prompt: "Settings form banao." The AI produced a basic React form with `useState`, manual `handleChange`, a hand-written `validate()` function with a weak email regex (`/\S+@\S+\.\S+/`), and no password validation whatsoever. Styling was done with inline styles. There were no unit tests, no ARIA attributes, no `htmlFor`/`id` label associations, and no focus management. The form accepted empty passwords and trivially invalid emails like `a@b`. While functional, this code would never pass a real code review.

## Round 2

The second prompt was detailed and explicit:

> Create a Settings form using React, TypeScript, react-hook-form, Zod, Tailwind CSS, controlled inputs, validation messages, accessible labels, keyboard navigation, responsive UI, and unit tests.

The AI delivered a complete solution:

- **Validation**: Zod schema with `.min(1)` for name, `.email()` for email, and `.min(8).regex(...)` for password (uppercase + digit).
- **Structure**: Schema separated from component logic; `useForm` with `zodResolver` handles state and validation declaratively.
- **Accessibility**: `htmlFor`/`id` pairing, `aria-invalid`, `aria-describedby` linking to error messages, `role="alert"` on errors, `role="status"` on success banner, `noValidate` on `<form>`.
- **Styling**: Tailwind utility classes replacing inline styles; focus rings, responsive max-width, hover states.
- **Tests**: 7 unit tests covering render, validation errors, valid submission, and ARIA attributes, using `vitest` + `@testing-library/react`.
- **Edge cases**: Whitespace-only names (`.min(1)`), browser validation suppression (`noValidate`), form reset after successful submit.

## AI Mistakes

Several gaps had to be fixed manually:

1. **Missing email validation** — The initial Zod schema had no `.email()` call on the email field. Added manually.
2. **Password accepted empty string** — The first draft of the schema only checked `.min(8)`, which passes for empty input. Fixed by adding `.min(1)` or relying on Zod's default behavior with `z.string().min(8)` which actually does reject empty, but the initial version omitted the password field entirely.
3. **Vitest fork pool crash** — The AI's test config used the default `fork` pool, which failed due to spaces in the project directory path (`week 2 project`). Fixed by switching to `pool: 'threads'` in the vitest config.
4. **Incorrect Tailwind v3 config** — The AI initially tried to generate `tailwind.config.js` and `postcss.config.js` for Tailwind v3, but the installed version was v4 (which uses the Vite plugin approach). Fixed by removing those files and adding `@tailwindcss/vite` to the Vite plugins.
5. **No test setup file** — The AI forgot to create `src/test/setup.js` with `@testing-library/jest-dom` import, causing test failures. Added manually.

## Conclusion

Detailed prompts dramatically reduce review time and produce better quality. Round 1 required significant reviewer effort to point out missing validation, accessibility, and tests. Round 2's output was nearly production-ready — the reviewer only needed to fix minor configuration issues and schema omissions. The key lesson: **specify the exact libraries, validation rules, accessibility requirements, and testing expectations up front.** Every minute spent writing a precise prompt saves 5–10 minutes of review and rework.

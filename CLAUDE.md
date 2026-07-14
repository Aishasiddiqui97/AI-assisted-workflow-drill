# Project Rules

1. All forms must use `react-hook-form` with `zod` validation via `@hookform/resolvers` and `Controller` for controlled inputs — never raw `useState` or uncontrolled refs.

2. Every component must include accessible ARIA attributes (`aria-invalid`, `aria-describedby`, `role="alert"`) and use semantic `<label htmlFor>` associations — no plain `<label>` wrappers.

3. All features require unit tests using `vitest` + `@testing-library/react` with `userEvent`, covering validation errors, successful submission, and accessibility attributes — no feature is complete without passing tests.

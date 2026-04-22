import { defineConfig } from 'oxlint'

export const base = defineConfig({
  categories: {
    correctness: 'warn',
  },
  rules: {
    'eslint/no-unused-vars': 'warn',
  },
})

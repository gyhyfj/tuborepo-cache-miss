import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  //#region frame
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  vite: {
    plugins: [tailwindcss()],
  },
  css: ['@/assets/css/tailwind.css'],
  telemetry: false,

  devServer: {
    port: 7777,
  },
  //#endregion frame
})

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@unocss/nuxt', '@nuxt/eslint', 'nuxt-css-splitter'],
  devtools: { enabled: true },
  compatibilityDate: '2024-11-01',
  cssSplitter: {
    // The default of 1024 bytes would leave every breakpoint of this small app in the entry file
    minSize: 100,
  },
  eslint: {
    config: {
      stylistic: true,
    },
  },
})

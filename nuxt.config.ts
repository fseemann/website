export default defineNuxtConfig({
  srcDir: '.',
  modules: ['@nuxt/content', '@nuxtjs/color-mode', 'nuxt-gtag'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  css: ['~/assets/tailwind.css'],
  content: {
    experimental: { sqliteConnector: 'native' },
    build: {
      markdown: {
        highlight: {
          langs: ['java'],
          theme: { default: 'github-light', dark: 'github-dark' },
        },
      },
    },
  },
  colorMode: {
    classSuffix: '',
    fallback: 'light',
  },
  nitro: {
    prerender: {
      routes: ['/rss.xml'],
    },
  },
})

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => ({
  plugins: [vue()],
  base: './',
  build:
    mode === 'lib'
      ? {
          copyPublicDir: false,
          lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index', cssFileName: 'style' },
          rolldownOptions: { external: [/^vue$/, /^primevue\//, /^@primeuix\//] },
        }
      : { outDir: 'demo-dist' },
}))

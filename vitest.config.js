import { fileURLToPath } from 'node:url'
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config'
import viteConfig from './vite.config'

// ? 18.5 test: { environment: 'jsdom' } изменит окружение для тестов со стандартного Node.js на "jsdom" (либо на "happy-dom", хотя они равнозначны считается, что "happy-dom" чуть быстрее и легче, в то время как "jsdom" более богат функционалом).
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      exclude: [...configDefaults.exclude, 'e2e/**'],
      root: fileURLToPath(new URL('./', import.meta.url)),
    },
  }),
)

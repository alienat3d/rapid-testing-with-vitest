import { fileURLToPath } from 'node:url';
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config';
import viteConfig from './vite.config';

// ? 18.5 test: { environment: 'jsdom' } изменит окружение для тестов со стандартного Node.js на "jsdom" (либо на "happy-dom", хотя они равнозначны считается, что "happy-dom" чуть быстрее и легче, в то время как "jsdom" более богат функционалом).
// 19.0 В прошлом уроке мы поменяли окружение на "jsdom" и это изменение глобально и оказывает влияние на все тестовые файлы в проекте, но на самом деле не все тестовые файлы требуют DOM API. Использование "jsdom" на всех тестовых файлах может в итоге сказаться на производительности. Также иногда нам может потребоваться протестировать что-то в Node.js окружении, например в случае с саморазмонтирующимися/самоуничтожающимися рендерами ("suicide renders") или другими причинами.
// Go to (test\unit\unit.test.ts)

// ? 19.2 Однако, у нас есть и другая опция решить этот вопрос. Vitest позволяет создавать кастомные правила, основанные на названиях файлов или на структуре папок. С помощью опции "environmentMatchGlobs" мы можем дать указание Vitest менять окружение только для тестовых файлов, расположенных в папке "dom", а остальные тестовые файлы останутся с Node.js окружением, как по умолчанию.

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      projects: [
        {
          extends: true, // Inherits plugins, aliases, and root config settings
          test: {
            name: 'dom',
            include: ['test/dom/**'],
            environment: 'jsdom',
          },
        },
        {
          extends: true,
          test: {
            name: 'node',
            include: ['**/*.test.ts'],
            exclude: ['test/dom/**', 'node_modules/**'],
            environment: 'node',
          },
        },
      ],
      // environment: 'jsdom',
      exclude: [...configDefaults.exclude, 'e2e/**'],
      root: fileURLToPath(new URL('./', import.meta.url)),
    },
  }),
);

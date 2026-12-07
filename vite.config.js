import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
// ? 20.3.1 Также, нужно не забыть добавить этот пакет '@vitejs/plugin-vue' в настройки Vite. После этого Vitest сможет воспринимать и использовать файлы с расширением ".vue".
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';


// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // 15.2.1 Здесь нам нужно добавить эти строчки для регистрации нашего нового файла настроек MSW в системе. Теперь настройки MSW применятся для всех тестовых файлов, где мы захотим его использовать, а сам тестовый файл стал более лаконичным.
  test: {
    setupFiles: ['test/msw.setup.ts'],
  },
});

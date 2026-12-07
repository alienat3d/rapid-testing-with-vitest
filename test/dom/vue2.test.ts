import { expect, test } from 'vitest';
import Example from '../../src/components/Example_2.vue';

// 20.2 Давайте проверим сможем ли мы корректно импортировать компонент [src\components\Example_2.vue] в этот тестовый файл. Здесь мы просто используем "expect().toBeDefined()" для этого.
// 20.3.0 Здесь может возникнуть ошибка, если, к примеру, проект был создан с нуля без использования Vue-шаблона (обычно этот шаг можно пропустить, т.к. эти настройки уже есть, но всё же лучше это знать). Итак, если бы мы создавали проект абсолютно с 0, то нам бы сперва понадобилось установить пакет, чтобы Vitest мог воспринимать формат Vue-компонента ("Vue single file component"). Для этого нужны некоторые зависимости: "npm i -D vue @vitejs/plugin-vue".
// Go to (vite.config.js)

test('import Vue SFC', () => {
  expect(Example).toBeDefined();
});
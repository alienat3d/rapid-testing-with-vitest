import { expect, test } from 'vitest';

// 19.1.0 Например в данном простейшем юнит-тесте нам не нужен DOM API. И без него тесты будут более быстрыми и производительными.

test('this is a simple test does not need DOM', () => {
  expect(1 + 1).toBe(2);
});

// 19.1.1 Поэтому, мы можем добавить здесь проверку, что этот файл не запускается в окружении с поддержкой DOM API. Когда мы запустим метод test с подобным телом функции, то увидим, что "document" на самом деле существует как объект, а не возвращает "undefined". Ок, что можно сделать, так это закомментировать "environment: 'jsdom'" в настройках Vitest [vitest.config.js], тогда во всех тестах по умолчанию будет Node.js окружением.
// Go to (test\dom\useTitle.test.ts)
test('make sure DOM is not available', () => {
  expect(typeof document).toBe('undefined');
});

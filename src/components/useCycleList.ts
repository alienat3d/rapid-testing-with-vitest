import { ref } from 'vue';

// 17.2.0 Что можно сделать, так это вынести такую логику в отдельный файл — композабл, ...
// Go to (src\components\Example_1.vue)

// 17.3 Т.к. это "чистая функция", то её легко будет протестировать юнит-тестом.
// Go to (test\vue.test.ts)

export function useCycleList(items: string[]) {
  const current = ref(items[0]);

  function next() {
    const index = items.indexOf(current.value);
    current.value = items[(index + 1) % items.length];
  }

  function prev() {
    const index = items.indexOf(current.value);
    current.value = items[(index - 1 + items.length) % items.length];
  }

  return {
    current,
    next,
    prev,
  };
}

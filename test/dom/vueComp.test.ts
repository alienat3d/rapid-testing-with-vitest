import { expect, test } from 'vitest';
import { mount } from '@vue/test-utils';
import Example from '../../src/components/Example_2.vue';

// 21.1 К счастью, к нашему распоряжению есть набор инструментов для тестирования Vue Test Utils, который очень многое упрощает. (Сперва следует убедиться, что пакет "@vue/test-utils" действительно есть в нашем проекте и по необходимости установить его.) Затем мы импортируем его метод "mount" в наш файл теста сюда.

test('component', () => {
  expect(Example).toBeDefined();

  const wrapper = mount(Example);

  expect(wrapper.text()).toBe('Hello !');
});

test('component with props', () => {
  expect(Example).toBeDefined();

  // 21.2 Конечно, у нас есть возможность также передавать различные опции, такие как пропсы, чтобы проверять как компонент будет работать с разными пропсами. Для этого мы укажем объект с пропсами вторым аргументом внутри метода "mount".
  const wrapper = mount(Example, {
    props: {
      name: 'Vitest',
    },
  });

  expect(wrapper.text()).toBe('Hello Vitest!');
});

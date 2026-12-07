import { expect, test } from 'vitest';
import { useCycleList } from '../src/components/useCycleList';

// 17.4.0 Итак, первый момент — мы переопределяем поведение по умолчанию, согласно которому в качестве текущего значения должен выбираться первый элемент.

test('useCycleList would cycle correctly', () => {
	const items = ['a', 'b', 'c'];
	const {current, prev, next} = useCycleList(items);

	expect(current.value).toBe('a');

	// 17.4.1 Затем мы вызовем метод "next", после вызова которого мы ожидаем получить следующее значение "b".
	next();

	expect(current.value).toBe('b');

	// 17.4.2 Ещё раз вызовем "next", и третье значением должно быть "c".
	next();

	expect(current.value).toBe('c');

	// 17.4.3 После третьего вызова "next" нас должно вернуть к первому значению "a".
	next();

	expect(current.value).toBe('a');

	// 17.4.4 Также проверим другой метод "prev", который должен нас вернуть к предыдущему значению, т.е. к "c".
	prev();

	expect(current.value).toBe('c');
});

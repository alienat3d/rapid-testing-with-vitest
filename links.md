- [Vitest Docs](https://vitest.dev/)
- [antfu.me](https://antfu.me/)
- [Vitest Docs: Adding Vitest to your Project](https://vitest.dev/guide/#adding-vitest-to-your-project)
- [Vue.js Docs: Create a Vue Application](https://vuejs.org/guide/quick-start.html#creating-a-vue-application)
- [Vitest Docs: Snapshots](https://vitest.dev/guide/snapshot.html)
- [Vitest Docs: Updating Snapshots](https://vitest.dev/guide/snapshot.html#updating-snapshots)
- [Vitest Docs: vi.spyOn](https://vitest.dev/api/vi.html#vi-spyon)
- [Vitest Docs: Mocking](https://vitest.dev/guide/mocking.html)
- [JSONplaceholder Fake API service](https://jsonplaceholder.typicode.com/)
- [Mock Service Worker](https://mswjs.io/)
- [Set up Mock Service Worker](https://vitest.dev/guide/mocking/requests)

---

**_ Заметки _**

`npm init vue@3` - создание нового Vue3 проекта
`npm run test:unit` - начала тестирования с Vitest

/ Создание проекта с поддержкой Vitest на другом фреймворке, отличном от Vue3 /

`npm init -y` - создание минимального package.json
`npm i vitest -D` - установка Vitest

После чего в package.json добавим следующие строки:

<script>
	"scripts": {
		"test": "vitest"
	}
</script>

---

В Vitest есть общепринятые правила, что файлы для тестов должны заканчиваться на ".test.js", либо на ".spec.js". Такие файлы будут распознаны Vitest как файлы тестов и могут быть им запущены.

---

Чтобы запустить тестирование конкретным файлом можно задать команду в консоли проекта: `npm test -- %название_файла%`

---

"Spying" — слежение за функцией без изменения её поведения.

"Mocking" — изменение реализации использования функции для теста.
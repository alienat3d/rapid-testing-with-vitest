import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { getPostBody } from '../src/network';
import { setupServer } from 'msw/node';
// import { rest } from 'msw';
// todo 14.10.0 Но, вообще-то, синтаксис MSW начиная с версии general 2 был несколько изменён, поэтому давайте рассмотрим и обновлённый синтаксис. Во-первых, теперь мы импортируем другие сущности: ↓
import { http, HttpResponse } from 'msw';

// 14.4 Однако, известно, что "fetch" довольно сложный API. В реальном использовании нам может понадобиться куда больше данных, таких как "request headers", "cookies" и т.п.
// ? 14.5 Помимо всего этого есть много других путей отправить запрос на Node.js. Если мы используем другие библиотеки для отправки запросов имитация "fetch" не всегда может помочь протестировать их. Так может есть способ имитировать их все сразу? К счастью, у нас есть специальный сервис "MSW" ("Mock Service Worker", см. links.md). В описании к нему: «Mock by intercepting requests on the network level. Seamlessly reuse the same mock definition for testing, development, and debugging.» Что в переводе: «Создавайте имитации, перехватывая запросы на сетевом уровне. Используйте одни и те же описания имитаций — без лишних усилий — при тестировании, разработке и отладке.» И это то, что нам нужно, он даёт возможность работать с запросами любых библиотек. Чтобы правильно его настроить для своих тестов обратимся к документации на сайте Vitest (см. links.md).
// 14.6 Для начала нужно установить пакет "msw". А дальше мы перепишем [test\network.test.ts] файл под работу с MSW здесь.

// 14.8 Теперь займёмся обработчиком. Отличная особенность MSW, что он позволяет нам имитировать разные сетевые запросы с разными обработчиками. Давайте сымитируем здесь RestfulAPI и для этого импортируем "rest" из пакета "msw". Тот, кто уже писал BackendAPI на Node.js с помощью Express.js или Core, тот найдёт такой синтаксис вполне привычным. У нас здесь объекты запроса и ответа ("req" & "res"). А ещё мы можем передавать параметры для символов подстановки "wildcard" для сопоставления маршрутов. А чтобы вернуть сымитированные данные серверного API мы можем прописать ctx.json и передать туда объект.
const server = setupServer(
  // rest.get('https://jsonplaceholder.typicode.com/posts/1', (req, res, ctx) => {
  // 14.9 Также "setupServer" принимает произвольное количество обработчиков, передаваемых в качестве аргумента. Так что можно иметь больше разных обработчиков для различных путей. ↑
  /* rest.get('https://jsonplaceholder.typicode.com/posts/:id', (req, res, ctx) => {
		const id = req.params.id;
    return res(ctx.status(200), ctx.json({ body: 'Mocked request body for ' + id + '.' }));
		} */
  // todo 14.10.1 Соответственно и здесь запись изменится:
  http.get('https://jsonplaceholder.typicode.com/posts/:id', ({ params }) => {
    const { id } = params;

    return HttpResponse.json(
      { body: 'Mocked request body for post #' + id + '.' },
      { status: 200 },
    );
  }),
);

// 14.7 Добавлением Vitest-хуков "beforeAll" и "afterAll" позволит MSW начать перехватывать запросы.
beforeAll(() => server.listen());
afterAll(() => server.close());

test('should fetch', async () => {
  const result = await getPostBody(1);

  expect(result).toMatchInlineSnapshot(`"Mocked request body for post #1."`);
});

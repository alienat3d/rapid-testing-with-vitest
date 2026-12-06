import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { afterAll, beforeAll } from 'vitest';

// ? 15.0 В зависимости от того, насколько сложен наш проект, настройка MSW может быть довольно объёмной. В прошлом уроке мы описывали настройку прямиком в тестовом файле (см. [test\network2.test.ts]). Иногда большие объёмы настройки бывает сложно читать и в этом подходе также недостаточно гибкости, т.к. мы т.о. настраиваем MSW только для одного тестового файла. А что, если мы хотим настроить MSW для использования во многих тестовых файлах? Давайте сделаем эти настройки более универсальными с помощью фичи, которую предоставляет нам Vitest, т.н. "файл настроек" ("setup file").
// 15.1 Итак, для этого мы и создали этот отдельный файл, куда и перенесём все настройки MSW с предыдущего урока.
// 15.2.0 Затем нужно внести некоторые изменения в глобальные настройки Vitest. Как вы наверное уже знаете, мы можем настраивать Vite с помощью файла "vite.config.ts".
// Go to (vite.config.js)

const server = setupServer(
  http.get('https://jsonplaceholder.typicode.com/posts/:id', ({ params }) => {
    const { id } = params;

    return HttpResponse.json(
      { body: 'Mocked request body for post #' + id + '.' },
      { status: 200 },
    );
  }),
);

beforeAll(() => server.listen());
afterAll(() => server.close());

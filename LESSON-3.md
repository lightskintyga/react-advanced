# LESSON-3 — RTK Query: загрузка и локальное удаление задач

Ветка: `lesson-3`

## Запуск

```bash
npm ci
npm run dev
npm run build
npm run lint
```

## Чек-лист

### 1. Создание API-модуля через RTK Query — 3 балла

- [x] API корректно описан и экспортирует хук `useGetTasksQuery` — 1 балл
- [x] загрузка задач с `https://jsonplaceholder.typicode.com/todos` происходит без ошибок — 1 балл
- [x] используется `transformResponse` для получения массива задач — 1 балл

### 2. Отображение задач в интерфейсе — 3 балла

- [x] реализован хук `useTasks`, в котором данные загружаются через `useGetTasksQuery` — 1 балл
- [x] задачи отображаются в интерфейсе через `TaskList` и `TaskCard` — 1 балл
- [x] код структурирован и соответствует FSD — 1 балл

### 3. Локальное удаление задачи — 3 балла

- [x] использован `useEffect` для загрузки данных в `useState` — 1 балл
- [x] реализована функция `removeTask(id: number)` без запросов на сервер — 1 балл
- [x] после удаления задача исчезает из UI — 1 балл

### 4. Общий `baseApi` + `injectEndpoints` — 3 балла

- [x] `baseApi` создан и экспортирован из `shared/api/baseApi.ts`, `tagTypes` включает `Tasks` — 1 балл
- [x] `tasksApi` использует `injectEndpoints` от `baseApi`; `getTasks` возвращает `Task[]` — 1 балл
- [x] в store один раз подключены `baseApi.reducer` и `baseApi.middleware` — 1 балл

## Сделано

- Создан общий `baseApi` (`reducerPath: 'api'`, `baseUrl`, `tagTypes: ['Tasks']`) в `src/shared/api/baseApi.ts`.
- `tasksApi` в `src/entities/task/api/tasksApi.ts` расширяет `baseApi` через `injectEndpoints`, эндпоинт `getTasks` получает `todos` и нормализует ответ через `transformResponse`.
- В `src/app/store.ts` подключены `baseApi.reducer` и `baseApi.middleware`, `Provider` добавлен в `src/main.tsx`.
- `useTasks` загружает задачи через `useGetTasksQuery`, один раз копирует их в локальное состояние через `useEffect` (защита от повторного копирования через `useRef`), поддерживает фильтрацию и локальное удаление `removeTask(id: number)`.
- `TaskList` отображает загруженные задачи через `TaskCard` и показывает состояния загрузки/ошибки.

## Не сделано / вопросы

- Нет.

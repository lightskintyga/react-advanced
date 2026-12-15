# LESSON-1 — Feature-Sliced Design: проект и задачи

Ветка: `lesson-1`

## Запуск

```bash
npm ci
npm run dev
npm run build
npm run lint
```

## Чек-лист

### 1. Проект по FSD — 3 балла

- [x] проект запускается без ошибок
- [x] структура `src/` соответствует FSD: `app`, `pages`, `widgets`, `features`, `entities`, `shared`
- [x] настроены ESLint и Prettier, работают абсолютные импорты через tsconfig paths

### 2. Сущность Task — 3 балла

- [x] тип `Task` и структура `entities/task/{model,ui}`
- [x] презентационный `TaskCard` принимает данные через props
- [x] стили лежат рядом в `TaskCard.module.css`

### 3. Компонент «Список задач» — 3 балла

- [x] хук `useTasks` фильтрует задачи и удаляет их по ID
- [x] `TaskList` показывает отфильтрованный список и обновляется сразу
- [x] используется `useState` и передача данных через props

### 4. Страница задач — 2 балла

- [x] `pages/tasks/ui/TaskPage.tsx` выводит список задач
- [x] `widgets/task` — визуальная обёртка над `TaskList`

### Бонус — 1 балл

- [x] `FilterButton` вынесен в `shared/ui` и используется в `TaskList`

## Сделано

- Проект Vite + React + TypeScript, слои FSD, алиасы `app/*`, `pages/*`, `widgets/*`, `features/*`, `entities/*`, `shared/*`.
- ESLint запрещает импорты «вверх» между слоями, Prettier отвечает за форматирование.
- Сущность `Task`, компонент `TaskCard`, фича `TaskList` с фильтрами и удалением, виджет `TaskWidget`, страница `TaskPage`.
- Стартовые задачи лежат в `widgets/task/model/initialTasks.ts`.

## Не сделано / вопросы

- Нет.

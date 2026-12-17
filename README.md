# React + TypeScript + Vite

## Профилирование React DevTools Profiler

### Скриншот профиля

![React DevTools Profiler: коммит удаления задачи](./docs/profiler.png)

**Комментарии к скриншоту.** Запись содержит 4 коммита (переключение фильтров
«Выполненные» → «В работе» → «Все» и удаление задачи). На скриншоте выбран коммит
1/4 — переключение фильтра. Во флеймграфе видна цепочка `App → TaskPage →
TaskWidget → TaskList → FilterButton / TaskCard (Memo)`: `TaskList` занял 1.7 ms
из 2.7 ms рендера, а в блоке **Commit information** указано `What caused this
update? TaskList`. Это ожидаемый рендер родителя: он владеет состоянием `useTasks`.
`FilterButton` образовал зелёные блоки (перерисовываются все три кнопки, так как
они не мемоизированы), а `TaskCard (Memo)` — узкие серые блоки: карточки с
неизменными props пропускаются благодаря `React.memo`. В остальных коммитах
записи `App`, `TaskPage` и `TaskWidget` остаются серыми — при интеракциях они не
перерисовываются.

### Как воспроизвести замер

1. Запустить приложение: `npm run dev`.
2. Открыть React DevTools → вкладка **Profiler** → **Record**.
3. Переключить фильтры «Все» → «Выполненные» → «В работе».
4. Удалить одну задачу, остановить запись.
5. Включить **Highlight updates when components render** и сравнить результаты до/после
   оптимизаций.

### Наблюдения

1. **`TaskList`** — перерисовывается при каждом переключении фильтра и удалении задачи.
   Это ожидаемо: именно в нём находится локальное состояние из `useTasks` (`tasks`,
   `filter`), поэтому изменение состояния обязано обновить список. В Profiler
   `TaskList` — корневой узел каждого коммита после `TaskWidget`/`TaskPage`/`App`,
   которые в интеракциях не участвуют и остаются серыми (не перерисовываются).
2. **`TaskCard`** — после обёртки в `React.memo` и стабилизации `removeTask` через
   `useCallback` карточки, чьи `task` и `onRemove` не изменились, в Profiler не
   подсвечиваются. При смене фильтра перерисовываются только карточки, попавшие в
   новую выборку (и только у них меняется состав списка), при удалении — остальные
   карточки пропускают рендер, а удалённая размонтируется.
3. **`FilterButton`** — три кнопки фильтра сейчас не мемоизированы, а в `TaskList`
   для них создаются новые inline-обработчики `onClick={() => setFilter(value)}`.
   Из-за этого при каждом рендере `TaskList` все три `FilterButton` перерисовываются,
   даже если изменился только признак `active`. Это оставшаяся точка оптимизации:
   можно обернуть `FilterButton` в `React.memo` и передавать стабильный обработчик
   (например, `useCallback` с `setFilter(value)` внутри или отдельный `onSelect`).

### Что улучшено

- `TaskCard` обёрнут в `React.memo` — пропуск рендера при неизменных `task` и `onRemove`.
- `removeTask` мемоизирован через `useCallback` и передаётся в `TaskCard` как prop,
  без создания нового замыкания в `TaskList` на каждом рендере.
- Отфильтрованный список в `useTasks` мемоизирован через `useMemo` с зависимостями
  `[tasks, filter]`, поэтому выборка не пересчитывается при несвязанных обновлениях.

### Что осталось оптимизировать

- `FilterButton`: мемоизация компонента и стабильные обработчики выбора фильтра.
- При необходимости — вынести фильтры в отдельный мемоизированный компонент, чтобы
  переключение фильтра не рендерило заново разметку всего списка.

---

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useGetTasksQuery } from 'entities/task';
import type { Task } from 'entities/task';

export type Filter = 'all' | 'completed' | 'incomplete';

export const useTasks = () => {
  const { data, isLoading, isError } = useGetTasksQuery();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const isCopied = useRef(false);

  useEffect(() => {
    if (!data || isCopied.current) return;
    isCopied.current = true;
    setTasks(data);
  }, [data]);

  const filteredTasks = useMemo(() => {
    if (filter === 'all') return tasks;
    const isCompleted = filter === 'completed';
    return tasks.filter((task) => task.completed === isCompleted);
  }, [tasks, filter]);

  const removeTask = useCallback(
    (id: number) => setTasks((prev) => prev.filter((task) => task.id !== id)),
    []
  );

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    removeTask,
    isLoading,
    isError,
  };
};

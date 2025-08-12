import { useReducer, useEffect } from 'react';
import { todosReducer } from '../redusers/todosReducer';

const LOCAL_STORAGE_KEY = 'todos';

export const useTodos = () => {
  const [todos, dispatch] = useReducer(todosReducer, [], () => {
    const localData = localStorage.getItem(LOCAL_STORAGE_KEY);
    return localData ? JSON.parse(localData) : [];
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  return [todos, dispatch];
};

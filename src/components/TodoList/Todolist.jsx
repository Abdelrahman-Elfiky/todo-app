import React, { useContext } from 'react';
import { TodosContext } from '../../context/TodoContext';
import TodoItem from '../TodoItem/TodoItem';
import styles from './TodoList.module.css';

const TodoList = () => {
  const { todos } = useContext(TodosContext);

  if (todos.length === 0) {
    return <p className={styles.empty}>No tasks yet!</p>;
  }

  return (
    <ul className={styles.list}>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};

export default TodoList;

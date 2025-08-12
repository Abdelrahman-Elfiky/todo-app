import React, { useContext } from 'react';
import { TodosContext } from '../../context/TodoContext';
import styles from './TodoItem.module.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons'; 

const TodoItem = ({ todo }) => {
  const { dispatch } = useContext(TodosContext);

  const toggleTodo = () => {
    dispatch({ type: 'TOGGLE_TODO', payload: todo.id });
  };

  const removeTodo = () => {
    dispatch({ type: 'REMOVE_TODO', payload: todo.id });
  };

  return (
    <li className={styles.item}>
      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={toggleTodo}
          className={styles.checkbox}
        />
        <span className={todo.completed ? styles.completedText : styles.text}>
          {todo.text}
        </span>
      </label>
      <button
        onClick={removeTodo}
        className={styles.removeBtn}
        aria-label="Remove todo"
        title="remove mission"
      >
        <FontAwesomeIcon icon={faXmark} />
      </button>
    </li>
  );
};

export default TodoItem;

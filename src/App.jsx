import React from 'react';
import { TodosContext } from '../src/context/TodoContext';
import { useTodos } from './hooks/useTodos';
import TodoForm from './components/TodoForm/TodoForm';
import TodoList from './components/TodoList/Todolist';
import styles from './App.module.css';

function App() {
  const [todos, dispatch] = useTodos();

  return (
    <TodosContext.Provider value={{ todos, dispatch }}>
      <div className={styles.app}>
        <h1>My To-Do List</h1>
        <TodoForm />
        <TodoList />
      </div>
    </TodosContext.Provider>
  );
}

export default App;

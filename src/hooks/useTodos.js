import { useState, useEffect, useCallback } from 'react';

const useTodos = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    try {
      const storedTodos = localStorage.getItem('todos');
      if (storedTodos) {
        setTodos(JSON.parse(storedTodos));
      }
    } catch (error) {
      console.error("Error parsing todos from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch (error) {
      console.error("Error saving todos to localStorage", error);
    }
  }, [todos]);

  const addTodo = useCallback((todo) => {
    const newTodo = { id: crypto.randomUUID(), completed: false, ...todo };
    setTodos(prevTodos => [...prevTodos, newTodo]);
  }, []);

  const removeTodo = useCallback((id) => {
    setTodos(prevTodos => prevTodos.filter((todo) => todo.id !== id));
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos(prevTodos =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const updateTodo = useCallback((id, newText) => {
    setTodos(prevTodos =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  }, []);

  return { todos, addTodo, removeTodo, toggleTodo, updateTodo };
};

export default useTodos;

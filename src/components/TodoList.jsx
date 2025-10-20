import React, { useState } from 'react';
import useTodos from '../hooks/useTodos';
import TodoItem from './TodoItem.jsx';

const TodoList = () => {
  const { todos, addTodo, removeTodo, toggleTodo } = useTodos();
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      addTodo(newTodo);
      setNewTodo('');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">To-Do List</h1>
      <form onSubmit={handleSubmit} className="flex mb-4">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="flex-grow p-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="새로운 할 일을 추가하세요"
        />
        <button
          type="submit"
          className="px-4 py-2 text-white bg-blue-500 rounded-r-lg hover:bg-blue-600"
        >
          추가
        </button>
      </form>
      <ul>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleTodo={toggleTodo}
            removeTodo={removeTodo}
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;

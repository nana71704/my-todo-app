import React from 'react';

const TodoItem = ({ todo, toggleTodo, removeTodo }) => {
  return (
    <li
      className={`flex items-center justify-between p-4 mb-2 rounded-lg ${
        todo.completed ? 'bg-gray-200 text-gray-500' : 'bg-white'
      }`}
    >
      <span
        className={`cursor-pointer ${todo.completed ? 'line-through' : ''}`}
        onClick={() => toggleTodo(todo.id)}
      >
        {todo.text}
      </span>
      <button
        onClick={() => removeTodo(todo.id)}
        className="px-3 py-1 text-white bg-red-500 rounded-lg hover:bg-red-600"
      >
        삭제
      </button>
    </li>
  );
};

export default TodoItem;

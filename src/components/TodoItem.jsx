import React from 'react';

const priorityClasses = {
  High: 'bg-red-500',
  Medium: 'bg-yellow-500',
  Low: 'bg-green-500',
};

const TodoItem = ({ todo, toggleTodo, removeTodo }) => {
  return (
    <li
      className={`flex flex-col p-4 mb-2 rounded-lg shadow-sm transition-colors ${
        todo.completed ? 'bg-gray-200 text-gray-500' : 'bg-white'
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`cursor-pointer text-lg ${todo.completed ? 'line-through' : ''}`}
          onClick={() => toggleTodo(todo.id)}
        >
          {todo.text}
        </span>
        <div className="flex items-center space-x-2">
          {todo.priority && <div className={`w-4 h-4 rounded-full ${priorityClasses[todo.priority]}`}></div>}
          <button
            onClick={() => removeTodo(todo.id)}
            className="px-3 py-1 text-white bg-red-500 rounded-lg hover:bg-red-600"
          >
            삭제
          </button>
        </div>
      </div>
      {(todo.dueDate || todo.category) && (
        <div className="mt-2 text-sm text-gray-600 flex items-center space-x-4">
          {todo.dueDate && <span>Due: {todo.dueDate}</span>}
          {todo.category && <span className="font-semibold">{todo.category}</span>}
        </div>
      )}
    </li>
  );
};

export default TodoItem;

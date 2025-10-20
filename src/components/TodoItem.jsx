import React, { useState, useRef, useEffect } from 'react';

const priorityClasses = {
  High: 'bg-red-500',
  Medium: 'bg-yellow-500',
  Low: 'bg-green-500',
};

const TodoItem = ({ todo, toggleTodo, removeTodo, updateTodo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleUpdate = () => {
    if (editText.trim() === '') {
      removeTodo(todo.id);
    } else {
      updateTodo(todo.id, editText);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleUpdate();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <li
      className={`flex flex-col p-4 mb-2 rounded-lg shadow-sm transition-colors ${
        todo.completed ? 'bg-gray-200 text-gray-500' : 'bg-white'
      }`}
    >
      <div className="flex items-center justify-between">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleUpdate}
            onKeyDown={handleKeyDown}
            className="w-full text-lg px-2 py-1 border rounded"
          />
        ) : (
          <span
            className={`cursor-pointer text-lg ${todo.completed ? 'line-through' : ''}`}
            onDoubleClick={handleDoubleClick}
            onClick={() => toggleTodo(todo.id)}
          >
            {todo.text}
          </span>
        )}
        <div className="flex items-center space-x-2 ml-4">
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

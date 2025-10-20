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
      setEditText(todo.text);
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
      className={`flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 mb-2 rounded-lg shadow-sm transition-colors ${
        todo.completed ? 'bg-gray-200 text-gray-500' : 'bg-white'
      }`}
    >
      <div className="flex items-center flex-grow mb-2 sm:mb-0">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="mr-4"
        />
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
          <div className="flex flex-col flex-grow">
            <span
              className={`cursor-pointer text-lg ${todo.completed ? 'line-through' : ''}`}
              onDoubleClick={handleDoubleClick}
            >
              {todo.text}
            </span>
            {(todo.dueDate || todo.category) && (
              <div className="mt-1 text-sm text-gray-600 flex items-center space-x-4">
                {todo.dueDate && <span>Due: {todo.dueDate}</span>}
                {todo.category && <span className="font-semibold">{todo.category}</span>}
              </div>
            )}
          </div>
        )}
      </div>
      <div className="flex items-center space-x-3 flex-shrink-0 ml-0 sm:ml-4 mt-2 sm:mt-0">
        {todo.priority && <div className={`w-4 h-4 rounded-full ${priorityClasses[todo.priority]}`}></div>}
        <button
          onClick={() => removeTodo(todo.id)}
          className="px-3 py-1 text-white bg-red-500 rounded-lg hover:bg-red-600"
        >
          삭제
        </button>
      </div>
    </li>
  );
};

export default React.memo(TodoItem);
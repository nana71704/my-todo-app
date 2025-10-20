import React from 'react';
import TodoItem from './TodoItem.jsx';

const TodoList = ({ todos, removeTodo, toggleTodo, updateTodo }) => {
  return (
    <div className="max-w-2xl mx-auto">
      <ul className="bg-white rounded-lg shadow-md p-4">
        {todos.length > 0 ? (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleTodo={toggleTodo}
              removeTodo={removeTodo}
              updateTodo={updateTodo}
            />
          ))
        ) : (
          <p className="text-center text-gray-500">No todos yet. Add one above!</p>
        )}
      </ul>
    </div>
  );
};

export default TodoList;

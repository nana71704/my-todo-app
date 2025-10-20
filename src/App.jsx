import React from 'react';
import TodoList from './components/TodoList.jsx';
import TodoForm from './components/TodoForm.jsx';
import useTodos from './hooks/useTodos.js';

function App() {
  const { todos, addTodo, removeTodo, toggleTodo, updateTodo } = useTodos();

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <div className="container mx-auto p-4 sm:p-6 md:p-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-center text-gray-800 mb-8">My Todo App</h1>
        <div className="max-w-2xl mx-auto">
          <TodoForm addTodo={addTodo} />
          <TodoList todos={todos} removeTodo={removeTodo} toggleTodo={toggleTodo} updateTodo={updateTodo} />
        </div>
      </div>
    </div>
  );
}

export default App;

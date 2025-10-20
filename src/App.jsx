import React from 'react';
import TodoList from './components/TodoList.jsx';
import TodoForm from './components/TodoForm.jsx';
import useTodos from './hooks/useTodos.js';

function App() {
  const { todos, addTodo, removeTodo, toggleTodo, updateTodo } = useTodos();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold text-center mb-8">My Todo App</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} removeTodo={removeTodo} toggleTodo={toggleTodo} updateTodo={updateTodo} />
    </div>
  );
}

export default App;

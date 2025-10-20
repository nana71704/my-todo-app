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

// 우선순위에 따라 Tailwind CSS 클래스를 반환하는 함수
const getPriorityStyles = (priority) => {
  switch (priority) {
    case 'High':
      return 'bg-red-600 text-white font-bold'; // 빨간색: 가장 중요
    case 'Medium':
      return 'bg-yellow-400 text-black'; // 노란색: 보통 중요
    case 'Low':
      return 'bg-green-500 text-white'; // 녹색: 중요도 낮음
    default:
      return 'bg-gray-400 text-white'; // 기본값 (설정 안 됐을 경우)
  }
};

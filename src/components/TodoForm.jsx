import { useState } from 'react';

const TodoForm = ({ addTodo }) => {
  // 'text' 상태는 할 일의 내용을 저장합니다.
  const [text, setText] = useState('');
  // 'dueDate' 상태는 할 일의 마감일을 저장합니다.
  const [dueDate, setDueDate] = useState('');
  // 'category' 상태는 할 일의 카테고리를 저장합니다.
  const [category, setCategory] = useState('');
  // 'priority' 상태는 할 일의 우선순위를 저장하며, 기본값은 'Medium'입니다.
  const [priority, setPriority] = useState('Medium');

  // 폼 제출 시 실행되는 함수입니다.
  const handleSubmit = (e) => {
    // 기본 폼 제출 동작(페이지 새로고침)을 막습니다.
    e.preventDefault();
    // 할 일 내용이 비어있거나 공백만 있으면 함수를 종료합니다.
    if (!text.trim()) return;
    // 새로운 할 일 객체를 생성하여 'addTodo' 함수로 전달합니다.
    addTodo({ text, dueDate, category, priority });
    // 폼 제출 후 입력 필드들을 초기화합니다.
    setText('');
    setDueDate('');
    setCategory('');
    setPriority('Medium');
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-gray-100 rounded-lg shadow-md mb-6">
      <h2 className="text-xl font-bold mb-4">Add New Todo</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 할 일 내용을 입력하는 필드입니다. */}
        <input
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 col-span-2"
        />
        {/* 마감일을 선택하는 필드입니다. */}
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {/* 카테고리를 입력하는 필드입니다. */}
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {/* 우선순위를 선택하는 드롭다운 메뉴입니다. */}
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>
      <div className="md:col-span-2 flex justify-end">
        {/* 폼을 제출하는 버튼입니다. */}
        <button type="submit" className="mt-4 w-full md:w-auto bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors">
          Add Todo
        </button>
      </div>
    </form>
  );
};

export default TodoForm;
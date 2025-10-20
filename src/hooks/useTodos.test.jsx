
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import useTodos from './useTodos';

describe('useTodos hook', () => {
  // localStorage를 테스트 전에 초기화합니다.
  beforeEach(() => {
    localStorage.clear();
  });

  it('should initialize with an empty array of todos', () => {
    const { result } = renderHook(() => useTodos());
    expect(result.current.todos).toEqual([]);
  });

  it('should add a new todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo({ text: 'Test Todo' });
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].text).toBe('Test Todo');
    expect(result.current.todos[0].completed).toBe(false);
  });

  it('should remove a todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo({ text: 'Test Todo' });
    });

    const todoId = result.current.todos[0].id;

    act(() => {
      result.current.removeTodo(todoId);
    });

    expect(result.current.todos).toHaveLength(0);
  });

  it('should toggle a todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo({ text: 'Test Todo' });
    });

    const todoId = result.current.todos[0].id;

    act(() => {
      result.current.toggleTodo(todoId);
    });

    expect(result.current.todos[0].completed).toBe(true);

    act(() => {
      result.current.toggleTodo(todoId);
    });

    expect(result.current.todos[0].completed).toBe(false);
  });
});

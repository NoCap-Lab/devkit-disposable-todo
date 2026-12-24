import test from 'node:test';
import assert from 'node:assert/strict';
import { completeTodo, createTodo, listOpenTodos } from '../src/todo.js';

test('creates a normalized open todo', () => {
  assert.deepEqual(createTodo('  Ship DevKit  '), {
    title: 'Ship DevKit',
    completed: false,
  });
});

test('rejects an empty todo title', () => {
  assert.throws(() => createTodo('  '), /Todo title is required/);
});

test('completes a todo and filters open todos', () => {
  const first = createTodo('Write docs');
  const second = createTodo('Run checks');
  assert.deepEqual(listOpenTodos([completeTodo(first), second]), [second]);
});

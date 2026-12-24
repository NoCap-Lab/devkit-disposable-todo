export function createTodo(title) {
  const normalized = String(title ?? '').trim();
  if (!normalized) throw new Error('Todo title is required');
  return { title: normalized, completed: false };
}

export function completeTodo(todo) {
  return { ...todo, completed: true };
}

export function listOpenTodos(todos) {
  return todos.filter((todo) => !todo.completed);
}

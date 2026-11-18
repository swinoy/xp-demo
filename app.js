// The page's logic, kept as pure functions: each one takes the list (or, for
// the theme, the current theme) and returns a new value without changing what
// it was given, so the tests in app.test.mjs can check them without a browser.
//
// A to-do looks like { id: 1, text: 'Buy milk', done: false }.

'use strict';

// Adds a to-do to the end of the list. Blank text is ignored.
function addTodo(todos, text) {
  const trimmed = text.trim();
  if (trimmed === '') return todos;
  const id = todos.reduce((highest, todo) => Math.max(highest, todo.id), 0) + 1;
  return [...todos, { id, text: trimmed, done: false }];
}

// Flips one to-do between done and not done.
function toggleTodo(todos, id) {
  const updated = [...todos];
  const todo = updated[id];
  if (todo) updated[id] = { ...todo, done: !todo.done };
  return updated;
}

// Removes one to-do.
function removeTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id);
}

// The to-dos the list shows for a filter: 'all', 'active' or 'done'.
function visibleTodos(todos, filter) {
  if (filter === 'active') return todos.filter((todo) => !todo.done);
  if (filter === 'done') return todos.filter((todo) => todo.done);
  return todos;
}

// How many to-dos each filter button shows.
function filterCounts(todos) {
  return {
    all: todos.length,
    active: todos.filter((todo) => !todo.done).length,
    done: todos.filter((todo) => todo.done).length,
  };
}

// The line under the list, such as "2 items left".
function itemsLeft(todos) {
  const count = filterCounts(todos).active;
  return count === 1 ? '1 item left' : `${count} items left`;
}

// The theme the page switches to from the given one: 'light' or 'dark'.
function nextTheme(theme) {
  return theme === 'dark' ? 'light' : 'dark';
}

// The theme to open the page in, from whatever was saved last. Only 'dark' is
// restored; a missing or unrecognised value gives 'light'.
function parseTheme(saved) {
  return saved === 'dark' ? 'dark' : 'light';
}

// index.html loads this file as a plain script, so the functions above become
// globals there and the page works when opened straight from disk. Node loads
// it as a CommonJS module, which is how the tests reach them.
if (typeof module !== 'undefined') {
  module.exports = {
    addTodo,
    toggleTodo,
    removeTodo,
    visibleTodos,
    filterCounts,
    itemsLeft,
    nextTheme,
    parseTheme,
  };
}

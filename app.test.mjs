import { test } from 'node:test';
import assert from 'node:assert/strict';
import app from './app.js';

const {
  addTodo,
  removeTodo,
  visibleTodos,
  filterCounts,
  itemsLeft,
  nextTheme,
  parseTheme,
} = app;

// Three to-dos, the second one done.
const sample = [
  { id: 1, text: 'Buy milk', done: false },
  { id: 2, text: 'Water the plants', done: true },
  { id: 3, text: 'Book the dentist', done: false },
];

const idsOf = (todos) => todos.map((todo) => todo.id);

test('addTodo adds a to-do at the end, not done yet', () => {
  assert.deepEqual(addTodo([], 'Buy milk'), [
    { id: 1, text: 'Buy milk', done: false },
  ]);
});

test('addTodo trims the text and ignores blank input', () => {
  assert.equal(addTodo([], '  Buy milk  ')[0].text, 'Buy milk');
  assert.deepEqual(addTodo([], '   '), []);
});

test('addTodo gives each new to-do an id no other to-do has', () => {
  let todos = addTodo([], 'Buy milk');
  todos = addTodo(todos, 'Water the plants');
  todos = removeTodo(todos, 1);
  todos = addTodo(todos, 'Book the dentist');
  assert.equal(new Set(idsOf(todos)).size, todos.length);
});

test('addTodo leaves the list it was given unchanged', () => {
  const before = structuredClone(sample);
  addTodo(sample, 'Something new');
  assert.deepEqual(sample, before);
});

test('removeTodo removes only the to-do with that id', () => {
  assert.deepEqual(idsOf(removeTodo(sample, 2)), [1, 3]);
});

test('visibleTodos shows all to-dos, only the open ones, or only the done ones', () => {
  assert.deepEqual(idsOf(visibleTodos(sample, 'all')), [1, 2, 3]);
  assert.deepEqual(idsOf(visibleTodos(sample, 'active')), [1, 3]);
  assert.deepEqual(idsOf(visibleTodos(sample, 'done')), [2]);
});

test('filterCounts counts the to-dos behind each filter button', () => {
  assert.deepEqual(filterCounts(sample), { all: 3, active: 2, done: 1 });
});

test('itemsLeft counts the to-dos not done yet', () => {
  assert.equal(itemsLeft(sample), '2 items left');
  assert.equal(itemsLeft(sample.slice(0, 1)), '1 item left');
  assert.equal(itemsLeft([]), '0 items left');
});

test('nextTheme switches light to dark and dark back to light', () => {
  assert.equal(nextTheme('light'), 'dark');
  assert.equal(nextTheme('dark'), 'light');
});

test('parseTheme restores a saved dark choice and falls back to light for anything else', () => {
  assert.equal(parseTheme('dark'), 'dark');
  assert.equal(parseTheme('light'), 'light');
  assert.equal(parseTheme(null), 'light');
  assert.equal(parseTheme('purple'), 'light');
});

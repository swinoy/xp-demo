---
title: A long list has no way to clear every ticked to-do at once
labels: enhancement, good first issue
---
> ℹ️ **AI-written issue.** A practice issue from xp's tutorial, read from the code; there is nothing to
> reproduce, since this is a missing feature rather than a fault.

**Someone whose list has grown long has to delete each ticked to-do by hand, one click at a time, to clear
away what they have already done.**

## What's happening

Each to-do has its own delete button, and nothing removes more than one at a time. After a busy day with a
dozen ticked to-dos, tidying the list takes a dozen clicks, so ticked to-dos pile up under the open ones.

## The mechanism

`app.js` has `removeTodo(todos, id)` (`app.js:26-28`), which removes one to-do by its id, and no function
that removes the ticked ones together. The page's script only ever calls `removeTodo` (`index.html:170`) for
the one row whose button was clicked.

## Measured

```
$ grep -n "function " app.js
10:function addTodo(todos, text) {
18:function toggleTodo(todos, id) {
26:function removeTodo(todos, id) {
31:function visibleTodos(todos, filter) {
38:function filterCounts(todos) {
47:function itemsLeft(todos) {
```

Method: every function `app.js` defines. None works on more than one to-do by its done state, apart from
the filters, which only read the list.

## Why it matters

The longer someone uses the list, the more of it is things they have finished, and the harder it is to see
what is still open.

## Acceptance criteria

- [ ] A new function in `app.js`, `clearDone(todos)`, returns the list without its ticked to-dos, and the
      unticked ones keep their order and their ids.
- [ ] It returns a new list and leaves the one it was given unchanged, as the other functions do.
- [ ] Tests in `app.test.mjs` cover a list with some ticked, none ticked and all ticked, and `node --test`
      passes.

Out of scope: a button on the page for it, which can follow once the function exists.

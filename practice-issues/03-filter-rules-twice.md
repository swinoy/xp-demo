---
title: The rules behind the All, Active and Done filters are written out twice in app.js
labels: enhancement
---
> ℹ️ **AI-written issue.** A practice issue from xp's tutorial, read from the code; there is nothing to
> reproduce, since the two copies agree today.

**Nothing is broken for anyone using the page today. The rules for which to-dos each filter shows are written
out twice, so changing one copy and not the other would leave the list and its counts disagreeing.**

## What's happening

The list under the filter buttons and the numbers on those buttons each work out for themselves which
to-dos are active and which are done. Today they agree. If one copy changes and the other doesn't, the
**Done** button could read 2 while the list under it shows 3, and nothing would flag it.

## The mechanism

`visibleTodos()` (`app.js:31-35`) and `filterCounts()` (`app.js:38-44`) each repeat the same two predicates:

```js
// app.js:32-33, in visibleTodos()
if (filter === 'active') return todos.filter((todo) => !todo.done);
if (filter === 'done') return todos.filter((todo) => todo.done);

// app.js:41-42, in filterCounts()
active: todos.filter((todo) => !todo.done).length,
done: todos.filter((todo) => todo.done).length,
```

## Measured

```
$ grep -nE "filter\(\(todo\) => !?todo\.done\)" app.js
32:  if (filter === 'active') return todos.filter((todo) => !todo.done);
33:  if (filter === 'done') return todos.filter((todo) => todo.done);
41:    active: todos.filter((todo) => !todo.done).length,
42:    done: todos.filter((todo) => todo.done).length,
```

Method: a search for the two predicates as written. It would miss a copy written another way, such as
`todo.done === false`; reading `app.js` and the script in `index.html` found no third copy.

## Why it doesn't break anything today

Both copies agree, and `app.test.mjs` checks each function on its own, so the tests pass.

## Why it still matters

Any change to what a filter means, or a new filter, has to be made in both places. Missing one makes the
counts disagree with the list, and no test checks that the two agree.

## Acceptance criteria

- [ ] The rule for which to-dos each filter shows lives in one function in `app.js`.
- [ ] `visibleTodos()` and `filterCounts()` both use it, and neither repeats the `done` checks.
- [ ] The page behaves exactly as before: the same lists and the same counts.
- [ ] The existing tests pass unchanged, and the shared function is tested for `all`, `active` and `done`.
- [ ] `node --test` passes.

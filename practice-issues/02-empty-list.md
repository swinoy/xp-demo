---
title: An empty to-do list shows a blank gap instead of saying it's empty
labels: enhancement, good first issue
---
> ℹ️ **AI-written issue.** A practice issue from xp's tutorial, seen on the page opened from disk in a
> headless browser (output below), and read from the code.

**Someone opening the page for the first time, or deleting their last to-do, sees a blank gap where the list
goes, with nothing saying the list is empty or what to do next.**

## What's happening

Under the input box the page shows the three filter buttons, each with a count of 0, then an empty gap,
then "0 items left". Nothing in the gap says the list is empty or points to the input above it; the only
hint anywhere is the input's placeholder, "What needs doing?".

## The mechanism

`render()` (`index.html:185-186`) fills `<ul id="todo-list">` (`index.html:140`) with one item per visible
to-do. With no to-dos it leaves the list empty, and nothing else draws into that space.

## Measured

The page opened from disk in headless Microsoft Edge, before any to-do was added. Method: `--dump-dom`,
which prints the page after its scripts have run; trimmed here to the list and the line under it.

```html
<ul id="todo-list"></ul>
<p id="items-left" class="left">0 items left</p>
```

## Why it matters

Nothing is broken; this is a missing piece of the first visit. A first-time visitor has to work out for
themselves that the blank gap is where their to-dos will appear.

## Acceptance criteria

- [ ] When there are no to-dos at all, the list area shows a short message, such as "Nothing to do yet.
      Add your first to-do above."
- [ ] The message disappears as soon as a to-do is added, and comes back when the last one is deleted.
- [ ] While any to-do exists the message never shows, whichever filter is on.
- [ ] The rule for when the message shows lives in `app.js`, with a test in `app.test.mjs`, and
      `node --test` passes.

Out of scope: a message for a filter that matches nothing while to-dos exist, for example **Done** before
anything is done.

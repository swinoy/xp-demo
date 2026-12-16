---
title: Ticking a to-do marks a different one as done
labels: bug
---
> ℹ️ **AI-written issue.** A practice issue from xp's tutorial, reproduced in a browser by following the
> steps below; the cause is not diagnosed here.

**Ticking the first to-do marks the second one done instead, and ticking the last to-do does nothing at all.**

## What's happening

Someone adds three to-dos and ticks the first, "Buy milk", to mark it done. "Buy milk" stays unticked, and
"Water the plants", the one below it, is ticked and crossed out instead. The filter counts follow the wrong
to-do too. Ticking the last to-do in the list does nothing: its box stays empty.

## Steps to reproduce

1. Open `index.html` in a browser.
2. Add three to-dos: "Buy milk", "Water the plants" and "Book the dentist".
3. Tick "Buy milk".

**Expected:** "Buy milk" is ticked and crossed out, and **Done** lists "Buy milk".
**Actual:** "Buy milk" stays unticked; "Water the plants" is ticked and crossed out, and **Done** lists
"Water the plants".

On a freshly loaded page with the same three to-dos, ticking "Book the dentist" ticks nothing, and the
buttons still read Done 0.

## The mechanism

Not diagnosed yet: this issue records the symptom only.

## Measured

Reproduced in a Chromium-based browser, with the page served by a local web server, on two fresh page
loads. The state was read from the page after each click.

```
after ticking "Buy milk":          Buy milk | Water the plants [ticked] | Book the dentist
                                   All 3 · Active 2 · Done 1 · "2 items left"

after ticking "Book the dentist":  Buy milk | Water the plants | Book the dentist
                                   All 3 · Active 3 · Done 0 · "3 items left"
```

The console showed no errors either time, and `node --test` passes with the bug present.

## Why it matters

Someone ticking off their list ends up with the wrong to-do marked done while the one they finished stays
open, so the list stops being a record they can trust. The last to-do on the list can never be marked done
at all.

## Acceptance criteria

- [ ] Ticking a to-do marks exactly that to-do done, and unticking it marks it not done; no other to-do changes.
- [ ] This holds for the first, a middle and the last to-do, after a to-do has been deleted, and while the
      **Active** or **Done** filter is on.
- [ ] A test in `app.test.mjs` fails before the fix and passes after it.
- [ ] `node --test` passes.

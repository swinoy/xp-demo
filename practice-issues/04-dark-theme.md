---
title: The page only comes in light colours, with no way to switch to dark
labels: enhancement
---
> ℹ️ **AI-written issue.** A practice issue from xp's tutorial, read from the code; there is nothing to
> reproduce, since this is a missing feature rather than a fault.

**Someone who uses the page in a dim room, or simply prefers dark colours, always gets a bright page: there is
no way to switch to a dark theme.**

## What's happening

The page always shows dark text on a white card over a light grey background. No button or setting changes
the colours, so the light theme is the only one.

## The mechanism

Every colour on the page comes from six CSS custom properties set once on `:root` (`index.html:8-16`),
apart from the Add button's white text (`index.html:63`). Nothing redefines those properties, so there is no
second set of colours to switch to.

## Measured

```
$ grep -nE "prefers-color-scheme|dark|theme" index.html
(no output)
```

Method: a text search of `index.html` for theme-related words. It would miss a dark theme written without
any of them, so the mechanism above was also checked by reading the stylesheet.

## Why it matters

Nothing is broken for anyone today; this is a missing feature. Its cost falls on someone using the page in a
dim room, who gets a bright white card and no way to dim it.

## Acceptance criteria

- [ ] A button in the page header switches between light and dark colours, and its label says which theme
      it switches to.
- [ ] In dark mode everything on the page changes with it: the background, the card, the text, the input,
      the checkboxes and the buttons.
- [ ] In both themes, text keeps a contrast ratio of at least 4.5:1 against its background (WCAG AA).
- [ ] The choice survives a reload: the page opens in whichever theme was picked last.
- [ ] Any new logic, such as which theme comes next, is a pure function in `app.js` with a test in
      `app.test.mjs`, and `node --test` passes.

Out of scope: following the operating system's light or dark setting.

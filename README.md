# xp-demo

A tiny to-do list in plain HTML and JavaScript: no build step, no dependencies.

It is the practice repo of [xp](https://github.com/swinoy/xp), a Claude Code plugin that turns a GitHub
issue into a draft pull request. Its issues are small, real tasks in this code, each sized for one pull
request, and some of them are faults left in on purpose, for you to find.

## Practise on your own copy

This repo is a template. In Claude Code with xp installed, `/xp:tutorial` makes your own private copy of
it, `<your login>/xp-practice`, files its practice issues there from `practice-issues/`, and walks you
through your first quest. The copy is yours: push to it, break it, and delete it when you're done.

You can make a copy without xp too: **Use this template** on GitHub, then open an issue for each file in
`practice-issues/`, with the title and labels its front matter names.

## Try it

Open `index.html` in a browser; no server is needed. Add a to-do, tick it when it's done, and use **All**,
**Active** and **Done** to filter the list.

## Run the tests

From the repo root, with Node.js 22 or newer and nothing to install first:

```bash
node --test
```

A passing run marks every test with a ✔, reports `fail 0`, and exits with code 0.

## What's inside

| File | What it holds |
| --- | --- |
| `index.html` | The page: its markup, its styles and the code that draws the list |
| `app.js` | The logic, as pure functions that take the list and return a new one |
| `app.test.mjs` | The tests for `app.js` |
| `practice-issues/` | The practice issues, one file each, which `/xp:tutorial` files in your copy |
| `.claude/xp.md` | The five facts xp reads about this repo: its gate, base branch, queue, protected paths and backlog |

## Licence

[MIT](LICENSE), © 2026 Robert Braun.

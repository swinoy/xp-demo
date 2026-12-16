---
title: The README doesn't say how to run the tests
labels: documentation
---
> ℹ️ **AI-written issue.** A practice issue from xp's tutorial, read from the README; the test command was
> run to confirm what the README should say.

**Someone who clones this repo and wants to run its tests has to guess the command, because the README
doesn't give one.**

## What's happening

The README says how to open the app and lists the files, including the test file, but not how to run the
tests or what they need. A newcomer might try `npm test`, but the repo has no `package.json`, so there is
nothing for npm to run.

## The mechanism

`README.md` says how to try the page, what each file holds, and the licence. None of it mentions
`node --test`, Node.js, or which version is needed.

## Measured

```
$ grep -niE "node|npm|test" README.md
| `app.test.mjs` | The tests for `app.js` |
```

The only hit is the file table's row naming the test file. The command the README should give,
`node --test` from the repo root with nothing installed first, ran 8 tests, all passing.

## Why it matters

A contributor can't check a change before opening a pull request until they have worked out the command
themselves.

## Acceptance criteria

- [ ] The README has a short section on running the tests: the command (`node --test`, run from the repo
      root), that nothing needs installing first, and which Node.js version it needs.
- [ ] It says what a passing run looks like: every test passes and the command exits with code 0.
- [ ] Following the section on a fresh clone works exactly as written.
- [ ] The rest of the README is unchanged.

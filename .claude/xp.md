---
gate: node --test
base_branch: main
queue: open
protected_paths:
  - .env*
  - .github/workflows/**
backlog: none
---

# The facts xp reads about this repo

xp reads only the lines between the two `---` above. Here they say: the gate runs the tests with
`node --test`; quests branch from `main` and open their pull requests against it; a quest can pick any open
issue; xp asks before it edits an `.env` file or a GitHub workflow; and this repo keeps no backlog, so a
finding that isn't fixed or filed goes into the pull request's body.

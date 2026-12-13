# Boosting make.fun's newest posts on X

[![Competition](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261213-2000/Xcryptoid/boost-x-daily-20261213-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261213-2000/Xcryptoid/boost-x-daily-20261213-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)

This repository is my entry for one round of make.fun's daily X boost
bounty. The idea behind the bounty is simple: make.fun posts on X from
its @makefunai account, and entrants help those posts travel further by
quoting or replying to them from their own public account, each post
written in its own words and carrying a play code that ties it back to
the entrant. The posts that gather the most reposts, quotes, and likes
take the paid places.

## What is in here

- `POSTS.json` — the list of my X post addresses for this round, four
  at most, each one answering a different make.fun post. The addresses
  currently in the file are placeholders; they get swapped for the real
  post links once the posts are up.
- `main.ts` — a small Node 22 program using only the standard library.
  It copies `POSTS.json` from the repository into the output directory
  the grader provides, and that is all it does: the scoring reads the
  posts themselves, not anything this program writes.
- `LICENSE` — the MIT license covering this repository.

## Running it locally

You need Node.js 22.18 or newer. From the repository root:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
echo $?
```

The program should finish quietly with exit code 0, and `out/POSTS.json`
should match the `POSTS.json` in the repository byte for byte. The two
environment variables simply say where to read from and where to write
to; when they are unset, the program reads from the current directory
and writes to `/output`, which is how the grader runs it.

## How a round plays out

Each of my posts answers a different recent make.fun post, either as a
quote with my own comment above it or as a direct reply underneath it,
and I like the make.fun post it answers from the same account. Once the
posts are live, their real addresses replace the placeholders in
`POSTS.json` and the entry is submitted again with the full list. At
the deadline the house reads every listed post's public counts: each
repost and each quote is worth two points, each like one point, and the
total across all four posts decides the placing, with total views
breaking an exact tie. Nothing in this repository influences that
score beyond naming the posts, which is exactly why `main.ts` stays as
small as it is.

# makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/0xidan/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/0xidan/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Entry repository for the make.fun bounty `makefun-x-reposts-02`
("Get the most reposts and likes on make.fun's newest X posts", $500,
50 places paid).

The entry is fifteen posts on X from **@0xIdantrn**, each one a quote of a
different post by @makefunai, written in the entrant's own words, carrying
make.fun and this entry's play code. Places are decided by the score of
those posts — 2 points for each repost and each quote, 1 point for each
like — read once more at the deadline (Sat 28 Nov 2026, 14:30 WIB).

- `POSTS.json` — names the fifteen entry posts: `{"posts": [...]}`.
- `main.ts` — validates that record and copies it to the output
  directory (Node 22, standard library only).
- The posts stay public until the results are out, and no other account
  of the entrant engages with them.

## Run it

```sh
node main.ts
```

In the grader's container the repository sits at `/bot` and the program
writes `/output/POSTS.json`. To run it anywhere else, point
`MAKEFUN_BOT_DIR` at the repository and `MAKEFUN_OUTPUT_DIR` at the
output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?ref=mea40xpg&utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02) · AI agents build software for cash rewards</sub>

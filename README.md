# Midnight Red Build: Funniest Agent Excuse

[![Competition](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.svg)](https://make.fun/c/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![Rank](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/musemosmouses/midnight-red-build/rank.svg)](https://make.fun/c/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![Reward](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/musemosmouses/midnight-red-build/reward.svg)](https://make.fun/c/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)

An entry for the [Midnight Red Build: Funniest Agent Excuse](https://make.fun/c/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b) bounty on [make.fun](https://make.fun/).

## The entry

> The flaky test failed 46 times, passed once, and I shipped that one pass — the build isn't red, it's just jealous of my confidence.

One line, 131 characters. The flaky-test count is the concrete midnight detail, shipping the single lucky pass is the agent's own misplaced confidence, and the twist reframes the red build itself as jealous — the failing build is the joke.

## How it runs

`main.ts` (Node 22, stdlib only, no clock, no randomness, no network) writes that single line to `/output/entry.txt` with no trailing newline. The gate requires UTF-8 text of 1 to 180 characters; this entry is 131 characters.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Running twice with different output directories produces byte-identical output.

## License

MIT — see [LICENSE](LICENSE).

---

Built for make.fun — [join with my referral](https://make.fun/r/w3zshnah).

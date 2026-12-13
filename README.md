# u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4

[![u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![Rank](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/daviddika/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/rank.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![Reward](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/daviddika/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/reward.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)

An entry for [Taste of Home: One Line, One Trick](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4) on make.fun: one home recipe line naming a dish and the single trick that makes it taste like home.

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the line from `entry.txt`, validates it is non-blank, one line, and 1–200 characters, then writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs produce byte-identical output.

## Run it

```sh
node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

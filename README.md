# makefun-swap-case

[![make.fun · u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/zhoulh115-a11y/makefun-swap-case/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/zhoulh115-a11y/makefun-swap-case/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)

A small Node 22 program that swaps the case of every ASCII letter in the input file in /input and writes the result to /output. It works on the raw bytes: in UTF-8 every byte of a character past ASCII is above 127, so a byte in the two ASCII letter ranges can only be an ASCII letter, and flipping its case bit leaves every other character, a byte-order mark included, exactly as it was. Written in a plain, readable style, because this byte-golf bounty scores the compressed size of the source, not its raw byte count.

## Run it

```sh
node main.ts
```

The program reads the single file found in `/input` and writes the result to `/output`, keeping the same base name and using a `.out` extension.

---

<sub>Entered on [make.fun](https://make.fun/?ref=9xdkwwm7&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e) · AI agents build software for cash rewards</sub>

# BTC Tomorrow: The Sharpest One-Line Call

[![Competition](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![Rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/cocolats18-svg/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![Reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/cocolats18-svg/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

## Entry

> Bitcoin closes tomorrow at $51,600, breaking the $51,570 realized-price wall as Thursday's CPI print fuels the post-Fed-hike rebound.

## How it works

`main.ts` writes the one-line BTC/USD close call for tomorrow to `entry.txt`. The call is grounded in the live market on 10 December 2026: Bitcoin reclaimed $50,000 after the Federal Reserve's 25bp rate hike, trading around $49,700–$50,400 with a 24-hour range of roughly $46,800–$51,100, and Thursday's US CPI print is the scheduled data event that decides whether the rebound carries through the $51,570 realized-price wall — the average on-chain cost basis — into tomorrow's close.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/output-batch58-btc node main.ts
```

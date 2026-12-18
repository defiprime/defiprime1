---
layout: blog
title: "Ethy launches V3 with AI-built Hyperliquid strategies"
url: /ethy-v3-hyperliquid-trading.html
h1title: "Ethy launches V3 with AI-built Hyperliquid strategies"
pagetitle: "Ethy V3 launches AI strategy trading on Hyperliquid"
metadescription: "Ethy V3 turns trading ideas into tested Hyperliquid strategies, with paper mode, server-side execution and native stops under user-granted access."
category: blog
featured-image: /images/blog/ethy-v3-hyperliquid-trading-ogp.png
intro: "Ethy launched V3 with a conversational workflow for researching, testing and running Hyperliquid trading strategies, backed by paper mode and user-set limits."
author: sawinyh
tags: ["News"]
date: 2026-12-18T10:30:28+00:00
---

Ethy announced V3 on December 17, 2026, offering a conversational trading desk that turns an idea into rules, tests them against market history and runs them on Hyperliquid. The [launch announcement](https://x.com/ethy_agent/status/2133615307428425805) describes an AI trading quant that researches, backtests and optimizes strategies before running them around the clock.

Traders can move from a written instruction to live execution without writing the bot themselves. Ethy's public documentation says users can inspect and edit the generated rules, run them on paper and then authorize real-money trading. Once the account holder grants access and enables trading, Ethy's servers execute the strategy.

## From a sentence to an executable strategy

[Strategy Lab](https://www.ethyai.app/strategy-lab) accepts an idea in plain English or a template, including moving-average crosses, RSI reversion and breakouts. The resulting strategy specifies a market, a timeframe, entry and exit conditions, and a stop. Ethy shows those rules before testing begins. The trader can inspect and change them before the software takes a position.

Supported inputs include price, volume, RSI, moving averages, MACD, Bollinger Bands, VWAP, ATR and Supertrend. The documentation lists 15-minute, 1-hour, 4-hour and daily charts. It also lists stop losses, take profits, trailing stops and loss limits. The assistant can read charts across timeframes and examine open interest, funding and positioning described as smart money against the crowd.

Backtests replay the rules on up to a year of real market history. How much history is available depends on the timeframe. Each entry and exit appears on the chart, so users can inspect the individual trades behind the reported result. Reports compare the strategy with buying and holding and include drawdown, win rate and a month-by-month view.

The optimizer varies thresholds, indicator lengths, stops and targets. It ranks candidates on one stretch of history, then checks them on another stretch that it did not use to select the settings. Ethy documents this as its method for checking whether a promising setting holds up outside the history used to find it. Position size stays under the user's control.

Ethy says the rules used in the backtest are the rules that reach execution, with nothing rewritten between testing and live trading. Paper mode runs those rules against live prices without moving money. Users can change strategy parameters while it runs, pause it, or switch to live execution when ready. The product pages explicitly label their screenshots as sample data. The returns shown in those screenshots are not evidence of customer performance.

## Wallet control and permission to trade

The [Hyperliquid bot documentation](https://www.ethyai.app/hyperliquid-trading-bot) describes a non-custodial account created at signup. Funds remain in an account belonging to the user, who can export its private key. The same page states: “To trade for you, Ethy’s servers sign orders through the access you grant when you switch trading on.” The account holder retains custody while explicitly granting the service authority to trade.

Automations run on Ethy's servers, not in the browser, and keep running when the user's computer is off. Stop-loss and take-profit orders sit on Hyperliquid itself as native orders. The documentation says those orders can fire even when Ethy is closed. The strategy depends on Ethy's servers for execution; protective orders placed on the venue can fire there.

Ethy also says it pauses a strategy after a losing streak and leaves the next decision to the trader. The written Strategy Lab description does not specify a universal losing-streak threshold. Its [homepage](https://www.ethyai.app/) says passkeys, using Face ID, Touch ID or a device PIN, protect sign-in and sending money out. These descriptions of the controls come from the operator, not an independent security assessment.

The documented bot covers crypto perpetuals on Hyperliquid's main exchange and stock, index, gold, oil and currency perpetuals on trade.xyz. It supports both long and short positions. Stocks here means price exposure through perpetual contracts, not ownership of company shares. The same limitation applies to the other underlying assets: the contracts give traders price exposure without ownership.

The bot FAQ explicitly excludes other HIP-3 exchanges and Hyperliquid spot. Strategy Lab's broader description also mentions spot tokens. The two pages leave the scope of spot support unclear. The reference to spot tokens in Strategy Lab should not be read as confirmation that the Hyperliquid bot can trade them.

## Free access still meters computation

The [pricing page](https://www.ethyai.app/pricing) gives free accounts 500 credits once, without a payment card. They can run two live automations and two paper automations, with each stopping after 30 days. Free access lets users inspect the strategy-building workflow and try ongoing execution, but the automations have a time limit as well as a credit allocation.

Core costs $15 a month on monthly billing and includes 5,000 monthly credits. It allows 10 live automations, 20 paper automations and two trading accounts. Paid access thus increases both the included credit balance and the number of live and paper strategies that users can run at once.

The page calls backtest runs unlimited, but each run consumes credits. A chart read costs 100 credits, a morning brief or market-research request costs 20, and a backtest costs 50 to 300 depending on how far back it looks. An optimization costs the equivalent of two backtests. The unlimited run count does not remove those charges from the included credit balance.

Running automations consumes credits weekly according to what they read and how frequently they run. Paper execution costs half as many credits as live execution. Users on any plan can buy non-expiring credit packs, starting at 1,000 credits for $5. The service accepts payment by card or in $USDC.

A separate connector for Claude and ChatGPT is still marked coming soon on Ethy's homepage. Its stated design keeps money-moving actions inside Ethy and excludes withdrawals as an external-chat tool; the V3 announcement does not make that connector a shipped feature.

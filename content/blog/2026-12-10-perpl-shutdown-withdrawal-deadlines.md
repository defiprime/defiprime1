---
layout: blog
title: "Perpl winds down, sets December 17 trading cutoff"
url: /perpl-shutdown-withdrawal-deadlines.html
h1title: "Perpl winds down, sets December 17 trading cutoff"
pagetitle: "Perpl shutdown: trading and withdrawal deadlines"
metadescription: "Perpl will halt trading on December 17. Its app stays up until January 3, 2027, with recovery-page withdrawals available through the end of January."
category: blog
featured-image: /images/blog/perpl-shutdown-withdrawal-deadlines-ogp.png
intro: "Perpl is closing its Monad perpetuals exchange and asking traders to withdraw before its main app shuts down in January."
author: sawinyh
tags: ["News"]
date: 2026-12-10T17:29:35+00:00
---

Perpl announced on December 10, 2026, that it will wind down its Monad perpetuals exchange, with trading and deposits closing on December 17. The [operator’s shutdown notice](https://x.com/perpltrade/status/2131060345720520971) tells users to withdraw before the main app goes offline on January 3, 2027; a recovery page will remain available through the end of January.

The team attributed the closure to a failed support arrangement, the loss of a liquidity partner and insufficient growth. It said ecosystem support for its planned second season fell through while a core liquidity partner wound down its own operations. Perpl did not name the partner. The exchange said it had run out of runway to keep operating at the standard it wanted for traders.

“We built Perpl to bring a fast, fully onchain orderbook to Monad,” the team wrote. “But we didn’t get Perpl to where it needed to be.” The notice sets out a planned closure, with separate deadlines for trading, the main application and the recovery interface.

## Trading ends before withdrawals do

Perpl will cancel all open orders when trading closes on December 17. Positions still open at the cutoff will settle at the last mark price. Users can then withdraw the resulting account balance. The announcement gives no cutoff time or timezone. A trader who leaves a position open until the cutoff will have it settled under that procedure instead of choosing a closing trade.

The main app will remain available until January 3, 2027, for withdrawals and access to trading history. Users can view or download their history during this window. Perpl’s request is explicit: “Please withdraw before then.” The announcement says users will still be able to withdraw through the recovery page after that date. It makes no corresponding promise about downloading trading records from that page.

The recovery page and Discord server will shut down on January 31, 2027. Until then, the team says it will help users close positions and withdraw through Discord and Telegram. Perpl also warns that it will never send users direct messages. It identifies the link in the announcement and the links in its account biography as official.

“Your funds are safe,” Perpl says in the notice. This article has no independent reading of balances or withdrawal capacity to verify that assurance. The shutdown statement gives no amount for funds still held in the exchange.

## What the last mark price means

Perpl’s [price documentation](https://docs.perpl.xyz/exchange/price-indices.md) says the mark price determines unrealized profit and loss, liquidation and auto-deleveraging triggers, and realized prices in force-close and unwind operations. The shutdown announcement names the same price category for settling positions that remain open at the cutoff. It gives no settlement price in advance.

Under the documented mechanism, Perpl recomputes the mark every block using a median of up to four independent inputs. If too few inputs are fresh, the mechanism first falls back on a smoothed order-book price. If necessary, it then uses the raw spot index. These published rules describe how the price is calculated; the price that will apply when trading closes has not been observed.

## Recovery access requires the trading wallet

Perpl’s [Rescue UI documentation](https://docs.perpl.xyz/exchange/rescue-ui.md) describes a standalone application that reads account state directly from the chain and sends transactions straight to the exchange’s smart contracts. The operator says the application needs no API or backend connection to its servers. It depends on the network continuing to run and on access to an IPFS gateway.

Rescue Mode is reduce-only. Users can view positions and orders, close positions in whole or in part, close all positions, cancel orders and withdraw funds. They cannot open a new position, increase an existing position or place a new entry order. Perpl documents the interface as a way to exit when the main app is unavailable.

The instructions tell users to connect the same wallet they used to trade on Perpl, review their positions and orders, then close positions or withdraw as needed. The positions view shows market, side, leverage, size, mark price and liquidation price, along with controls for partial closes. Resting orders appear separately. Perpl cautions that the rescue interface has a simpler price display than the main application.

Automated traders also need their wallet to withdraw. Perpl’s [API authentication documentation](https://docs.perpl.xyz/resources/for-developers/api/authentication.md) says API keys cannot authorize withdrawals or transfers out, regardless of their scope. Those actions require a wallet signature on the Exchange contract directly. Enrolling an API key authorizes API access, but it does not create an on-chain trading account. An integration cannot complete its exit with API credentials alone.

## Withdrawal capacity has documented limits

Perpl’s [withdrawal-limit documentation](https://docs.perpl.xyz/exchange/security/withdrawal-limits.md) describes a global rate limit designed to slow withdrawals during a security incident. The limit applies to all accounts, including the Owner, unless explicitly bypassed. The current settings of these controls and the capacity available for withdrawals have not been checked at a pinned block.

The documentation explains how a user can temporarily exhaust withdrawal capacity by depositing a large amount and immediately withdrawing up to the available allowance. That can block other users from withdrawing until capacity replenishes or the cycle resets. This article has no evidence that anyone is doing this during the shutdown.

The documented response allows the Owner to reset the cycle manually, recompute the limit from current total value locked and restart the release of capacity. Perpl’s shutdown notice does not say whether the team will change these controls during the wind-down.

The general Rescue Mode documentation describes an exit path independent of Perpl’s servers, but the shutdown notice sets an end date for the hosted recovery page. Perpl has not specified in that notice how users should access recovery after January 31, 2027.

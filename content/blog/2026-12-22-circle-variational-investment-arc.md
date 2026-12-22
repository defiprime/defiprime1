---
layout: blog
title: "Circle commits $300 million to Variational deal and Omni move to Arc"
url: /circle-variational-investment-arc.html
h1title: "Circle commits $300 million to Variational deal and Omni move to Arc"
pagetitle: "Circle commits $300 million to Variational and Arc trading"
metadescription: "Circle's commitment includes a $100 million Series B investment in Variational, with Omni accounts set to move settlement to Arc in stages."
category: blog
featured-image: /images/blog/circle-variational-investment-arc-ogp.png
intro: "Circle committed $300 million to a Variational partnership that includes a Series B investment and a staged move of Omni trading settlement to Arc."
author: sawinyh
tags: ["News", "DEXs"]
date: 2026-12-22T13:32:18+00:00
---

On December 22, 2026, Circle [announced a $300 million commitment to Variational](https://www.circle.com/pressroom/variational-and-circle-announce-strategic-partnership-to-bring-derivatives-trading-to-arc), including a $100 million investment in Variational Research's Series B. The agreement calls for Omni, Variational's operating retail derivatives venue, to move trade settlement to Circle's Arc blockchain. The transactions remain subject to customary closing conditions.

New accounts will begin settling on Arc in the coming weeks. Existing users will follow through a migration intended to move their positions and assets. Circle expects Omni to bring more than $200 million in $USDC deposits and liquidity to Arc. The announcement gives that figure as an expectation, not as funds already transferred.

## What Circle is funding

The Series B investment is part of the broader $300 million commitment. Circle and Variational also plan to build an institutional trading platform together, with further details due in 2027. The release leaves the rest of the commitment unallocated among liquidity, development or other uses. It gives no valuation for Variational.

Defiprime previously covered [Variational's earlier funding and Omni swaps expansion](/variational-series-b-omni-swaps.html). The new announcement identifies Circle's investment as part of Series B without explaining its relationship to that earlier financing. It reports more than $550 billion in cumulative trading volume since Omni launched in early 2025, more than $1 billion in dual-sided open interest and 140k+ lifetime accounts. Those figures were measured as of December 19, 2026.

Omni has 600+ markets across crypto and traditional assets, according to the release. Traditional markets, including equities, commodities and foreign exchange, account for more than half of its trading volume. These are company-reported figures, and the account count measures lifetime accounts, not currently active traders.

Variational already documents an institutional application called Pro. Its [product overview](https://docs.variational.io/) describes customized derivatives with configurable margin and liquidation rules. Collateral sits in segregated on-chain contracts, with automated booking, clearing and settlement. The Circle release does not identify the planned joint platform as Pro or specify which of those existing functions it will use.

## Settlement moves, but the collateral stays $USDC

Every Omni trade already settles in $USDC, according to the announcement. Arc natively integrates the asset, so the proposed move changes the settlement network while keeping the collateral currency. Circle describes Arc as live in public mainnet. Its disclosure says the network has a permissioned validator set and uses $USDC for gas.

Omni's existing [liquidity-provider documentation](https://docs.variational.io/omni/the-omni-liquidity-provider-olp) names the Omni Liquidity Provider, or OLP, as the counterparty to every trade. OLP's proprietary market-making engine generates quotes from centralized exchanges, decentralized exchanges and traditional-market data sources. It hedges directional exposure externally as needed.

Each trader and OLP share a segregated settlement pool that holds the trader's collateral on-chain. Both sides must maintain margin, and either can face liquidation. The documentation says OLP sends only its own capital to external hedging venues, never traders' funds. If OLP becomes insolvent, subsequent accrued realized or unrealized profit and loss would be bad debt that cannot be paid to the user.

The protocol's [settlement-pool rules](https://docs.variational.io/variational-protocol/key-concepts/settlement-pools) isolate each pool. Positions cannot be transferred or netted between pools, and uninvolved parties cannot access their funds. Omni applies platform-wide margin and liquidation rules across its pools. These rules describe the existing product; the announcement supplies no new Arc migration terms for those mechanics.

## Trading costs and positions at risk

Omni charges no trading commission. Its [fee schedule](https://docs.variational.io/omni/trading/fees) lists a flat $0.1 charge per deposit or withdrawal, and spreads and funding also apply. Liquidated shorts close at the ask price plus 0.5%, while liquidated longs close at the bid price minus 0.5%. The liquidity-provider documentation says Variational receives 20% of the spreads paid to OLP as protocol revenue.

Under the [funding rules](https://docs.variational.io/omni/trading/funding-rates), longs pay shorts when funding is positive. Negative funding reverses the payment. Calculation windows range from one to eight hours. A position can incur funding while it remains open even though opening and closing it carry no trading fee.

The [margin documentation](https://docs.variational.io/omni/trading/margin) distinguishes shared collateral from isolated positions. In cross-margin mode, the account's $USDC backs all cross-margin positions. Maintenance-margin usage above 100% can trigger liquidation of any of them. On markets offering isolated margin, traders must assign collateral to the individual position, and liquidation affects that position alone. Closing an isolated position sweeps its balance into the cross-margin account.

OLP can also face [counterparty liquidation](https://docs.variational.io/omni/trading/automatic-deleveraging-counterparty-liquidation), Omni's equivalent of automatic deleveraging. Extreme volatility or severe liquidity constraints can force this outcome. The affected user's position closes at the settlement price plus a liquidation reward. The user receives an in-app notification, and the portfolio history records a counterparty-liquidation entry.

Traditional-market perpetuals have additional pricing rules. The [product documentation](https://docs.variational.io/omni/trading/tradfi-perpetuals) says equity-based perpetuals hold their price index at the last available value during daily maintenance, holidays and weekends. It also distinguishes perpetuals from swaps on some of the same underlyings. Those swaps have separate funding and dividend mechanics.

Commodity-based perpetuals use a different off-hours index. During maintenance, holidays and weekends, the documentation substitutes an orderbook-derived impact mid price for vendor prices, applies an exponentially weighted moving average and limits index movement. Equity and ETF underlyings that pay dividends also receive a special funding adjustment, generally paid by shorts to longs. The adjustment runs from the calendar day before the ex-dividend date into that morning, even when the preceding day falls on a weekend or holiday. These rules govern the traditional-market positions that account for most of Omni's reported volume.

Variational's [restricted-persons policy](https://docs.variational.io/legal/restricted-persons) excludes United States and Canadian persons, among other restricted categories. Users must represent on an ongoing basis that they are eligible. Circle's Arc disclosure says third-party products remain subject to their own terms.

The announcement gives no exact migration date for existing accounts or instructions for transferring their open positions. Further details of the institutional platform are scheduled for 2027.

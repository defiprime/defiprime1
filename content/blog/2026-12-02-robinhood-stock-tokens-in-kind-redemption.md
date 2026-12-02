---
layout: blog
title: "Robinhood Stock Tokens add in-kind redemption through Alpaca"
url: /robinhood-stock-tokens-in-kind-redemption.html
h1title: "Robinhood Stock Tokens add in-kind redemption through Alpaca"
pagetitle: "Robinhood Stock Tokens add in-kind redemption through Alpaca"
metadescription: "Eligible market makers can exchange shares and Robinhood Stock Tokens through Alpaca. Retail investors cannot use the new in-kind redemption service."
category: blog
featured-image: /images/blog/robinhood-stock-tokens-in-kind-redemption-ogp.png
intro: "Robinhood announced in-kind subscription and redemption through Alpaca for eligible market makers, while excluding retail investors from the service."
author: sawinyh
tags: ["News", "RWAs"]
date: 2026-12-02T08:24:10+00:00
---

On December 1, 2026, Robinhood announced that eligible market makers can subscribe for certain Stock Tokens using shares they already own, or redeem supported tokens for underlying shares, through Alpaca. The [in-kind service is live](https://x.com/RobinhoodCrypto/status/2127817905492443285), but only for market makers that onboard directly with Alpaca. Retail investors cannot use it.

Participating firms can move between securities inventory and token inventory without selling one for cash to purchase the other. Robinhood says the service allows faster movement between traditional and onchain markets, subject to corporate action pauses. Alpaca provides the service and decides which market makers qualify under its own terms.

Stock Tokens remain tokenized debt securities issued by Robinhood Assets (Jersey) Limited, or RHJ. The announcement repeats that holders have neither ownership of the underlying shares nor rights in respect of them. Eligible market makers now have a way to obtain shares by redeeming supported tokens through Alpaca. The tokens themselves still carry the same legal rights.

## A new route through a restricted primary market

Robinhood's [Stock Token documentation](https://docs.robinhood.com/chain/stock-tokens/) describes a primary market restricted to Authorised Participants that complete know-your-business onboarding with RHJ. It identifies BBVI as the only Authorised Participant at issuance. Developers can build applications with existing tokens, but cannot mint directly. The December announcement adds an Alpaca service for eligible market makers; it grants no general right for developers or holders to subscribe directly with RHJ.

The tokens use the standard ERC-20 interface and can be held, transferred and used in onchain applications. The docs describe exposure to underlying shares and ETFs without legal or beneficial rights against the underlying issuer. The site previously examined the separation between public infrastructure and restricted asset issuance in its [Robinhood Chain analysis](/robinhood-chain.html).

Robinhood's documentation says market makers can place mint and burn orders from Monday at 02:00 CET/CEST through Saturday at 02:00 CET/CEST, subject to local daylight savings schedules. Minting and burning are unsupported outside that window. End users may still buy and sell the tokens onchain while the primary market is closed.

These hours come from the general Stock Token documentation. The in-kind announcement separately warns about corporate action pauses but gives no Alpaca-specific processing timetable. It refers to “certain” and “supported” Stock Tokens without naming the eligible securities. Firms assessing the service need Alpaca's eligibility decision and terms. Robinhood's announcement supplies no supported-asset list, fee schedule or settlement deadline.

The product documentation also sets geographic restrictions. Stock Tokens cannot be offered, sold or delivered in the United States or to or for the benefit of United States persons. The documentation identifies restrictions in Canada, the United Kingdom and Switzerland as well. The service announcement provides no exemption from these restrictions and expressly excludes retail investors, including those seeking to redeem tokens for shares.

The [issuer's disclosure page](https://docs.robinhood.com/rhj) says RHJ is not regulated. It has obtained certain consents in Jersey in connection with issuing Stock Tokens. Those consents do not constitute prudential supervision or an endorsement of the products. The page also says the relevant Jersey authorities assume no responsibility for RHJ's financial soundness or for statements and opinions about the issuer or its products.

## Corporate actions change the conversion inputs

The [documented corporate-action mechanism](https://docs.robinhood.com/chain/stock-tokens/) adjusts the shares-per-token ratio through an onchain multiplier. Dividends and stock splits change that multiplier while leaving the raw token balance static until redemption. Applications can read the multiplier through the token's `uiMultiplier()` function. The onchain oracle incorporates it into its price, so reconciling the underlying share exposure requires more than the raw token balance.

Robinhood's [Stock Token API documentation](https://docs.robinhood.com/chain/stock-token-apis/) describes how its price sources handle that adjustment. The REST `/prices` endpoint returns the raw underlying-equity bid and ask. The onchain Chainlink feed returns a multiplier-adjusted value. Integrations that mix those sources must apply `currentMultiplier` from `/assets` to convert between them. Treating the raw equity quote as an already adjusted token price would leave corporate actions out of the calculation.

The corporate-actions endpoint provides processed events ordered by the most recent processing date. Each event has a details object determined by its type. Robinhood says these records can reconcile changes to the onchain multiplier. A forward-split record, for example, supplies old and new rates corresponding to an update of `uiMultiplier()`. Inventory systems can compare that event record with the current conversion input instead of relying only on the latest price.

Applications must also handle gaps in tradability metadata. According to the API documentation, the whole trading-capabilities object can be missing when the underlying equity cannot be resolved. Individual fields can be null when a particular capability has not been set. Neither state is the same as an explicit “untradable” value. The documentation distinguishes these cases; missing data cannot simply be read as permission to trade.

## Existing lending markets sit downstream

Robinhood says Stock Tokens became usable as collateral on Morpho in October, allowing eligible holders to borrow stablecoins against them. The same announcement names Longbowlend and Pendle as protocols building on Morpho's Robinhood Chain markets. It describes agent-native credits for Longbowlend and a looping feature for Pendle. Robinhood supplies these descriptions of third-party integrations; they are not independent readings of the protocols' positions or liquidity.

Robinhood also says in-kind redemption can give market makers greater control over the acquisition price of the Stock Tokens they source. Its announcement includes a separate warning about the third-party services it names: their inclusion is not an endorsement, partnership or warranty by Robinhood, and Robinhood accepts no responsibility for financial risks arising from interactions with them.

Alpaca determines who qualifies and under what terms. Robinhood's announcement leaves the supported-token list, processing timetable and pricing of the in-kind service unspecified.

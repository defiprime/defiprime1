---
layout: blog
title: "DFlow launches equities API with institutional quotes on Solana"
url: /dflow-equities-api-solana.html
h1title: "DFlow launches equities API with institutional quotes on Solana"
pagetitle: "DFlow equities API adds institutional quotes on Solana"
metadescription: "DFlow adds institutional quotes for Backpack stock tokens on Solana. Its docs detail escrow orders, access restrictions and settlement-specific fees."
category: blog
featured-image: /images/blog/dflow-equities-api-solana-ogp.png
intro: "DFlow launched an equities API for Backpack stock tokens, with institutional quotes, restricted access and both immediate and escrow-based settlement."
author: sawinyh
tags: ["News"]
date: 2026-12-01T15:23:58+00:00
---

DFlow announced its Equities API on December 1, 2026, adding institutional market-maker quotes for Backpack Securities tokens on Solana. The [launch announcement](https://x.com/dflow/status/2127778402320928842) names fomo, Solflare, Kamino, Raydium, Meteora and Orca as participating applications. Their integrations are still described as coming soon. Access is restricted by jurisdiction and enabled individually for API clients.

The API adds liquidity to stocks already trading onchain. DFlow founder and CEO Nitesh Nath told The Block that the participating apps already offer Backpack tokens through onchain pools. He said the API covers more than 100 stocks, including the stocks available through Backpack Securities' brokerage. In his [description of the new service](https://www.theblock.co/news/web3/2026-12-01-moonpays-dflow-api-tokenized-stock-trading-solana-448231), the API aggregates onchain and request-for-quote liquidity to connect traders directly with institutional market makers.

DFlow says those makers submit competing quotes. The winning quote is checked against onchain liquidity before execution. Its release describes a user signing once and a maker completing the fill in the same Solana transaction. The public documentation also describes purchases that open an escrow while the maker acquires the equities offchain.

## An order can settle immediately or wait in escrow

Under the [equities documentation](https://pond.dflow.net/equities/introduction.md), a purchase uses synchronous settlement when the best-priced maker has inventory. The user signs, the app sends the transaction to the submission endpoint, and the maker co-signs and submits it. A sale always uses synchronous settlement.

A purchase can instead be asynchronous. The user's transaction opens an onchain escrow, then the maker buys equities offchain and delivers them in a subsequent transaction. The user cannot cancel the escrow. If the order goes unfilled, the input is returned. An app supporting this path must keep tracking the outstanding order after the user's initial transaction lands.

DFlow's [transaction-flow guide](https://pond.dflow.net/equities/transaction-flow.md) says either execution mode can fill in full or in part. For asynchronous orders, the maker can cancel the escrow if it cannot fill. The app watches transactions involving that escrow to determine whether the order filled, was cancelled or expired.

The maker also has a decision to make after the user signs a synchronous order. For transactions requiring the submission endpoint, it gets a “last look” to check whether the price still holds. If it accepts, it co-signs and submits the transaction. If it rejects, nothing is submitted. At the point when the user receives a transaction to sign, the maker has yet to accept the fill.

Integrators can choose which execution paths they request. The [order reference](https://pond.dflow.net/equities/orders.md) says request-for-quote execution is disabled by default and requires `enableRfq` to be set to true. Asynchronous execution is allowed by default; setting `allowAsyncExec` to false limits responses to synchronous orders. Disabling synchronous execution leaves only the asynchronous path and causes sell requests to fail.

The submission endpoint accepts the transaction returned by the order API with the user's signature and, when applicable, a sponsor's signature. It rejects transactions whose terms have changed. After the endpoint returns a signature, the app still needs to confirm the transaction onchain.

## Access, trading hours and the asset being bought

DFlow enables its [equities-list endpoint](https://pond.dflow.net/resources/trading-api/equities/equities) per API client. A client without access receives a 404 response. Clients with an existing general trading API integration still need equities access enabled individually.

The RFQ service operates from Sunday 20:00 ET through Friday 20:00 ET, except on United States market holidays. Outside those hours, the documentation says orders route to automated market makers. Applications reach both the institutional quote route and the onchain pool route through the trading API, though the two routes have different availability schedules.

Integrators must geofence United States users from the equities RFQ service. The announcement also excludes the United Kingdom, European Union, United Arab Emirates, Japan, Canada, Australia and jurisdictions subject to comprehensive sanctions. The release describes the forthcoming app integrations as intended for eligible users outside those restricted jurisdictions.

According to the announcement, the token is a claim on a special purpose vehicle holding the underlying security. It is distinct from the underlying share and may not carry the same rights. DFlow says it is not a registered broker-dealer, does not hold user funds or securities, and provides neither investment advice nor recommendations. Backpack Securities is the issuer.

Supported pairs run between $USDC and an equity token. Trades between another token and an equity route through $USDC. Direct equity-to-equity requests fail, as do requests with the same mint on both sides. Applications use the equity mint as the output when buying and as the input when selling.

## Fees and balances need settlement-specific handling

The [fee documentation](https://pond.dflow.net/equities/equity-fees.md) lets an integrating platform collect a fee on equity fills. Synchronous orders honor the selected fee mode, collecting in either the input or output asset. Asynchronous orders collect the fee in $USDC regardless of that setting, and charge only on the amount filled.

The fee account must exist, hold the correct fee asset and remain unfrozen when the fee is charged. If it is missing, frozen or holds the wrong asset, the trade still fills but no fee is collected. A nonzero requested platform fee also requires an account to be specified in the request. Leaving it out causes the request to fail.

For equity mints carrying the scaled UI amount extension, the order response includes scaled amounts. The documentation says the multiplier accounts for stock splits and dividends while token accounts retain raw amounts. Apps displaying these assets need to use the scaled value when comparing a holding with the underlying stock price.

Nath told The Block that additional listings will depend partly on trader and market-maker demand, with Backpack planning equities from Korea, Japan and Hong Kong. The announcement gives no launch date for the named app integrations; it still labels them coming soon.

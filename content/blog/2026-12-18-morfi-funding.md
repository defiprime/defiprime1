---
layout: blog
title: "Morfi discloses $2.5m raise as opinion markets go live"
url: /morfi-funding.html
h1title: "Morfi discloses $2.5m raise as opinion markets go live"
pagetitle: "Morfi raises $2.5m for on-chain opinion markets"
metadescription: "Morfi says it raised $2.5m with Solana Labs backing as its opinion markets go live, with sponsored mainnet trading documented and risk disclosures unresolved."
category: blog
featured-image: /images/blog/morfi-funding-ogp.png
intro: "Morfi disclosed a $2.5m raise alongside its launch announcement, while its documentation describes sponsored mainnet trading and money-weighted market resolution."
author: sawinyh
tags: ["News"]
date: 2026-12-18T10:30:28+00:00
---

Morfi announced on December 17, 2026 that it had raised $2.5m and was live, naming Solana Labs among its backers. The [project's announcement](https://x.com/morfimarkets/status/2133630712179810793) pairs the funding disclosure with the opening of a venue where traders put money behind competing opinions. The market's own allocation of funds determines the winner.

The post says, "$2.5m raised, backed by top VCs and @solanalabs." It names no lead investor or other venture firms and gives no valuation or financing instrument. The amount comes from Morfi's disclosure. The announcement supplies no breakdown of how much each investor committed to the raise.

Morfi's [API quickstart](https://docs.morfi.markets/api) describes a mainnet route already open to external wallets: they can register and submit gas-sponsored trades today. Its self-funded Trading API remains limited to the demo environment. Developers choosing an integration and users deciding which environment to fund need to distinguish the self-funded demo API from the sponsored route available for mainnet trading.

## How money decides the result

On [Morfi's product site](https://morfi.markets/), a debate starts as a proposal and opens for trading once enough people back it. Traders then put money toward competing outcomes. Morfi describes settlement as automatic and on-chain, with neither an oracle nor a Morfi employee choosing the winning side. This account of the mechanism comes from the operator; it has not been independently verified through a reading of the contracts.

The [market configuration guide](https://docs.morfi.markets/api/market-configs) explains how that money enters the resolution process. Each outcome has a conviction target linked to its share of the market's real quote funds. It also has an accumulated conviction score, which moves toward that target over time. A brief change in the money backing an outcome feeds into this time-dependent score rather than immediately deciding the result.

The configuration sets the resolution method. A conviction market can resolve when an outcome reaches its effective conviction threshold. A timed market selects the outcome with the highest accumulated conviction at the trading deadline. An integrator needs the selected market's configuration to establish which method applies. The general description of an outcome holding a lead is not a complete specification for every market.

For Principal markets, the amount left after buy fees becomes the trader's principal and purchases outcome units. Selling units releases the same proportion of the position's principal, rounded down, before sell fees are charged. The documentation separately identifies virtual quote quantities used in pricing. These are a pricing offset and contribute no deposited $USDC, so a displayed pricing quantity is not a measure of the cash backing the market.

Morfi's [prize-pool guide](https://docs.morfi.markets/concepts/claims) says the stakes on losing outcomes flow into the prize pool when a market resolves. Winning holders divide that pool in proportion to their holdings of the winning outcome. The API configuration also specifies a platform fee on a winning Principal market's prize bonus, with principal paid to the winner alongside the bonus. The fee on an actual claim depends on the applicable configuration.

## Mainnet access runs through a co-signer

The [sponsored execution documentation](https://docs.morfi.markets/api/sponsored-execution) describes local wallet signing with Morfi supplying the network fee payer. An external wallet obtains an app session and builds a Solana transaction. It then signs its own required slot and submits the transaction through Morfi's API. The API forwards it to a co-signer, which clients cannot call directly.

Morfi pays the network fees and eligible account rent within daily sponsorship budgets, and the service broadcasts the transaction. The wallet owner keeps the signing operation local. Submission through this documented mainnet route still depends on Morfi's service and the availability of its sponsorship budget, even though the owner signs the transaction in their own wallet.

Morfi also distinguishes a submission response from a completed transaction. A submitted status means the RPC accepted the send; it does not confirm that the transaction has reached finality or appeared in indexed positions. An unknown status can follow a timeout or an ambiguous error after co-signing. Before building a replacement, the guide directs clients to check whether the original signature landed or its blockhash expired.

The [wallet guide](https://docs.morfi.markets/api/wallet-key) describes account setup through either an external Solana wallet registered through the API or an embedded wallet created by the web app. Each account has a primary wallet. API users can work with an external signer without having to use the web app's embedded wallet.

## Winning positions and graduated tokens are separate

Morfi's [graduation guide](https://docs.morfi.markets/concepts/graduation) describes what follows resolution: the winning side becomes a standalone tradable token. The original position is claimed in $USDC and does not convert into that token. Every new token starts in the liquidity pool. A former market participant who wants to hold the graduated token must buy it from the pool on the same basis as anyone else.

The graduated pool has its own fee-sharing arrangement. Half of its creator fees go to the original market's 10 most active participants; the other half goes to the platform. Participation scores weight the amount paid on each purchase by how long it was held before resolution. Those scores determine each participant's proportion of the rewards. The fee entitlement comes from participation in the original market, not ownership of the new token.

The [safety page](https://docs.morfi.markets/safety-and-risk) describes the holdings display as an estimate of selling the full position through the active pool, including price impact and fees. Multiplying the token balance by the current price would not give that estimate. Pool conditions can change between the displayed estimate and execution. A sale cancels if the quote moves beyond its limit.

That safety page still describes Morfi as a test-network public beta and makes an independent security review a condition of real-money mainnet launch, while the API pages explicitly describe active mainnet sponsored trading. The reviewed documentation leaves this discrepancy unresolved and does not establish whether the stated security-review condition has been met.

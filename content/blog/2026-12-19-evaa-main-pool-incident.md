---
layout: blog
title: "EVAA pauses all pools after $1.21M Main Pool exploit"
url: /evaa-main-pool-incident.html
h1title: "EVAA pauses all pools after $1.21M Main Pool exploit"
pagetitle: "EVAA pauses all pools after $1.21M Main Pool exploit"
metadescription: "EVAA reports a Main Pool accounting exploit involving about $1.21M. Pinned TON transactions corroborate outflows as all pools remain paused."
category: blog
featured-image: /images/blog/evaa-main-pool-incident-ogp.png
intro: "EVAA paused its lending pools after a Main Pool accounting exploit that the team estimates involved about $1.21M in borrowed assets."
author: sawinyh
tags: ["News"]
date: 2026-12-19T15:31:03+00:00
---

EVAA paused all its lending pools on December 19, 2026, after a Main Pool exploit involving approximately 796,299 USDT, 494,071 TON and smaller amounts of other assets. The team put the combined amount at roughly $1.21M in its [incident disclosure](https://x.com/evaaprotocol/status/2134286122305925238). Public transaction records on The Open Network corroborate outflows from the pool, including a native transfer at 05:29:37 UTC in shard block `(0,8000000000000000,117723562)`.

The team places the exploit between 04:07 and 05:30 UTC. It says it paused the Main Pool at 06:51 UTC, followed by the LP, Alts and Stable pools. All operations remain paused, according to the disclosure, so the suspension extends beyond the pool identified as exploited. EVAA normally provides lending through a web application and a Telegram Mini App. Its [official website](https://evaa.finance) links to both.

## What the transaction records show

The [first transaction linked by EVAA](https://tonapi.io/v2/blockchain/transactions/28e56778f4f771bdc16f26e7eeb75c66fac78c4b99874eb3a9c69a29e1b2743f) is recorded at 05:29:25 UTC, with logical time `124114929000009` and shard block `(0,8000000000000000,117723531)`. The public API reports successful execution, no abort and a successful compute exit. Among its outgoing messages is a jetton transfer instruction for the raw amount `796299643339`.

The [transaction-linked event record](https://tonapi.io/v2/events/28e56778f4f771bdc16f26e7eeb75c66fac78c4b99874eb3a9c69a29e1b2743f) identifies the transferred token as Tether USD. It reports a successful transfer to the recipient identified in the pool message. The token identity and decimals come from the indexer's event metadata; neither was independently checked through a historical token-contract method. This article uses EVAA's rounded amount as the loss figure.

The [native-asset transaction](https://tonapi.io/v2/blockchain/transactions/32ea08b0e182c61b20f4afba6cb42c3dc321db763fb2ad9b0eeb41a4dc6a4e84) follows at 05:29:37 UTC, with logical time `124114960000014`. It records an outgoing internal message carrying `494071061281897` nanotons to the same recipient. Both readings also identify the same sending pool account. The successful execution and outgoing value corroborate the native outflow that EVAA disclosed.

Transaction hashes, logical times and shard-block coordinates pin these readings to the recorded operations. The event endpoint groups related transactions; the transaction endpoint exposes the individual pool operation. Anyone checking the records should keep those identifiers together and distinguish the event identifier from the pool transaction hash. The checked records cover the linked outflows. They are not a complete reconstruction of every balance update during the exploit.

## Pool accounting diverged from user positions

EVAA attributes the vulnerability to accounting between its lending pool and user subaccounts. According to the disclosure, a subaccount kept a deposit after the pool rejected an update. Subsequent withdrawals then reduced deposits that the pool had never recorded. The team identifies the lending contract as the source of the bug and explicitly excludes the underlying $tsTON token contract.

The [SDK's architecture documentation](https://raw.githubusercontent.com/evaafi/sdk/main/docs/1.%20Introduction.md) describes separate master and user contracts. Master contracts provide supply, withdrawal and liquidation operations. A user contract stores a position's principal balances, health factors and liquidation data, then synchronizes using price information. Subaccounts allow a wallet to hold multiple isolated positions. EVAA's explanation concerns a mismatch between these separate pool and user records.

The Open Network processes contract interactions through asynchronous messages, as the SDK documentation explains. EVAA says the subaccount did not receive notice that the pool had rejected the update. Its explanation describes how the contract records came to disagree. The transaction readings establish the later asset movements; the account of the preceding accounting sequence comes from EVAA.

Under the [documented lending model](https://raw.githubusercontent.com/evaafi/sdk/main/docs/2.%20Core%20Concepts/2.2.%20Lending%20Protocol%20Mechanics.md), interest rates depend on utilization, calculated from borrowed and supplied assets. The rate slopes differ below and above a target utilization level. Principal balances represent positions, and their effective amounts change as interest accrues. Each asset's collateral factor determines how much of its collateral value can count toward borrowing power.

EVAA says the recorded deposits became nearly zero, driving the $tsTON interest rate sharply higher. It reports that a position starting with 100 tsTON came to be valued at approximately 2.2M tsTON. That figure describes an inflated internal collateral balance, not the token's market price. The disclosure also says administrator keys were not compromised and the oracle prices used during the incident were genuine.

The SDK documents separate Classic and Pyth oracle integrations. Its price collector gathers observations from multiple sources, checks their timestamps and computes median prices. Its Pyth collector supports Pyth Network feeds. These are the protocol's documented price-handling components. EVAA's statement about genuine signed prices describes their behavior during the incident, which the linked transfer records do not independently verify.

The documentation also sets out separate checks for liquidation eligibility. The protocol compares outstanding debt with collateral value weighted by liquidation thresholds. It also requires the debt to exceed an asset's dust threshold. Small debts below that threshold are ignored in health calculations. These are the rules for ordinary position assessment; they do not describe a published procedure for settling positions affected by the Main Pool incident.

## Audits, access restrictions and compensation

EVAA says previous audits missed the bug. The historical [Trail of Bits report](https://raw.githubusercontent.com/trailofbits/publications/master/reviews/2025-08-evaafinance-securityreview.pdf) records a fix review conducted from July 16 to July 18, 2025. After that review, all but two informational findings were resolved. The report limits a fix review to specific changes, rather than a comprehensive reassessment. Its historical conclusions do not verify the contracts deployed during this incident.

The platform's [terms dated May 28, 2026](https://app.evaa.finance/evaa_protocol_terms_of_use.pdf) reserve the ability to restrict or withdraw access for security reasons without notice. They also state a liability cap tied to fees during the preceding twelve-month period, subject to applicable law. These provisions predate the exploit. They are neither an announced settlement nor a determination of what affected users can recover.

EVAA warns depositors that displayed $tsTON balances may currently be incorrect, while saying user positions remain recorded on-chain. The team directs users to official channels for compensation and relaunch updates. It also warns against unsolicited messages, seed-phrase requests and purported compensation links or bots. The disclosure provides no compensation schedule or reopening date.

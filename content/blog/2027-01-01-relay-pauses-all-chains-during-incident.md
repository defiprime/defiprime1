---
layout: blog
title: "Relay pauses all supported chains during incident investigation"
url: /relay-pauses-all-chains-during-incident.html
h1title: "Relay pauses all supported chains during incident investigation"
pagetitle: "Relay pauses all supported chains during incident investigation"
metadescription: "Relay halted services across supported chains while investigating an incident. Minara also suspended spot trading; Relay gave no restoration timeline."
category: blog
featured-image: /images/blog/relay-pauses-all-chains-during-incident-ogp.png
intro: "Relay paused services across all supported chains while investigating an incident, with Minara also suspending spot trading and no confirmed restart date."
author: sawinyh
tags: ["News"]
date: 2027-01-01T10:23:36+00:00
---

On January 1, 2027, Relay [announced that services were paused across all supported chains](https://x.com/RelayProtocol/status/2138923329113243961) while its team investigated an incident and assessed its impact. The operator said it had taken additional precautionary measures but gave no confirmed timeline for restoring service.

Relay said: "No user funds are at risk." That assurance comes from the operator; defiprime has not independently verified balances. The notice left the affected contracts unnamed and gave neither a cause nor a loss figure. Relay also gave no details of the additional precautions it had taken. The service suspension across supported chains is the operational change its announcement confirms.

## Minara suspends spot trading

Minara, an application using Relay, [announced a temporary suspension of spot trading](https://x.com/minara/status/2138930316181967219) because of Relay's pause and ongoing security investigation. Its notice covered spot trading on its platform. It did not announce a shutdown of every Minara service, and the suspension it described concerned the trading service that depends on Relay.

Minara said: "All funds are stored in your Privy wallets, and every transaction requires your private key signature." It also said users' assets remained safe. The wallet and signature requirements describe the custody and authorization arrangements Minara uses. The company said it would share updates once Relay restored service, but it gave no separate date for reopening spot trading.

[Relay's execution guide](https://docs.relay.link/how-relay-works.md) describes how an application uses the service. The application requests an outcome, then receives a quote with the route, expected output, fees and execution steps. The user signs the transactions or messages returned with that quote. Deposit methods and transaction targets depend on the route. The guide tells integrators to follow the steps returned in the quote instead of substituting a fixed address.

A solver uses its own capital to carry out the requested action on the destination chain for a cross-chain order. Same-chain swaps execute on the source chain, without a cross-chain fill. Applications use the status API to monitor requests through completion or refund. Relay's pause announcement covers services across supported chains and names no route-by-route exceptions that applications can rely on.

## Deposits and solver settlement

Relay's documentation treats the user's deposit and the solver's destination payment as separate parts of an order. When an order uses the settlement protocol, the user deposits into a Relay Depository contract. Solvers fill the order on the destination chain, then submit attestations that credit balances on the Hub. Withdrawal proofs authorize payment from the Depository. This is the settlement process described in the documentation, not a reconstruction of the incident.

Some platform routes use other settlement flows, according to the guide. An API version identifies the version of an interface, not the settlement protocol used by an individual order. To investigate a pending request, an integrator needs that order's route and execution record. The API endpoint alone does not identify which contracts the order used.

The [published security model](https://docs.relay.link/references/protocol/security.md) describes Depository contracts as non-upgradable: their logic is immutable after deployment. Only the registered Allocator can authorize withdrawals, and the model says the contract owner has no administrative backdoor to withdraw user funds. Relay describes deposits as normally lasting seconds to minutes. That timing is no promise of settlement during the suspension.

The Oracle controls which balances are minted, transferred or burned on the Hub. The Allocator checks those Hub balances independently before authorizing a withdrawal. Relay assigns balance attribution and withdrawal authorization to these separate components in its documentation. Its incident statement identifies neither as the source of the problem.

The Security Council, a multisig governing the Allocator, holds the documented emergency control. Any member can immediately suspend an approved withdrawer. In the current deployment, Relay says withdrawals pass through a withdrawer whose suspension stops new withdrawal-proof generation. Replacing the Allocator or changing council membership requires a supermajority. Relay's service-pause notice does not say whether the council used its suspension power.

## What the refund documentation says

Relay's [ordinary refund rules](https://docs.relay.link/references/api/api_core_concepts/refunds.md) explain where a pending transfer's refund goes and what can delay it. A failed bridge or swap is refunded on the origin chain to the refund address designated in the quote. Relay uses the user address if that field is unset. A deposit-address route requires an explicit refund address.

Relay deducts the gas cost of processing a refund, so the amount returned can differ from the amount sent. For a route that includes an origin-chain swap, the refundable balance is the amount the Depository received after that swap. The refund follows the swap that already executed on the origin chain; it does not reverse the swap or return the asset amount from before it.

An automatic refund requires a valid refund address and enough refundable balance to cover gas. A solver submits it when the route's checks allow, with completion dependent on the origin chain. Screening failures and other execution errors can prevent an automatic refund. These are the conditions in Relay's refund documentation. The incident notice makes no promise that refunds will operate normally during the service pause.

## Checking an existing transfer

Relay's [standing support guide](https://support.relay.link/articles/2723716282-where-are-my-funds) directs users to find their transfer on its transaction page, including transfers started in another app or wallet. Users can search by wallet address or transaction hash. The guide warns against sending funds again while checking a transfer. Closing the swap window does not stop a transfer that has already been sent.

The guide lists chat on Relay's own site and support@relay.link as its only official support channels. It recommends email for tracking a request, since a chat opens only in the browser where it began. Support needs the transaction-page link or, when there is no link, the full hash of the transaction sent. A wallet address alone is insufficient.

When a transfer is marked successful, the guide tells users to compare the full recipient address with the wallet they are checking. An exchange handles account crediting when the recipient is an address it supplied. Relay directs those users to the exchange's support team with the transaction-page link and the hash listed under Fill. These instructions are part of its standing troubleshooting guide, not a new incident recovery process.

Relay's statement gives no restoration timetable. The operator has yet to specify the cause, affected contracts or any loss figure.

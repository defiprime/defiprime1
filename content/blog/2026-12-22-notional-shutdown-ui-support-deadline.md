---
layout: blog
title: "Notional shuts down, sets March deadline for UI and support"
url: /notional-shutdown-ui-support-deadline.html
h1title: "Notional shuts down, sets March deadline for UI and support"
pagetitle: "Notional shutdown: UI and support end March 1, 2027"
metadescription: "Notional is shutting down. Its UI and team support end March 1, 2027, while staking withdrawals remain available through the contract."
category: blog
featured-image: /images/blog/notional-shutdown-ui-support-deadline-ogp.png
intro: "Notional is shutting down its business and ending its interfaces and team support while leaving staking withdrawals available on-chain."
author: sawinyh
tags: ["Lending", "News"]
date: 2026-12-22T04:25:57+00:00
---

On December 21, 2026, Notional [announced it is shutting down](https://blog.notional.finance/notional-is-shutting-down/), with all its user interfaces and team support scheduled to end on March 1, 2027. The notice gives separate exit instructions for legacy lending balances and staked $NOTE: former Notional V1 users can claim residual balances from a converted contract, while staking holders must start a cooldown before redeeming.

The shutdown statement attributes the decision to an unsustainable business, not a newly disclosed exploit. It says: “Ultimately, despite multiple iterations and product launches, we were unable to ship a product that served a large enough market to support a sustainable business.” Teddy signed the announcement.

## Two routes for remaining balances

The legacy Notional V1 contract has been converted into an airdrop claiming contract, according to the notice. It directs all V1 users to claim residual balances through Etherscan at `0x9abd0b8868546105F6F48298eaDC1D9c82f7f683`. The accompanying screenshot shows a `claim` function with the description: “Claim the caller's entire fixed allocation to their own address.” The illustrated call has no recipient field.

A [pinned Ethereum reading of that address](https://etherscan.io/address/0x9abd0b8868546105f6f48298eadc1d9c82f7f683) at block 26683493 returned deployed bytecode, confirming a contract at the address supplied by the team. The reading did not return an individual allocation or a claimable balance. The notice identifies V1 users as the eligible group but gives no aggregate value for the residual distribution.

Staking withdrawals remain available after the interface disappears. The team says $NOTE staking will remain live and users can withdraw, but access through the Notional UI lasts only until March 1, 2027. After that date, holders must interact with the Staked $NOTE contract through Etherscan. The shutdown notice links to `0x38DE42F4BA8a35056b33A746A6b45bE9B1c3B9d2`.

The notice tells stakers to start the cooldown, wait 15 days and redeem. Its redeem screenshot shows an amount field, separate minimum-output fields for the underlying assets and a boolean choice for receiving the wrapped asset. Holders using the contract directly will need to supply those redemption inputs themselves, without the interface that would otherwise present them.

## Cooldown, redemption window and underlying exposure

Notional's [staking documentation](https://docs.notional.finance/notional-v3/governance/note-staking) adds a timing constraint. After the 15-day cooldown, holders have a 3-day redemption window. Anyone who misses that window must start the sequence again and wait through another cooldown. The shutdown notice repeats the cooldown period but does not spell out the redemption window. That window is described in the documentation; it was not verified by a fresh reading of the contract's timing parameters.

The documentation explains why the delay exists: it prevents stakers from immediately redeeming after a collateral shortfall, before governance can respond. The business shutdown announcement does not say that the cooldown has been waived. Holders seeking to finish through the UI need to allow for that waiting period while the interface and team support are still available.

Staked $NOTE gives holders exposure to liquidity-pool assets, rather than simply a locked quantity of $NOTE. The documented staking process converts deposits into Balancer LP tokens with 80/20 $NOTE/$WETH weights and issues $sNOTE in return. Redemption represents a proportional share of the LP tokens held in the staking pool. As rewards accrue to that pool, the documentation says each staking share can represent more LP tokens.

A [reading of the staking proxy](https://etherscan.io/address/0x38de42f4ba8a35056b33a746a6b45be9b1c3b9d2) at the same Ethereum block returned the name Staked NOTE, symbol $sNOTE and 18 decimals. Its reported supply was 291,059.491427 staking shares. That figure counts shares, not the dollar value available for withdrawal. Neither pinned reading measured the underlying pool reserves or executed a redemption.

The documented reward model depends partly on activity outside the staking contract. Notional's guide describes transaction fees from lending and borrowing, held in the protocol reserve, and $COMP incentives from its integration with Compound. It says those incentives are converted into LP tokens to reward stakers. The guide also allows the community to allocate additional incentives to encourage staking. These documented reward sources carry no commitment in the shutdown notice to keep funding them after the business closes. The notice says staking will remain live but supplies no replacement reward budget or schedule.

The LP composition determines holders' price exposure while they wait. Notional's documentation tells stakers to weigh rewards and trading fees against impermanent loss from the weighted pool. It says the weighting reduces that exposure, although a large, rapid move in $NOTE can still make it significant. The shutdown statement supplies no new valuation or exchange rate for redeeming staking shares.

The documented backstop carries a separate conditional risk. Following a collateral shortfall, $NOTE holders can vote on-chain to use 50% of the staking pool's assets to recapitalize the system. The docs describe a possible loss of up to 50% for stakers in that event. This mechanism already exists in the product documentation; the shutdown announcement did not announce a haircut.

## The team's explanation for closing

Notional says its total value locked once exceeded $950M and that it served large DeFi users, funds and businesses. That peak is the operator's historical figure, not a current balance established by the contract checks. Defiprime's earlier [interview with Notional](/notional.html) covered the lending project before this wind-down.

The team attributes the business failure to product complexity and market size. It argues that successful on-chain products need either the simplicity of stablecoins or an especially compelling offering, such as perpetuals, to justify the complexity of using them. Notional says its own products met real needs but were too complex for a broad audience and insufficiently compelling to sustain a business on DeFi-native demand alone.

The notice gives no separate expiry date for residual V1 claims or staking withdrawals through the contract. Its explicit cutoff is March 1, 2027, when all Notional interfaces come down and team support ends.

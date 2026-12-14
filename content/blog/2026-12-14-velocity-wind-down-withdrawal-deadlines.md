---
layout: blog
title: "Velocity to close exchange, ending revenue-linked recovery funding"
url: /velocity-wind-down-withdrawal-deadlines.html
h1title: "Velocity to close exchange, ending revenue-linked recovery funding"
pagetitle: "Velocity shutdown: withdrawal and recovery deadlines"
metadescription: "Velocity closes its app on December 31. Insurance fund users face an earlier unstaking deadline, while revenue-linked Drift recovery funding ends."
category: blog
featured-image: /images/blog/velocity-wind-down-withdrawal-deadlines-ogp.png
intro: "Velocity is winding down its perpetuals exchange and ending revenue-linked recovery commitments, with separate deadlines for withdrawals and insurance fund unstaking."
author: sawinyh
tags: ["News", "DeFi"]
date: 2026-12-14T14:21:33+00:00
---

Velocity announced on December 14, 2026 that it will [wind down its perpetuals exchange](https://velocity.exchange/blog/velocity-perpetuals-exchange-orderly-wind-down), moving to reduce-only trading at 14:00 UTC on December 16 and taking its app offline at 00:00 UTC on December 31. Insurance fund depositors have an earlier deadline: request unstaking by 00:00 UTC on December 18 to complete the cooldown before the app closes.

The shutdown also ends the revenue-linked partner package announced for recovery from the April incident. Velocity says the package, described as up to nearly $150M, was never deployed because exchange revenue did not reach the required level. Drift Foundation will continue pursuing stolen funds. Exchange revenue and the associated partner contributions will stop funding recovery.

The team attributed the closure to trading activity that stayed below what the exchange needed to sustain itself and the resources required to secure it against attacks. Its FAQ rules out the promised full launch, additional markets and new features. Beta was the final version. The team has no plans for another relaunch or a handover to another operator.

## Closing positions and getting balances out

Once reduce-only trading starts, users cannot make new deposits, open positions or take out borrows. They can still close or reduce existing positions, repay debt and withdraw until the app closes. The [wind-down FAQ](https://velocity.exchange/blog/velocity-wind-down-faq) clarifies that midnight on December 31 means the end of December 30, not the following evening.

Velocity asks users to close their positions, repay borrows and withdraw themselves. The operator plans to close positions and return balances for accounts left open between January 1 and January 7, 2027. Those positions will settle at prices available on the exchange when they are closed. The shutdown announcement does not fix their settlement price.

The FAQ warns that liquidity will thin over the month. It says users will usually obtain a better price by closing positions before the app goes offline than by waiting for automatic closure. The amount returned automatically will depend on the settlement of any remaining exposure, with no promise to preserve the value of an open position at today's price.

Velocity says outstanding borrows are collateralised. If borrowers leave them unpaid, the operator will close them against their collateral during the January return window and send any remaining balance to the account owner. Lenders are instructed to withdraw before closure. Interest will continue to accrue until the app goes offline.

The [protocol documentation](https://docs.velocity.exchange/protocol) explains how lending and trading balances interact. Velocity combines perpetuals and a money market in a Solana program. Each subaccount's collateral backs its positions, while the deposited tokens are also available to borrowers. A withdrawal must satisfy both the account's margin requirement and the market's withdrawal limit. The docs identify the market limit as a common reason a withdrawal is refused when tokens have been lent out.

The planned automatic returns cover all subaccounts. Balances will go to the wallet that owns each account, and the team will announce completion on X and Discord. Users who believe a return is missing after January 7 are directed to contact the project's Discord with their wallet address. The January transfers remain the operator's published plan; they have not happened yet.

## Insurance fund exits have an earlier clock

Insurance fund unstaking has a 13-day cooldown. Velocity instructs depositors to request unstaking by December 18 at 00:00 UTC so they can withdraw before the interface closes. The operator also plans to return stakes still in the fund after December 31 to their owners' wallets.

The FAQ treats depositor assets separately from protocol-owned insurance fund capital. It says depositor assets have been available for withdrawal since July 7, 2026. The protocol-owned assets were loaned to Velocity to support the relaunch. Those assets will now return to the protocol to pay outstanding liabilities, and Velocity says there is no surplus for the recovery pool.

Partners will also receive back the market-making support they supplied as the exchange winds down. That support is separate from the contingent recovery funding. According to the FAQ, the recovery funding would have been deployed quarterly using the previous quarter's exchange revenue. Revenue never met the required level, so no match was paid.

## Recovery claims continue without exchange contributions

Drift Foundation remains responsible for recovery and for working with law enforcement to trace and freeze stolen funds. The FAQ says the exchange revenue share, Tether's matched deployment and the partner commitment all end with the shutdown. Any stolen assets subsequently recovered will still go to $DFX holders through the recovery pool.

Current Velocity deposits and losses from the April incident follow different processes. Users can withdraw current deposits through the exchange before its app closes. The April losses are represented by $DFX claims, which remain open after Velocity stops operating. The FAQ directs claimants to the separate claim page. They must use the wallet that held their Drift account on April 1, 2026 and have enough $SOL for the network fee.

Each $DFX token represents $1 of verified loss, according to the FAQ. Its redemption amount depends on the recovery pool's value divided by the number of outstanding tokens. The pool must grow enough to cover the losses for holders to receive full value. Redemption is one-time: accepting the current price gives up the claim on future growth of the pool. The operator directs claimants to read the terms on the claim page before deciding.

The Foundation also stewards $DRIFT, the Drift DAO governance token, separately from $DFX. Velocity says closing the exchange will leave the governance token's supply and holdings unchanged. The Foundation will provide future governance-token updates after the exchange closes.

Velocity warns that there is no separate refund or claim site for current exchange balances. Automatic returns require no signature. The team says it will not initiate direct messages or request seed phrases or private keys. Infrastructure is scheduled to switch off after January 7, while support will remain open until every return is confirmed.

The $DFX claim window closes at 00:00 UTC on January 1, 2028, after which unclaimed tokens will be burned. Velocity's shutdown notice provides no new recovery-pool contribution to replace the revenue-linked commitments that are ending.

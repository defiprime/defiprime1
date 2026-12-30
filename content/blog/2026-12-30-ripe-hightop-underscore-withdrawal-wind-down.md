---
layout: blog
title: "Ripe winds down Hightop and Underscore vaults"
url: /ripe-hightop-underscore-withdrawal-wind-down.html
h1title: "Ripe winds down Hightop and Underscore vaults"
pagetitle: "Ripe winds down Hightop and Underscore vaults"
metadescription: "Ripe asks Hightop and Underscore vault users to withdraw within two weeks, cancels Brim and puts its lending protocol into capped maintenance mode."
category: blog
featured-image: /images/blog/ripe-hightop-underscore-withdrawal-wind-down-ogp.png
intro: "Ripe is winding down Hightop and Underscore vaults while keeping its lending protocol in capped maintenance mode."
author: sawinyh
tags: ["News"]
date: 2026-12-30T04:23:58+00:00
---

On December 29, 2026, Ripe [announced the wind-down of Hightop and Underscore vaults](https://x.com/ripe_dao/status/2138013427792835022), asking users to withdraw within two weeks. It also cancelled Brim's launch and put Ripe Protocol into tightly capped maintenance mode after exploits and continuing attacks.

Counting two weeks from the announcement puts the withdrawal window at January 12, 2027. Ripe gave no cutoff hour and did not explain what would happen to funds left after that window. Its statement directs users to the Hightop and Underscore apps to withdraw and says both products are already withdraw-only.

The lending protocol remains open in a reduced form. Ripe says existing users can withdraw, repay, redeem and claim, and advises them to consider repaying debt and withdrawing collateral. The team is still considering a full wind-down of Ripe itself. It has already decided to close Hightop and Underscore vaults.

## What users are being asked to leave

Hightop was the team's agentic-payments product. Ripe attributed its closure partly to security overhead and partly to disappointing adoption of stablecoin payments by AI agents. The team said major AI companies were choosing card networks and payment processors instead. That account explains Ripe's decision; the comparison of payment volumes has not been independently measured here.

Underscore offered AI-managed yield through vault shares. Its [application describes those shares](https://app.underscore.finance/) as appreciating with accrued yield, while an agent handled routing, rebalancing and compounding across approved lending protocols. The agent's stated selection criteria include rates, liquidity, incentives and exit risk. Users held shares and left the movement of assets between underlying strategies to the agent.

Its Amplified vaults added borrowing to that arrangement. According to the product page, those vaults used yield-bearing shares as collateral on Ripe, borrowed $GREEN and deployed the proceeds into additional yield strategies. The closure affects both standalone lending deposits and strategies built around Ripe debt. The app also describes automated debt monitoring, but no vault withdrawal was tested for this article.

Ripe said it was closing Underscore because external DeFi integrations added more contract and dependency risk than the available yields justified. Brim will not launch under the announced plan. The team said its contracts were unaudited and it lacked the resources to audit them before launch.

For collateral already inside Ripe, the announcement distinguishes supported assets from deprecated ones. It says Base $WETH, $cbETH and $cbBTC remain available within caps, alongside supported Robinhood Chain assets. Deprecated Base assets are withdraw-only. The team also says it converted Base $undyUSDC, $undyETH and $undyBTC positions into $USDC, $WETH and $cbBTC at redemption value. Those changes are reported by the operator; individual accounts have not been reconciled here.

## Repayment and withdrawal still have conditions

Ripe's [borrowing documentation](https://docs.ripe.finance/core-protocol/02-borrowing) describes a portfolio-backed loan. Eligible collateral contributes borrowing power to the same debt position, and its contribution to that borrowing power determines the weighting of the loan terms. The protocol evaluates a withdrawal request against the whole position, not solely against the balance of the token being withdrawn.

The documented repayment routes accept $GREEN or $sGREEN from a user's wallet. Partial repayments reduce debt immediately, and there is no fixed term or prepayment penalty. The protocol returns any excess payment, as $sGREEN by default. Borrowers can use those repayment routes to reduce their debt before trying to remove collateral from the position.

Oracle availability can also block a withdrawal. The docs say a borrower cannot borrow or withdraw while any borrowing collateral lacks a usable price. A position that has entered liquidation stays there until debt returns to or below maximum borrowing capacity. Repayment, additional collateral or a price recovery followed by a position recheck can bring it out of liquidation. Leaving liquidation cancels open collateral auctions.

The documentation warns that its numerical examples are not live terms. Assets, rates, fees, limits and enabled features vary by deployment and can change. The maintenance announcement is Ripe's current statement of what the team intends to operate, taking precedence over the old product descriptions. Whether a user can complete an action still depends on the account and contract conditions for that action.

## A pinned reading of the Base pool

Ripe says earlier exploits left its Endaoment unable to restore full $GREEN backing. The [Endaoment documentation](https://docs.ripe.finance/core-protocol/07-endaoment) describes protocol-owned capital funded by bonds and Reserve Engine allocations. Governance can deploy that capital for yield, liquidity and peg defense. The documented redemption module operates within its reserves, interval limits and whichever directions governance has enabled.

The project's [official deployment explorer](https://params.ripe.finance/?tab=deployments) identifies its Base $GREEN/$USDC Curve pool. At Base block 77,069,500 on December 30, direct calls to that [pool contract](https://basescan.org/address/0xd6c283655B42FA0eb2685F7AB819784F071459dc) returned balances of approximately 26.88 USDC and 2,937.63 GREEN. Token identities and decimals were checked at the same block before the raw balances were converted.

The snapshot shows a pool heavily weighted toward $GREEN, with little $USDC on the other side. The reading covers only the identified Base pool. It does not measure the Endaoment's full holdings, Robinhood Chain liquidity, individual borrowers' collateral or whether a vault withdrawal succeeds. Ripe's aggregate loss and backing estimates have not been independently reconciled here.

Ripe also blamed continuing attacks on autonomous AI agents and described social engineering around an old Discord vanity link. It said the real Discord server had not been compromised. The announcement supplied no forensic record establishing that the attackers used AI. That attribution remains the team's claim.

On the resources needed to continue, Ripe wrote: "Keeping live contracts safe takes dedicated researchers, constant audits, formal verification, and hardening a small team can't match." The withdrawal programme is proceeding while the team considers its remaining options. Ripe has not decided whether its lending protocol will close completely.

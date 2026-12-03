---
layout: blog
title: "Spark proposes buyback-funded staking rewards and token burns"
url: /spark-buyback-burn-staking-proposal.html
h1title: "Spark proposes buyback-funded staking rewards and token burns"
pagetitle: "Spark proposes buyback-funded staking rewards and token burns"
metadescription: "Spark's SAEP-27 would split buybacks between staking rewards and burns, with claim deadlines, variable payouts and new custody responsibilities."
category: blog
featured-image: /images/blog/spark-buyback-burn-staking-proposal-ogp.png
intro: "Spark's SAEP-27 would direct market-bought tokens to staking rewards and permanent burns, subject to governance approval and separate implementation steps."
author: sawinyh
tags: ["Analysis", "Lending"]
date: 2026-12-03T01:26:29+00:00
---

On December 2, 2026, Spark announced SAEP-27, a proposal to allocate 70% of future $SPK buybacks to $stSPK staking rewards and permanently burn the remaining 30%. The [announcement](https://x.com/sparkfinance/status/2128126927386882431) also proposes burning 203.8M SPK previously repurchased for its subDAO treasury. These are proposed uses of the tokens; the burns have not been completed, and the balances have not been independently verified.

The [governance proposal](https://forum.skyeco.com/t/saep-27-update-subproxy-management-to-fund-stspk-staking-rewards-from-spk-buybacks/28563) would pay rewards as liquid $SPK through Merkl. Spark's announcement says those rewards would replace Spark Points. Approval would set rules for distributing purchased tokens while leaving the underlying buyback rates and execution mechanism intact.

The vote is expected from December 7 to December 10, 2026, with a simple majority deciding the proposal over a three-day period. Approval would give stakers a defined allocation method and claim window. It would provide neither a guaranteed reward floor nor a contractual entitlement to future distributions.

## What changes after a buyback

The existing policy, reproduced in SAEP-27, converts $USDS above the Target SubProxy Value into $SPK each month. The Buyback Executor must send all purchased tokens to the Spark SubProxy as soon as reasonably practicable. The proposed edit introduces a Buyback Recipient and a disposition policy to govern where those purchases go and how Spark uses them.

Spark would still calculate the Current SubProxy Value and Target SubProxy Value at 16:00 UTC on the first day of each month. When the current value is at or below the target, that monthly cycle produces no buyback transfer. New buyback funding for rewards would depend on funds clearing that existing threshold.

Each transfer would still fund purchases through an on-chain time-weighted average price mechanism over ninety days from receipt. The executor could delegate purchases to another address. It would remain responsible for getting the purchased tokens to the recipient, even when another address executes the trades.

The recipient must receive tokens as soon as reasonably practicable after each purchase, without waiting for the full execution period to end. No transfer would be necessary when the executor and recipient are the same address. Purchases would enter the monthly disposal accounting while an earlier buyback transfer could still be funding trades.

On the first day of each month, Spark would total purchases from the preceding calendar month. The block containing each purchase determines which month it belongs to in UTC. The recipient would then burn the calculated burn allocation and send the staking allocation to the Rewards Manager, if that role uses a different address.

SAEP-27 expressly leaves the Enhanced Buyback Threshold, Buyback Executor, Target SubProxy Value and contributor vesting unchanged. It also says it changes no on-chain contract or permission. The edit governs the tokens after purchase: their custody, the portion to burn and the portion to use as a rewards budget.

## How a staking reward reaches a holder

A month's Staking Rewards Budget would combine its share of the preceding month's purchases with reclaimed rewards attributable to the preceding month and amounts rolled forward. To enter that month's budget, reclaimable rewards must actually be reclaimed by 12:00 UTC on the seventh calendar day. Amounts recovered after that cutoff would roll into the next distribution period.

Ordinary campaigns would cover the calendar month from 00:00 UTC on its first day through 23:59:59 UTC on its last. The Rewards Manager could create a campaign after the period starts and still have rewards accrue from the beginning of the month. Campaign creation would not determine when eligible balances start accruing rewards for that period.

If a budget falls below the infrastructure's minimum campaign size, the full amount would carry forward and there would be no campaign that month. Distribution infrastructure fees would come out of the rewards budget. The staking allocation would pay those delivery costs as well as rewards to holders.

For a month with a campaign, eligible $stSPK holders would accrue rewards block by block in proportion to their balance at each block. Addresses excluded by sanctions screening through the distribution infrastructure would be ineligible. The calculation would follow eligible balances throughout the period, rather than use a single month-end snapshot.

Accrued rewards would become claimable when Merkl publishes an allocation update containing them. Merkl would pay the liquid $SPK when the holder claims. A holder's $stSPK balance supplies the input to the calculation, but payment still requires both the published allocation and a claim. The Rewards Manager could correct calculation or allocation errors by adjusting a later campaign.

The claim period would last three hundred days from the end of the distribution period. The proposal states that unclaimed rewards are “irrevocably forfeited.” Those tokens would become available for later distributions through reclamation. A holder who misses the window would lose the allocation, with no indefinite claim on the unclaimed rewards.

The policy would distribute each month's budget in full, without capping the staking rate. That rate would vary with buyback volume and the amount staked. A month without a qualifying buyback would contribute no new buyback-funded budget, though reclaimed rewards or amounts rolled forward could still fund a campaign under the separate accounting rules.

## Custody moves into operational roles

The [proposal's custody discussion](https://forum.skyeco.com/t/saep-27-update-subproxy-management-to-fund-stspk-staking-rewards-from-spk-buybacks/28563) says the Spark Operations Multisig would hold purchased tokens and rewards budgets between purchase and disposition. Those tokens would move out of the custody arrangement with the Spark SubProxy, which the document describes as acting only through Spark proxy Spells. The wallet's current configuration and holdings have not been independently checked for this article.

The document assigns the Buyback Executor, Buyback Recipient and Rewards Manager roles to the operations multisig. It says the Spark Foundation controls the wallet and its signers act on the Foundation's behalf. Phoenix Labs personnel are among the signers. Signer error or compromise could put tokens at risk while the wallet holds them before burning or distribution, according to the proposal.

Merkl would handle another part of the process. SAEP-27 says it computes allocations off-chain, holds campaign budgets in its contracts and pays claims under terms set by Angle Labs. An allocation error, service outage or change in those terms could affect rewards after Spark has calculated the budget and funded the campaign.

The document says rewards left unclaimed one year after a campaign ends pass to Merkl. Spark's shorter claim window is intended to leave about two months to recover those tokens before that cutoff. Recovery would preserve them for later campaigns, subject to the monthly deadline for including reclaimed rewards in a budget.

Governance could change the distribution infrastructure through a later Spark Artifact Edit Proposal. The Rewards Manager could also adjust later campaigns to correct allocations. Changing the provider and correcting a particular allocation are separate remedies under the proposal. Neither would provide an automatic refund.

Phoenix Labs team members hold $SPK and $stSPK and may receive compensation in $SPK, the proposal discloses. The burn and staking rewards could affect both their holdings and their compensation. Some personnel carrying out the operational roles would therefore also have a financial interest in the outcome.

## Activation, the treasury burn and reversal

The first rewards cycle would start differently from ordinary monthly campaigns. After the policy is added to the Spark Artifact, Spark would calculate the preceding month's acquired tokens as soon as reasonably practicable. Rewards would accrue from the time of that addition through 23:59:59 UTC on the last day of the same month.

If the policy is added in December 2026, the proposal says purchases from November 1, 2026 would fall under it. November purchases would fund the initial rewards period ending December 31, 2026. Accrual would begin when the policy enters the Spark Artifact, so the expected voting calendar alone does not establish when holders would start earning rewards.

The one-time treasury burn would need a further execution step. After approval and addition of the policy to the Spark Artifact, the burn would go into the next available Spark proxy Spell. It would cover tokens purchased through buybacks and transferred to the SubProxy before the policy's addition. The announcement's 203.8M SPK figure describes this proposed burn; it is not evidence of an executed transaction.

The proposal says no other Spark spell depends on its approval. Rejection would keep buyback purchases flowing to the SubProxy, produce no burn under this proposal and leave $stSPK staking rewards unspecified in the Spark Artifact. If approved, the policy would fund rewards through market purchases. The document specifies “never from new issuance.”

Governance could later remove the disposition policy. The recipient and manager would then have to return acquired tokens and rewards budgets to the SubProxy as soon as reasonably practicable, excluding tokens already burned or committed to a campaign. Rewards reclaimed after removal would also return to the SubProxy. Amounts already committed to campaigns would remain outside that return instruction.

Spark would owe the policy's obligations to its governance under the Spark Artifact. The text disclaims contractual or other reward entitlements for holders, including a right to later rewards based on eligibility or payment in an earlier period. SAEP-27 awaits a governance decision, and the separate treasury burn would require a subsequent proxy Spell after the policy takes effect.

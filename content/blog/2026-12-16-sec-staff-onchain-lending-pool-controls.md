---
layout: blog
title: "SEC staff draws lending-pool line at control over returns"
url: /sec-staff-onchain-lending-pool-controls.html
h1title: "SEC staff draws lending-pool line at control over returns"
pagetitle: "SEC staff draws lending-pool line at control over returns"
metadescription: "SEC staff says certain onchain lending pools fall outside securities registration, with coverage tied to who can change returns and which assets they hold."
category: blog
featured-image: /images/blog/sec-staff-onchain-lending-pool-controls-ogp.png
intro: "United States securities staff says certain permissionless lending pools fall outside securities registration when nobody can materially change their returns."
author: sawinyh
tags: ["Lending", "News"]
date: 2026-12-16T23:21:37+00:00
---

On December 16, 2026, the SEC's Division of Corporation Finance published its [Statement on Onchain Lending Pools](https://www.sec.gov/newsroom/speeches-statements/corpfin-statement-onchain-lending-pools-121626), saying certain permissionless pools lending non-security crypto assets fall outside securities registration. The dividing line is control over returns: the statement covers immutable pools and pools whose administrators lack authority to materially change the economic benefits suppliers receive.

The statement covers depositors and borrowers, along with pool providers, administrators, liquidators and oracles. Covered activities include issuing and redeeming pool tokens and maintaining position ledgers. In the staff's view, participants need neither Securities Act registration nor an exemption for those transactions.

This is a staff position, not a Commission rule. The document says it “has no legal force or effect” and that the Commission has neither approved nor disapproved its content. It changes no applicable law and creates no additional obligations. Whether a particular pool falls within its scope still depends on that pool's facts.

## The permissions that determine coverage

Contracts with administrative privileges qualify only if their access controls prevent anyone from taking actions, directly or indirectly, that materially affect returns. The test is what the contracts authorize. An administrator who has never used a permission to change the pool's economics still has that authority, and the pool must be assessed on that basis.

Staff identifies changes to interest-rate parameters, eligible borrowing or collateral assets, and origination or liquidation loan-to-value ratios as actions that could materially affect returns. The list also includes changing the portion of interest retained to cover pool expenses and directing contracts to move assets into another lending pool. An operator assessing coverage needs to identify these powers in the pool's contract permissions.

Technical administration gets different treatment. Software upgrades, bug fixes, security patches, choosing or changing an oracle, and providing the main user interface are actions staff says likely would not materially affect returns. These activities maintain existing functionality, execute predetermined disclosed rules without discretion, or provide information. An upgrade permission still needs to be assessed by what it authorizes, whatever the permission is called.

A pool outside these limits is not automatically offering an investment contract. Staff expressly says the ability to materially affect returns is not, on its own, determinative. That conclusion requires applying the Howey test to the particular facts and circumstances. The statement defines the category of pools covered by its conclusion; it leaves other lending architectures to that separate assessment.

## Why the supplier's claim matters

Staff starts with the supplier's proportional ownership interest in pooled assets. That interest lacks the characteristics of debt, it says: “there is no promisor, no principal amount that must be repaid, and no promised sum or coupon.” Suppliers put their assets at the pool's risk. If liquidation proceeds fall short, the losses reduce each supplier's share, leaving suppliers exposed to the pool's performance.

The document distinguishes this ownership interest from the BlockFi and TradeStation yield programs cited in earlier enforcement matters. Customers in those arrangements transferred ownership and control to a counterparty that promised to return their assets and pay interest. Suppliers in covered pools hold an interest whose value rises and falls with the pool's profits and losses. Staff bases the distinction on the claim the supplier holds in each arrangement.

For the investment-contract analysis, staff focuses on Howey's requirement for essential managerial efforts by others. Nobody can exercise discretion over an immutable pool after deployment. In the covered category of contracts with administrative privileges, administrators lack authority to materially affect returns. Staff attributes the economic benefits in these arrangements to preprogrammed rules, rather than ongoing essential managerial efforts.

Other participants contribute to the pool's operation. Liquidity depends on interactions among suppliers, borrowers and liquidators, but staff says these network effects are not essential managerial efforts. Oracles provide pricing information as a technical or ministerial activity. Under the arrangement described in the statement, they exercise no discretion over how the contracts operate.

Suppliers still bear ordinary lending risks. The statement describes withdrawals delayed by high utilization and insufficient liquidity. On withdrawal, a supplier receives a share of accrued interest even when borrowers have not yet paid that interest into the pool. Those withdrawal mechanics are part of the arrangement staff analyzed. The statement imposes no new withdrawal terms on a named protocol.

Pool tokens and position ledgers can both record a supplier's proportional interest in pooled assets. Their transfer options differ. Pool tokens are typically transferable, so a supplier can obtain liquidity without withdrawing assets from the pool. Position-ledger interests typically cannot be transferred. Staff's conclusion addresses pool tokens representing the share described in the statement; its discussion excludes tokens that carry additional rights or obligations.

## Tokenized collateral and other unresolved boundaries

The asset exclusions apply to both sides of a lending position. The statement does not address pools that lend tokenized securities or crypto assets subject to an investment contract. It also excludes pools that accept either category as collateral. Checking the borrowed asset alone would miss that restriction. Assessing coverage requires examining the assets the pool accepts, alongside its permissionless access and the limits on administrator powers.

Questions under the Investment Company Act and Investment Advisers Act remain outside the document. Staff gives no view on how those laws apply to pools, providers, administrators, pool tokens or other participants. The statement also leaves marketing and promotion unaddressed and warns that different facts may lead to a different securities-law result.

The issuer discussion treats the smart contract separately from the people who control it. A contract itself is not a person and is not an issuer under the securities statutes. A person, entity or group operating or controlling that contract could nevertheless be an issuer, depending on the facts of the arrangement.

Staff leaves open whether, and to what extent, a timelock changes the investment-contract analysis. The statement reaches no conclusion for a pool relying on a delay between announcing an economic change and executing it.

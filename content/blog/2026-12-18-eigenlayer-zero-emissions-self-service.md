---
layout: blog
title: "EigenLayer proposal would end $EIGEN emissions and shift to self-service"
url: /eigenlayer-zero-emissions-self-service.html
h1title: "EigenLayer proposal would end $EIGEN emissions and shift to self-service"
pagetitle: "EigenLayer proposes zero emissions and self-service operations"
metadescription: "Draft EigenLayer proposals would stop programmatic $EIGEN emissions, narrow Eigen Labs support and close the rewards pipeline while preserving past claims."
category: blog
featured-image: /images/blog/eigenlayer-zero-emissions-self-service-ogp.png
intro: "EigenLayer draft proposals would end programmatic $EIGEN emissions and move the protocol toward self-service operations while preserving claims for earlier rewards."
author: sawinyh
tags: ["Analysis"]
date: 2026-12-18T11:27:05+00:00
---

On December 17, 2026, EigenLayer's governance forum published [draft ELIP-021](https://forum.eigenlayer.xyz/t/draft-elip-021-zero-eigen-emissions/20585), asking the Protocol Council to reduce programmatic $EIGEN emissions to zero. Companion proposals would narrow Eigen Labs' support to protocol security and maintenance and wind down the off-chain rewards pipeline. These are draft proposals, not executed changes.

The forum post describes emissions as a subsidy designed to bootstrap stake, operators and early AVSs. It argues that every holder pays through dilution whether or not the rewarded stake secures productive AVS activity. ELIP-012 had anticipated a reduction when ecosystem growth could support it, according to the post. ELIP-021 would stop issuance through the emissions controller. Restoring it would require another ELIP approved by the Council.

Eigen Labs has already stated its corporate direction. In its [open intelligence announcement](https://www.eigenlabs.org/blog/open-intelligence-darkbloom-yukon/), it says it is concentrating the vast majority of its engineering, hiring and go-to-market resources on open research and decentralized inference platforms entering 2027. The governance documents set out what Labs would continue to support for EigenLayer participants as those resources move.

## Zero emissions requires an implementation upgrade

Under ELIP-012, the weekly mint is a monetary commitment that only the Protocol Council can change through an ELIP. The [zero-emissions draft](https://raw.githubusercontent.com/eigenfoundation/ELIPs/main/ELIPs/ELIP-021_Zero-EIGEN-Emissions.md) identifies `EMISSIONS_INFLATION_RATE` as an immutable set in the `EmissionsController` constructor. To set the rate to zero, the proposal requires a replacement implementation with every other constructor argument preserved, followed by an upgrade of the existing proxy through the timelock. It says no new contract logic is needed.

An externally owned account would deploy the implementation. A multisig would then queue the upgrade and execute it after the timelock delay. The upgrade would go through `ProxyAdmin` without reinitialization. Storage layout, ownership, the Incentives Committee address, distributions, epoch history and pause state would all carry over. Reviewers would check the changed issuance parameter within that existing controller configuration.

The controller would retain its minter role because `pressButton()` calls the backing token's mint function even when the requested amount is zero. Revoking that permission would make every button call revert and leave the epoch permanently pressable. It would also block distribution additions, distribution updates and sweeping, all of which require the current epoch to be fully processed. The proposed implementation needs that permission to keep operating after it stops producing new tokens.

ELIP-021 leaves other backing-token minter permissions, the token contracts and their ownership unchanged. It explicitly asks reviewers to inspect the current minter set on-chain during evaluation. The proposal concerns emissions from this controller. It supplies no verified inventory here of other mint authorities or their current use.

## Burns, epoch boundaries and monitoring

An interim burn would cover the gap between the v1.14.1 upgrade and the zero-rate upgrade. During that interval, the Incentives Committee could put its distribution weights into the `Burn` distribution type to offset emissions before the mint rate changes. Once the rate reaches zero, that distribution would have nothing to burn. The type would remain available if a future ELIP restores emissions and directs part of an epoch's issuance to burning.

Tokens already sent to the Incentives Committee through manual distributions or swept from the controller would be untouched by the new rate. The draft calls for the committee to burn those leftovers manually, including any residual tokens swept after the upgrade. It sets out the procedure without giving a verified current balance or a completed burn amount.

Execution timing could leave tokens in the controller. The draft warns against upgrading after an epoch's mint but before all its distributions have been processed. This can happen when `pressButton(length)` processes only part of the list. The remaining distributions would calculate a zero total and be skipped, leaving tokens already minted for them in the controller until they could be swept to the committee.

To avoid that, the draft requires execution only when `isButtonPressable()` is false for the current epoch, meaning processing is complete. The execution procedure requires both the constructor change and the epoch check: the former determines future issuance, while the latter allows already minted tokens to finish their distribution before the rate changes.

Zero-amount distributions return before emitting `DistributionProcessed`. A dashboard using that event as its liveness signal would stop seeing button activity, so the document directs monitoring toward `getCurrentEpoch()`, `isButtonPressable()` or the unchanged backing-token supply. Under the proposed rate, missing distribution events would be expected and would not establish that epoch processing had failed.

Before execution, the proposal calls for a Transparency Report containing the implementation address, constructor arguments and Foundry scripts. Its post-execution checks are a zero inflation-rate reading and no backing-token supply increase at the next button call. These checks remain proposed verification steps. The governance record does not establish that the upgrade or those contract readings have occurred.

## Self-service leaves deployments with their operators

The [self-service scope in ELIP-020](https://forum.eigenlayer.xyz/t/draft-elip-020-self-service-eigenlayer/20584) retains permissionless staking, delegation, allocation, slashing and redistribution as the protocol's core capabilities. Developers would be expected to build AVSs with those capabilities without relying on ancillary middleware operated by Eigen Labs. Labs would limit its contributions to protocol and smart contract security and maintenance.

The [detailed self-service proposal](https://raw.githubusercontent.com/eigenfoundation/ELIPs/main/ELIPs/ELIP-020_Self-Service-EigenLayer.md) defines continuing staking as ERC-20 strategy deposits. It separately describes the native-restaking exit path under the companion framework. Under those support terms, new native $ETH restaking through EigenPods would no longer be supported, beacon-chain allocations and slashing would be paused indefinitely, and proof verification would not be upgraded for new Ethereum forks. These are the proposal's support boundaries, not fresh chain-state measurements.

Existing Pod Owners would have different withdrawal routes depending on their shares. Shares proven before the Glamsterdam fork would use the standard withdrawal flow described in ELIP-023. Other exits would use `disablePod` and `withdrawDisabledPodETH`. Pod Owners would need to use the supported exit route for their shares; the retained ERC-20 strategy-deposit capability covers a separate form of staking.

Middleware deployments would remain on-chain, with their owners responsible for maintaining them. The proposal calls the contracts example implementations and says Eigen Labs would stop providing fixes or compatibility updates. AVSs that deployed them would own those deployments. The open-source code would remain available for others to operate or maintain, but continued contract execution would no longer come with Labs maintenance for that middleware.

The multichain wind-down would leave some functions callable after the service they need has stopped. `TaskMailbox` has no pause controls, so operator-set registration, task configuration and task creation would remain callable. Once operator-table transport stops, newly created tasks could never obtain verifiable results because no new tables would be posted. The contract's `refundFee` function would remain available to recover a task fee.

## Rewards closure preserves claims, but changes proof access

ELIP-021 says rewards from protocol emissions would stop from the first epoch after execution. Previously submitted rewards would retain their full duration and remain claimable. AVS-funded rewards would be unaffected by that emissions change. The [companion ELIP-022 draft](https://raw.githubusercontent.com/eigenfoundation/ELIPs/main/ELIPs/ELIP-022_Final-Rewards-Root-and-Sidecar-Deprecation.md) addresses the off-chain pipeline supporting the `RewardsCoordinator` separately.

Under ELIP-022, Eigen Labs would post a final distribution root, pause every reward-submission path and further root posting, and retire the rewards sidecar. The sidecar calculates rewards, posts roots and serves claim proofs. It also supports the hosted EigenLayer application, which the document says remains live. Labs would wait to retire the sidecar until replacement application backend services are in place.

The final root's `rewardsCalculationEndTimestamp`, called `T_end`, would determine which submitted rewards get paid. Submissions can start in the future and run for extended periods within the contract's stated limits. Any portion falling after the cutoff would never be distributed. Those tokens would stay inside the coordinator, which the draft says has no withdrawal function. The cutoff would need to account for accepted submissions through their end.

The proposed final root would cover everything earned through the cutoff, including rewards never claimed from earlier roots. Earners could collect that cumulative entitlement in a single transaction without a deadline through the claim page or Etherscan/Safe. Operator split changes would be disabled. Claims against the final calculation would remain open, while new accrual through this pipeline would stop after the cutoff.

Sidecar API access and CLI proof generation would stop when the service shuts down. Integrations using it for proofs or root data would have to switch beforehand to the published per-earner JSON claim files or rebuild proofs from `claim-amounts.json`. Monitoring that expects recurring `DistributionRootSubmitted` events would also stop receiving them after the final root.

Claimants would still need to check the transaction's recipient alongside the claim amount. ELIP-022 warns that a malicious or compromised page could set the recipient to an attacker's address in a transaction the earner signs, even though it cannot forge the proof. Its mitigations include public page source, reproducible deployment, a displayed recipient before signing, a canonical URL in the documentation and the alternative Etherscan/Safe route.

Council approval, publication of the implementation details and timelocked execution remain steps in the zero-emissions draft. The rewards-sidecar shutdown remains contingent on replacement services for the hosted application, with the final cutoff needing to cover accepted reward submissions.

---
layout: blog
title: "Compound committee proposes taking control of DAO execution"
url: /compound-proposes-timelock-control-transfer.html
h1title: "Compound committee proposes taking control of DAO execution"
pagetitle: "Compound proposes a Timelock control transfer"
metadescription: "Compound's treasury committee proposes replacing Governor execution with Snapshot-led actions, delayed transactions and multisig review, without a fixed sunset."
category: blog
featured-image: /images/blog/compound-proposes-timelock-control-transfer-ogp.png
intro: "Compound's treasury committee proposes taking over protocol execution while retaining token votes on Snapshot and a multisig cancellation window."
author: sawinyh
tags: ["Analysis", "DeFi"]
date: 2026-12-09T21:28:18+00:00
---

On December 9, 2026, Compound's Treasury Management Committee proposed taking control of the protocol's Timelock, replacing execution through the Governor with committee-executed actions decided on Snapshot. The [Interim Risk and Execution Framework](https://www.comp.xyz/t/interim-risk-and-execution-framework/8333) requires an on-chain vote by $COMP holders before it can take effect. It has no fixed end date.

The Treasury Management Committee, or TMC, published the proposal in coordination with the Compound Governance Working Group. The groups want faster risk responses during stressed markets. Holders could still vote through the Governor under the arrangement, but successful proposals could neither be queued nor executed until control returned.

Some safeguards would remain in the contracts. Others would depend on committee commitments and review. Timelock delays and the Community Multisig's cancellation right would stay on-chain. The committee's promises to follow Snapshot votes, limit emergency actions and seek approval for control changes would be monitored by that multisig.

## What would control execution

The Treasury Timelock, which the TMC Safe already uses for treasury operations, would become the administrator. The on-chain proposal would name it as the Compound Timelock's pending administrator. The TMC would then accept control through it. The Compound Timelock would keep its address, preserving the address trusted by every Comet market, the Comptroller and the nine L2 bridge receivers identified in the proposal.

During the term, the Treasury Timelock's delay would fall to 1 day. An action would wait there before entering the Compound Timelock's unchanged 2-day delay, giving an execution wait of about 3 days, according to the proposal. The Community Multisig, or CMS, could cancel an action on-chain while it remained scheduled in the Treasury Timelock. Its cancellation window would come before the action entered the protocol's own delay.

According to the proposal, a mainnet change today takes about 7 days from submission: a 2-day voting delay, a 3-day voting period and the Compound Timelock's delay. L2 changes take about a day longer. The proposed emergency route would remove the separate Governor voting stages and retain the sequential timelocks. Ordinary actions would still need a Snapshot decision before execution could begin.

Compound's [governance documentation](https://docs.compound.xyz/v2/governance/) says any Ethereum address can call the existing queue and execute functions once their respective conditions are met. Under the proposal, execution authority would pass through the committee-controlled Treasury Timelock. A successful Governor vote would no longer provide a route to an executable protocol change during the term.

The TMC would expand its signer set as well. Certora and zeroShadow, identified as existing security service providers, would join if the proposal passed. The signing threshold would rise from 4 of 6 to 5 of 8. The committee commits to making that change after voting closes and before execution, during the Compound Timelock's delay.

## The emergency route and its limits

For ordinary actions, the committee would cite a passed Snapshot vote and publish decoded calldata on the forum when it queued the action. Transfers of funds, including reserve withdrawals, would require a passed vote. The TMC says its existing treasury mandate would remain unchanged: taking control of execution would give it no discretionary spending authority. Any further jurisdiction would need its own Snapshot vote.

Time-sensitive risk reductions and emergency actions would be the exception. The TMC could lower supply caps, borrow caps or collateral factors without a prior Snapshot vote if the DAO's risk service provider recommended the change and the CMS approved it. Changes that increase exposure, move funds or alter a role would go to Snapshot first. After using the urgent route, the committee would have to disclose the action publicly, with the timing and content of that disclosure taking account of the risks involved.

The TMC also commits to obtaining CMS approval in a public post before changing an owner, administrator, governor, guardian or role, or targeting the Governor or either timelock's settings. The CMS would review actions destined for L2s before execution. The proposal explicitly identifies these restrictions as commitments, not additional contract-enforced limits. They depend on the committee and its reviewer following the framework.

The Pause Guardian and Proposal Guardian would remain in place. Token delegation and the Compound Timelock's own delay would stay unchanged. For each queued action, the TMC promises to publish a Snapshot link or risk recommendation, decoded calldata and a simulation. Members would recuse themselves from actions paying their own organizations. The CMS would publish its reasons for objections and approvals.

## The electorate behind Snapshot decisions

The proposed execution system relies on the [updated voting framework for comp-vote.eth](https://www.comp.xyz/t/snapshot-governance-updated-voting-framework/8265), which the Governance Working Group says took effect on November 22, 2026. That framework uses a maintained roster of eligible addresses. Votes remain weighted by eligible delegated $COMP, but an address's eligibility also depends on identity, participation history and security exclusions.

An address must be identifiable through a delegate profile, a known person or organization, existing voter records, or an associated ENS or Tally name. It must have at least 1 COMP of eligible delegated voting power at the Snapshot reference block. It must also have voted on at least five distinct Compound proposals in the preceding 12 months, unless admitted through the alternative review route. That review checks control of the address, its governance profile, token ownership or representation of delegators, and the same security criteria.

Delegates who move to a new address can carry over their voting history, with only the new address remaining eligible. Creating a proposal requires 10,000 COMP of voting power from a roster address. To pass, a proposal needs at least 400,000 COMP voting yes and more yes than no votes. Holding the token alone is insufficient to qualify for the decision process the TMC would execute.

The security exclusions cover documented common control or coordination with the $dCOMP voting position. Incidental or unsolicited transfers and delegations alone cannot disqualify a recipient, the framework says. Where voting power from an excluded source can be reliably separated, only that portion is removed. Disagreement with the working group, the Foundation or a proposal is not grounds for exclusion.

The roster would determine who could vote before voting began. In its clarification, the working group says a Snapshot proposal fixes its voting cohort when created. Corrections found after a vote goes live apply to the next vote. A material error that could have affected the outcome could prompt a rerun. Requests for inclusion or corrections go through the working group during forum discussion.

The earlier framework drew a dispute over representation. In that thread, forum participant [cmrn wrote](https://www.comp.xyz/t/snapshot-governance-updated-voting-framework/8265/2): “Identity requirements, participation thresholds, and centrally maintained whitelists turn decentralized governance into institutional gatekeeping.” [SEEDGov supported it](https://www.comp.xyz/t/snapshot-governance-updated-voting-framework/8265/4), writing: “Decentralized governance becomes just a slogan when basic protocol needs are left to the goodwill of a single delegate.” Both comments addressed the earlier Snapshot framework, not the newly published execution proposal.

The working group's [implementation update](https://www.comp.xyz/t/snapshot-governance-updated-voting-framework/8265/11) reported $COMP voting power of approximately 1.2M for the earlier sentiment vote and 1.9M against. It attributed nearly all opposing voting power to a single $dCOMP-linked address and proceeded with implementation. Under the December proposal, decisions made by that roster would become the committee's instructions for executing protocol changes.

## The first changes borrowers would encounter

The committee names a mainnet Comet patch among the early actions it expects to bring forward. According to the proposal, the patch lets borrowers repay while a market is paused and is already live on L2s. The TMC says the mainnet patch was defeated in Proposal 609 and that a mainnet pause still blocks repayment. Its case for changing execution rests on speed and on its inability to get that technical change through the existing vote.

Other planned actions include the risk provider's recommended $WBTC and $pumpBTC changes and a reserve withdrawal from the mainnet $USDC market within the provider's reserve floor. Each would follow the Snapshot route or the urgent risk route as appropriate. The proposed reserve transfer would specifically require a passed Snapshot vote. The framework names these actions but gives no amount for the reserve withdrawal.

Returning control would require transactions through the delays too. The TMC could hand administration back to the Governor at any time. Alternatively, a Snapshot vote could approve an updated governance arrangement after a successor framework had been put to the community. On return, the committee would cancel its actions still waiting in the timelocks. Governor proposals passed during the term would remain subject to the Proposal Guardian, and the Treasury Timelock's delay would return to 2 days.

The published schedule calls for delegate feedback from December 9 to 11 and a public mainnet fork simulation by December 11. The committee plans to submit the on-chain proposal on December 11 or 12, with voting opening about 2 days later and closing about 3 days after that. Subject to approval, it estimates taking control about 7 to 9 days after submission. The forum proposal leaves the end of committee control to a subsequent governance decision or the TMC's return of authority. It sets no calendar sunset.

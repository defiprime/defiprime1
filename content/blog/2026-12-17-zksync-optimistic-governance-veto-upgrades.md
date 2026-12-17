---
layout: blog
title: "ZKsync switches protocol upgrades to pass unless vetoed"
url: /zksync-optimistic-governance-veto-upgrades.html
h1title: "ZKsync switches protocol upgrades to pass unless vetoed"
pagetitle: "ZKsync switches protocol upgrades to pass unless vetoed"
metadescription: "ZKsync's executed ZIP-21 replaces affirmative upgrade votes with a veto process, shifting tokenholders' task from approving changes to organizing opposition."
category: blog
featured-image: /images/blog/zksync-optimistic-governance-veto-upgrades-ogp.png
intro: "ZKsync's official governance interface marks ZIP-21 executed, replacing affirmative tokenholder approval of protocol upgrades with a veto process."
author: sawinyh
tags: ["Governance", "Analysis"]
date: 2026-12-17T08:26:04+00:00
---

On December 16, ZKsync's vote on ZIP-21 ended, with the official governance interface now marking the proposal executed. The decision replaces affirmative Token Assembly approval of protocol upgrades with a process in which council-sponsored changes pass unless enough delegated voting power votes against them.

The [official governance record](https://alt.vote.zknation.io/proposal/88010197992315295892353474656197643662389773988176202380223414485558599302268) labels the proposal EXECUTED and says voting ended at 1:47 AM UTC. Submitted on December 6, 2026, it names the ZKsync Association as author and Alex Keating as sponsor. This report relies on that status for the governance decision. The execution timestamp and resulting contract state have not been independently verified.

## The approval burden moves to opponents

Under the previous process described in the proposal, each protocol upgrade needed at least 630 million ZK voting in favor and more For votes than Against votes. An upgrade could fail for lack of quorum even without material opposition. Tokenholders also had to approve technical changes before the Security Council completed its review.

ZIP-21 removes the affirmative approval requirement and gives the Token Assembly a veto. A proposal now succeeds by default unless Against votes reach 630 million ZK. To stop an upgrade, opponents must assemble the same voting power that supporters previously needed to advance one.

The proposal's formal title is "[ZIP-21] Activate Optimistic Governance for ZIPs." It covers protocol upgrades, including changes to ZKsync's core contracts and governance system. Token Program Proposals remain under the Token Governor, while Governance Advisory Proposals remain under the GovOps Governor. Those processes are unchanged. The new default applies to the technical upgrade process that can change the protocol beneath applications, not every decision involving the $ZK token.

## Council sponsorship precedes the public veto

The proposal activates a council token, Council Governor, Veto Governor, Supermajority Governor and dedicated supermajority timelock. It describes these contracts as already deployed on ZKsync Era. The existing Protocol Timelock stays, as does the route to the ProtocolUpgradeHandler on Ethereum. The Token Assembly's veto stage sits within this upgrade process. Ethereum approvals and delays still follow it.

The Association gives its rationale for council sponsorship: "Allowing Security Council members to propose ZIPs places responsibility for advancing upgrades with the governance body best positioned to assess them." The council already handles technical review before execution; the change gives its members authority to initiate upgrades.

Each of the eight Security Council member entities receives a non-transferable, non-delegable seat through CouncilERC20, held by that entity's Safe on ZKsync Era. Any seated member may submit an upgrade through the Council Governor. Submission constitutes sponsorship. An upgrade needs valid For votes from at least two council members to advance, after which it goes to the Veto Governor rather than directly to execution.

Council voting begins after a one-day delay, intended to leave time to cancel and resubmit an erroneous proposal. The voting period lasts a maximum of three days. Council quorum and super-quorum fractions are disabled; advancement depends on the two-member approval rule. Only the Council Governor can submit proposals to the Veto Governor, which accepts veto votes from delegated $ZK voting power.

## A fixed threshold and an extendable window

The veto vote starts after a one-day delay and stays open for five days. When Against votes reach 315 million ZK, or 50% of the veto threshold, the period extends once by four days. Opponents can gain more time to organize before they have enough votes to defeat the upgrade. The extension requires votes cast against the proposal; a public objection alone does not trigger it.

The Foundation has a separate safety veto. It can call vetoByGuardian() on ZKsync Era while a proposal is Pending or Active. This authority lets it stop a proposal, but not originate, affirmatively approve, queue or execute one. Tokenholders can reverse a Foundation veto through the same Token Assembly override mechanism that applies to a tokenholder veto.

The proposal identifies public notice, monitoring, accessible technical materials and a meaningful veto period as essential to the optimistic model. Its stated safeguards also include collective Security Council approval at the Ethereum stage and the existing Ethereum delays. The initial council votes allow a proposal to enter the process. The later council approval is still required before execution.

## Tokenholders can reverse a veto

A defeated upgrade can return through a separate Token Assembly supermajority vote. An override requires at least 1.26 billion ZK voting For, equal to 6% of token supply and twice the veto threshold, plus more For votes than Against votes. The implementation allows an override for any proposal in the Defeated state, explicitly including one stopped by the Foundation.

The Supermajority Governor uses the existing $ZK token and the current Protocol Governor's fractional-counting model. Its proposal threshold is 21 million ZK. Voting starts after a one-day delay, runs for seven days and can receive a three-day late-quorum extension. Reversing a veto requires affirmative approval under these rules, even though an unopposed upgrade passes the veto stage by default.

Successful override proposals execute through a dedicated, self-administered TimelockController with a one-day minimum delay. That timelock alone is to hold the Veto Governor's vetoOverrideRole. The proposal excludes externally owned accounts, Security Council Safes, Foundation Safes and general governance administrators from holding that role. Override permission belongs to the contract governed by the supermajority process.

The supermajority vote must execute within 14 days after the veto deadline. The proposal gives a maximum override-process duration of 12 days, including the voting delay, voting period, possible late-quorum extension and timelock delay. An override needs both a sufficient tally and execution within the permitted window.

## Role migration is part of the upgrade

The migration grants the Veto Governor the Protocol Timelock's proposer, executor and canceller roles and revokes them from the current ZkProtocolGovernor. The proposal identifies the outgoing governor as 0x76705327e682f2d96943280d99464ab61219e34f and names the permissions PROPOSER_ROLE, EXECUTOR_ROLE and CANCELLER_ROLE. These are the migration targets to check against the execution manifest. The Veto Governor needs the executor role because it calls executeBatch() itself. The retained Protocol Timelock is self-administered, and its existing minimum delay of zero stays unchanged. The separate override timelock has its own delay.

The Protocol Timelock must stay for compatibility: the proposal says the ProtocolUpgradeHandler accepts messages only from its address. It also warns that revoking the old governor's roles before fully configuring the Veto Governor could make protocol governance inoperable. Before migration, the prescribed checks require deployment verification and comparison of the role changes with the final execution manifest.

Pending upgrades need a transition plan of their own. Any ZIP still in the current Protocol Governor at the activation boundary must be covered by a published plan, with no proposal left dependent on revoked roles. The migration must account for proposals already in flight as well as change how future upgrades receive sponsorship and face vetoes.

Parameter changes and council-seat changes must themselves follow the full upgrade process, including Ethereum approval and delay stages. The ProtocolUpgradeHandler then sends the corresponding call back to ZKsync Era. Council membership also needs maintenance in separate places. The Ethereum Security Council membership and the Era council-seat list do not update each other automatically, so a membership change must update both where applicable.

## Monitoring becomes an operating requirement

The proposal requires the governance interface to show council proposal and approval, tokenholder veto and extension, override proposal and execution, Protocol Timelock and Ethereum approval states. It also calls for public notifications of all council proposals and vetoes to delegates, Security Council members, the Foundation and the wider community. An interface showing only a conventional affirmative vote would leave out stages that determine whether an upgrade advances.

The required displays include veto and extension thresholds, the base veto period, its extension, the override requirement and applicable deadlines. Delegates monitoring protocol risk need to see whether opposition has triggered more time, whether it has defeated the proposal and whether an override remains possible. The proposal explicitly requires these displays in the interface.

ZIP-21 leaves application-facing transaction formats, smart contract interfaces and validity rules for ordinary ZKsync transactions unchanged. It changes how upgrades to the underlying protocol advance. Teams assessing their exposure to those upgrades must monitor the veto process. A failure to gather affirmative tokenholder quorum is no longer a reason for a technical change to stop.

## What the execution label leaves to verify

The proposal cites Certora's review of the generic council-governance contracts in December 2025 at commit 6680eb4 and Openzeppelin's review of the ZK council governance system in November 2026. It also requires deployment-specific checks before activation. Those cover deployment parameters, the two-vote council approval rule, Supermajority Governor integration, cross-chain administration and complete role migration against the final deployed code and execution manifest. The cited contract reviews are separate from these checks.

Initial setup permits temporary deployer administration, including adding the Supermajority Governor. The deployer must renounce those permissions afterward. Post-deployment verification must confirm that no residual powers remain, checking who retains authority after configuration alongside the restrictions on who may hold the veto override role.

The official interface reports execution, but this report has no pinned contract-state reading or final execution-manifest verification. The migrated roles, relinquished deployer permissions and handling of any pending upgrades remain unverified here.

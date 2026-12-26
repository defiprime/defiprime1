---
layout: blog
title: "Lido initiates precautionary exits for Launchnodes validators"
url: /lido-launchnodes-precautionary-validator-exits.html
h1title: "Lido initiates precautionary exits for Launchnodes validators"
pagetitle: "Lido initiates precautionary exits for Launchnodes validators"
metadescription: "Lido says Launchnodes validators are exiting after an infrastructure compromise, with most stake set to migrate to other operators through consolidation."
category: blog
featured-image: /images/blog/lido-launchnodes-precautionary-validator-exits-ogp.png
intro: "Lido says Launchnodes and its Curated Module Committee have initiated precautionary validator exits after an infrastructure compromise, with no action required from $stETH holders."
author: sawinyh
tags: ["DeFi", "News"]
date: 2026-12-26T00:26:29+00:00
---

On December 25, 2026, Lido disclosed an infrastructure compromise at Launchnodes and said the operator and members of its Curated Module Committee had initiated precautionary exits of all Launchnodes validators in the protocol. Most of their stake is expected to move to other operators through Ethereum's consolidation mechanism.

In its [security disclosure](https://x.com/LidoFinance/status/2136473278491541660), Lido said: “At this time, there is no indication that validator keys were accessed or indication that there is an elevated risk of slashing.” The forensic review is still under way, and that assessment reflects the project's findings so far.

Lido also said $stETH holders need take no action. The response concerns the operators running the underlying validators, separate from product announcements such as the [Lido Lend launch with collateral screening and fallback exits](/lido-lend-mainnet-collateral-screening.html) covered earlier this month. The disclosure provides no independently verified total for affected stake, downtime or penalties.

## What the operators disclosed

[Launchnodes confirmed](https://x.com/launchnodes/status/2136481856287916398) that the incident affected infrastructure it operates, including validators connected with Lido Finance. “We took immediate action to contain it. A full investigation and forensic review is under way, in close coordination with the Lido team.” How the infrastructure was compromised remains under investigation.

The announced response covers all Launchnodes Ethereum validators in Lido. Lido described the exits as a precaution to preserve the integrity of staked assets. It expects the majority of the exiting stake to migrate to other node operators in Curated Module V2 as validators complete consolidation. The remainder will return to the protocol gradually through the withdrawal sweep cycle.

Lido estimated approximately 20 days for the consolidation cycle, citing an extended consolidation queue. This is the project's forecast, with the queue length and completion date still unverified independently. The notice sets out separate routes for consolidated stake and the portion returning through withdrawals, but gives no verified allocation between them.

## How consolidation moves the stake

Lido's [consolidation and migration documentation](https://docs.lido.fi/run-on-lido/cm-v2/consolidations-and-migration) describes the mechanism behind the announced response. Ethereum moves the balance from a source validator into a target validator with 0x02 withdrawal credentials. The source exits, and its balance merges into the target at the protocol level. The process is irreversible.

Under the documented migration rules for Curated Module V1 to V2, legacy 32 ETH validators with 0x01 credentials consolidate into compounding validators. Curated Module V2 runs only 0x02 validators, with balances of up to 2,048 ETH. Stake moves without an intermediate exit-and-redeposit sequence, which Lido's migration guide describes as unnecessary. The guide sets out the module's general operating rules; transaction records for the Launchnodes response are outside its scope.

Each consolidation request enters a dedicated consensus-layer queue. Both source and target validators must remain active and healthy while queued. Lido's documentation says total completion time depends on queue depth at submission and cannot be predicted in advance. It also specifies a withdrawable period of 256 epochs, approximately 27 hours, between the source validator's exit and consolidation into the target. Rewards do not accumulate during that period.

This reward-free interval is part of consolidation. Any incident-related downtime or penalties would be separate, and neither has been independently quantified here. The documented interval alone gives no measure of losses already incurred by Launchnodes validators.

The operating guide warns operators against shutting down source infrastructure too early, because premature shutdown risks missed duties. Operators must first confirm that source validators have no remaining duties. They can decommission clusters only when no active keys remain. After migration, they must verify that target validators reflect the expected stake, that the bond is posted correctly and that their tooling is aligned.

## Who can submit migrations

The [Consolidation Migrator documentation](https://docs.lido.fi/contracts/consolidation-migrator) restricts transfers to explicitly allowed source-operator and target-operator pairs. Each pair has a designated Consolidation Manager. Only that address can submit batches for the pair, and an EasyTrack-driven process manages the allowlist.

For each migration, the migrator checks that source key indexes refer to deposited keys belonging to the source operator. Each target key index must likewise refer to a deposited key belonging to the target operator. The module supplies the operator's deposited-validator counter, which the migrator uses to test deposited status. Lido's incident disclosure leaves the submitted batches unspecified.

The same documentation allows a pair to be disallowed and its submitter removed, including for operational reasons or to change the manager. A submitter can also revoke its own pair. Once disallowed, a pair needs a new EasyTrack motion before it can be allowed again. These controls are available to operators; whether any pair was revoked during this response is unconfirmed.

## Bonds and remaining operational questions

New target validators need preparation before migration. The guide instructs operators to upload keys and post bond, then configure clients and monitoring. They must wait for initial deposits of 32 ETH and activation through Ethereum's entry queue. Delayed key uploads can delay consolidation, and target-by-target readiness remains unspecified in the incident statement.

Under Lido's [bond and key-management rules](https://docs.lido.fi/run-on-lido/cm-v2/bond-and-key-management), Curated Module V2 introduces a bond for sub-operators. Every new key requires bond, with the amount depending on operator type and key count. The bond covers certain operator losses. It is represented as $stETH and earns staking rewards, which can be claimed when they exceed the required minimum. Assigning a bond payout to this incident would require information beyond those general rules.

The same guide describes emergency force-exits through execution-layer triggerable withdrawals, which incur ejection fees. It recommends consensus-layer voluntary exits for normal operations. Lido's announcement specifies consolidation for the majority of the stake and leaves use of the emergency widget unconfirmed.

A [forum commenter asked](https://research.lido.fi/t/security-disclosure-launchnodes-precautionary-exits/12340/2) when Launchnodes and Lido contributors first noticed downtime and when they identified the compromise. Those discovery times remain unanswered in the cited disclosures, and Launchnodes says its forensic review is ongoing.
